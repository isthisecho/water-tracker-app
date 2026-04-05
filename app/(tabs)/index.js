import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Platform } from 'react-native';
import { Text, FAB, useTheme, Surface } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppContext } from '../_layout';
import CircularProgress from '../../components/CircularProgress';
import QuickAddButton from '../../components/QuickAddButton';
import DrinkLogItem from '../../components/DrinkLogItem';
import AddDrinkModal from '../../components/AddDrinkModal';
import { QUICK_AMOUNTS } from '../../constants/beverages';
import { formatMl } from '../../utils/waterCalculator';

export default function HomeScreen() {
  const theme = useTheme();
  const {
    todayLog,
    todayTotal,
    dailyGoal,
    quickAddWater,
    addDrink,
    removeDrink,
  } = useAppContext();
  const [modalVisible, setModalVisible] = useState(false);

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
          <Text style={[styles.greeting, { color: theme.colors.onSurfaceVariant }]}>
            💧 Günlük Su Takibi
          </Text>
          <Text style={[styles.dateText, { color: theme.colors.onSurfaceVariant }]}>
            {new Date().toLocaleDateString('tr-TR', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </Text>
        </View>

        {/* Dairesel İlerleme */}
        <Surface style={[styles.progressCard, { backgroundColor: theme.colors.surface }]} elevation={Platform.OS === 'ios' ? 1 : 2}>
          <CircularProgress current={todayTotal} goal={dailyGoal} />
          <View style={styles.progressInfo}>
            <View style={styles.progressStat}>
              <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>
                İçilen
              </Text>
              <Text style={[styles.statValue, { color: theme.colors.primary }]}>
                {formatMl(todayTotal)}
              </Text>
            </View>
            <View style={[styles.progressDivider, { backgroundColor: theme.colors.outline }]} />
            <View style={styles.progressStat}>
              <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>
                Kalan
              </Text>
              <Text style={[styles.statValue, { color: theme.colors.onSurface }]}>
                {formatMl(Math.max(0, dailyGoal - todayTotal))}
              </Text>
            </View>
          </View>
        </Surface>

        {/* Hızlı Ekleme */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            ⚡ Hızlı Su Ekle
          </Text>
          <View style={styles.quickAddRow}>
            {QUICK_AMOUNTS.map((amount) => (
              <QuickAddButton
                key={amount}
                amount={amount}
                onPress={quickAddWater}
              />
            ))}
          </View>
        </View>

        {/* Bugünkü Tüketim */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              📋 Bugünkü Tüketim
            </Text>
            <Text style={[styles.logCount, { color: theme.colors.onSurfaceVariant }]}>
              {todayLog.length} kayıt
            </Text>
          </View>

          {todayLog.length === 0 ? (
            <Surface style={[styles.emptyState, { backgroundColor: theme.colors.surface }]} elevation={Platform.OS === 'ios' ? 0 : 1}>
              <Text style={{ fontSize: 40 }}>🥤</Text>
              <Text style={[styles.emptyText, { color: theme.colors.onSurfaceVariant }]}>
                Henüz bir şey içmediniz
              </Text>
              <Text style={[styles.emptySubtext, { color: theme.colors.onSurfaceVariant }]}>
                Su eklemek için aşağıdaki + butonuna dokunun
              </Text>
            </Surface>
          ) : (
            [...todayLog].reverse().map((entry) => (
              <DrinkLogItem
                key={entry.id}
                entry={entry}
                onDelete={removeDrink}
              />
            ))
          )}
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* FAB */}
      <FAB
        icon="plus"
        label="İçecek Ekle"
        onPress={() => setModalVisible(true)}
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        color="#FFFFFF"
      />

      {/* Modal */}
      <AddDrinkModal
        visible={modalVisible}
        onDismiss={() => setModalVisible(false)}
        onAdd={addDrink}
      />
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
  greeting: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '500',
  },
  progressCard: {
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  progressInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    width: '100%',
    justifyContent: 'center',
  },
  progressStat: {
    alignItems: 'center',
    flex: 1,
  },
  progressDivider: {
    width: 1,
    height: 36,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  logCount: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 12,
  },
  quickAddRow: {
    flexDirection: 'row',
    gap: 8,
  },
  emptyState: {
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    gap: 8,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 12,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 16,
    borderRadius: 16,
  },
});
