import React, { useMemo } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, Platform, Image } from 'react-native';
import { Text, Surface, useTheme, Divider } from 'react-native-paper';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 40 - 12) / 2; // 40 = padding, 12 = gap
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppContext } from '../_layout';
import WeeklyChart from '../../components/WeeklyChart';
import { formatMl } from '../../utils/waterCalculator';
import { BEVERAGES } from '../../constants/beverages';

export default function StatsScreen() {
  const theme = useTheme();
  const { weeklyData, dailyGoal, todayTotal } = useAppContext();

  const stats = useMemo(() => {
    if (!weeklyData || weeklyData.length === 0) {
      return {
        avgDaily: 0,
        bestDay: 0,
        daysReachedGoal: 0,
        totalWeek: 0,
        mostConsumedBeverage: null,
        streak: 0,
      };
    }

    const totals = weeklyData.map((d) => d.totalWater);
    const avgDaily = Math.round(totals.reduce((a, b) => a + b, 0) / totals.length);
    const bestDay = Math.max(...totals);
    const daysReachedGoal = totals.filter((t) => t >= dailyGoal).length;
    const totalWeek = totals.reduce((a, b) => a + b, 0);

    // En çok tüketilen içecek
    const beverageCounts = {};
    weeklyData.forEach((day) => {
      day.entries.forEach((entry) => {
        if (!beverageCounts[entry.beverageName]) {
          beverageCounts[entry.beverageName] = {
            name: entry.beverageName,
            icon: entry.beverageIcon,
            color: entry.beverageColor,
            count: 0,
            totalMl: 0,
          };
        }
        beverageCounts[entry.beverageName].count += 1;
        beverageCounts[entry.beverageName].totalMl += entry.totalAmount;
      });
    });

    const mostConsumedBeverage = Object.values(beverageCounts).sort(
      (a, b) => b.count - a.count
    )[0] || null;

    // Mevcut seri (hedefe ulaşılan ardışık günler)
    let streak = 0;
    for (let i = weeklyData.length - 1; i >= 0; i--) {
      if (weeklyData[i].totalWater >= dailyGoal) {
        streak++;
      } else {
        break;
      }
    }

    return { avgDaily, bestDay, daysReachedGoal, totalWeek, mostConsumedBeverage, streak };
  }, [weeklyData, dailyGoal]);

  const StatCard = ({ icon, iconColor, title, value, subtitle }) => (
    <Surface style={[styles.statCard, { backgroundColor: theme.colors.surface, width: CARD_WIDTH }]} elevation={Platform.OS === 'ios' ? 0 : 1}>
      <MaterialCommunityIcons name={icon} size={24} color={iconColor || theme.colors.primary} />
      <Text style={[styles.statValue, { color: theme.colors.onSurface }]}>{value}</Text>
      <Text style={[styles.statTitle, { color: theme.colors.onSurfaceVariant }]}>{title}</Text>
      {subtitle && (
        <Text style={[styles.statSubtitle, { color: theme.colors.onSurfaceVariant }]}>
          {subtitle}
        </Text>
      )}
    </Surface>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['top']}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>
            📊 İstatistikler
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
            Son 7 günlük performansınız
          </Text>
        </View>

        {/* Haftalık Grafik */}
        <Surface style={[styles.chartCard, { backgroundColor: theme.colors.surface }]} elevation={Platform.OS === 'ios' ? 1 : 2}>
          <Text style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
            Haftalık Tüketim
          </Text>
          <WeeklyChart data={weeklyData} dailyGoal={dailyGoal} />
        </Surface>

        {/* Özet Kartları */}
        <View style={styles.statsGrid}>
          <StatCard
            icon="water-check"
            iconColor="#4CAF50"
            title="Ortalama / Gün"
            value={formatMl(stats.avgDaily)}
          />
          <StatCard
            icon="trophy"
            iconColor="#FFA726"
            title="En İyi Gün"
            value={formatMl(stats.bestDay)}
          />
          <StatCard
            icon="target"
            iconColor="#42A5F5"
            title="Hedef Başarı"
            value={`${stats.daysReachedGoal}/7`}
            subtitle="gün"
          />
          <StatCard
            icon="fire"
            iconColor="#EF5350"
            title="Mevcut Seri"
            value={`${stats.streak}`}
            subtitle="gün üst üste"
          />
        </View>

        {/* Haftalık Toplam */}
        <Surface style={[styles.totalCard, { backgroundColor: theme.colors.surface }]} elevation={Platform.OS === 'ios' ? 0 : 1}>
          <View style={styles.totalRow}>
            <View>
              <Text style={[styles.totalLabel, { color: theme.colors.onSurfaceVariant }]}>
                Haftalık Toplam
              </Text>
              <Text style={[styles.totalValue, { color: theme.colors.primary }]}>
                {formatMl(stats.totalWeek)}
              </Text>
            </View>
            <MaterialCommunityIcons name="water" size={36} color={theme.colors.primary} />
          </View>
          <Divider style={{ marginVertical: 12 }} />
          <View style={styles.totalRow}>
            <View>
              <Text style={[styles.totalLabel, { color: theme.colors.onSurfaceVariant }]}>
                Bugünkü Hedef
              </Text>
              <Text style={[styles.totalValue, { color: theme.colors.onSurface }]}>
                {formatMl(todayTotal)} / {formatMl(dailyGoal)}
              </Text>
            </View>
            <View style={[
              styles.goalBadge,
              { backgroundColor: todayTotal >= dailyGoal ? '#E8F5E9' : '#FFF3E0' },
            ]}>
              <Text style={{
                color: todayTotal >= dailyGoal ? '#4CAF50' : '#FF9800',
                fontSize: 12,
                fontWeight: '700',
              }}>
                {todayTotal >= dailyGoal ? '✅ Tamamlandı' : `${Math.round((todayTotal / dailyGoal) * 100)}%`}
              </Text>
            </View>
          </View>
        </Surface>

        {/* En Çok Tüketilen */}
        {stats.mostConsumedBeverage && (
          <Surface style={[styles.favCard, { backgroundColor: theme.colors.surface }]} elevation={Platform.OS === 'ios' ? 0 : 1}>
            <Text style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
              ❤️ En Çok İçilen
            </Text>
            <View style={styles.favRow}>
              <View style={styles.favIcon}>
                {(() => {
                  const bev = BEVERAGES.find((b) => b.name === stats.mostConsumedBeverage.name);
                  return bev?.image ? (
                    <Image source={bev.image} style={{ width: 40, height: 40, borderRadius: 10 }} resizeMode="contain" />
                  ) : (
                    <MaterialCommunityIcons name={stats.mostConsumedBeverage.icon || 'water'} size={28} color={theme.colors.primary} />
                  );
                })()}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.favName, { color: theme.colors.onSurface }]}>
                  {stats.mostConsumedBeverage.name}
                </Text>
                <Text style={[styles.favDetail, { color: theme.colors.onSurfaceVariant }]}>
                  {stats.mostConsumedBeverage.count} kez • Toplam {formatMl(stats.mostConsumedBeverage.totalMl)}
                </Text>
              </View>
            </View>
          </Surface>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  chartCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    gap: 6,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
  },
  statTitle: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  statSubtitle: {
    fontSize: 10,
  },
  totalCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  goalBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  favCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  favRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  favIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favName: {
    fontSize: 17,
    fontWeight: '700',
  },
  favDetail: {
    fontSize: 13,
    marginTop: 2,
  },
});
