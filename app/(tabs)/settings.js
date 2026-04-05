import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert, Platform } from 'react-native';
import {
  Text,
  Surface,
  useTheme,
  Switch,
  TextInput,
  Button,
  Divider,
  List,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppContext } from '../_layout';
import { formatMl } from '../../utils/waterCalculator';
import { calculateDailyGoal } from '../../utils/waterCalculator';

export default function SettingsScreen() {
  const theme = useTheme();
  const { settings, updateSettings, isDark, toggleTheme, dailyGoal } = useAppContext();
  const [weightInput, setWeightInput] = useState(String(settings.weight || 70));
  const [goalInput, setGoalInput] = useState(
    settings.manualGoal ? String(settings.manualGoal) : ''
  );
  const [isEditing, setIsEditing] = useState(false);

  const handleSaveWeight = () => {
    const weight = parseInt(weightInput);
    if (isNaN(weight) || weight < 20 || weight > 300) {
      Alert.alert('Hata', 'Lütfen geçerli bir kilo girin (20-300 kg)');
      return;
    }
    updateSettings({ weight });
    setIsEditing(false);
  };

  const handleSaveGoal = () => {
    const goal = goalInput ? parseInt(goalInput) : null;
    if (goal !== null && (isNaN(goal) || goal < 500 || goal > 10000)) {
      Alert.alert('Hata', 'Lütfen geçerli bir hedef girin (500-10000 ml)');
      return;
    }
    updateSettings({ manualGoal: goal });
  };

  const handleClearGoal = () => {
    setGoalInput('');
    updateSettings({ manualGoal: null });
  };

  const calculatedGoal = calculateDailyGoal(parseInt(weightInput) || 70);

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
            ⚙️ Ayarlar
          </Text>
        </View>

        {/* Tema */}
        <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={Platform.OS === 'ios' ? 0 : 1}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <MaterialCommunityIcons
                name={isDark ? 'weather-night' : 'white-balance-sunny'}
                size={24}
                color={isDark ? '#FFD54F' : '#FFA726'}
              />
              <View style={{ marginLeft: 14 }}>
                <Text style={[styles.settingLabel, { color: theme.colors.onSurface }]}>
                  Koyu Mod
                </Text>
                <Text style={[styles.settingDesc, { color: theme.colors.onSurfaceVariant }]}>
                  {isDark ? 'Koyu tema aktif' : 'Açık tema aktif'}
                </Text>
              </View>
            </View>
            <Switch value={isDark} onValueChange={toggleTheme} />
          </View>
        </Surface>

        {/* Kilo & Hedef */}
        <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={Platform.OS === 'ios' ? 0 : 1}>
          <Text style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
            🏋️ Kilo & Su Hedefi
          </Text>

          <View style={styles.inputRow}>
            <TextInput
              mode="outlined"
              label="Kilonuz (kg)"
              value={weightInput}
              onChangeText={(text) => {
                setWeightInput(text);
                setIsEditing(true);
              }}
              keyboardType="numeric"
              style={styles.input}
              right={<TextInput.Affix text="kg" />}
            />
            {isEditing && (
              <Button
                mode="contained"
                onPress={handleSaveWeight}
                style={styles.saveBtn}
                compact
              >
                Kaydet
              </Button>
            )}
          </View>

          <View style={[styles.infoBox, { backgroundColor: theme.dark ? 'rgba(66,165,245,0.1)' : '#E3F2FD' }]}>
            <Text style={[styles.infoText, { color: theme.colors.primary }]}>
              💡 Önerilen günlük su: {formatMl(calculatedGoal)} ({parseInt(weightInput) || 70}kg × 30ml)
            </Text>
          </View>

          <Divider style={{ marginVertical: 16 }} />

          <Text style={[styles.settingLabel, { color: theme.colors.onSurface, marginBottom: 8 }]}>
            Manuel Hedef (opsiyonel)
          </Text>
          <Text style={[styles.settingDesc, { color: theme.colors.onSurfaceVariant, marginBottom: 12 }]}>
            Otomatik hesaplamayı geçersiz kılmak için buraya elle bir hedef girin
          </Text>

          <View style={styles.inputRow}>
            <TextInput
              mode="outlined"
              label="Manuel hedef (ml)"
              value={goalInput}
              onChangeText={setGoalInput}
              keyboardType="numeric"
              style={styles.input}
              right={<TextInput.Affix text="ml" />}
              placeholder={`Varsayılan: ${calculatedGoal}ml`}
            />
            <Button
              mode="contained"
              onPress={handleSaveGoal}
              style={styles.saveBtn}
              compact
            >
              Ayarla
            </Button>
          </View>

          {settings.manualGoal && (
            <Button
              mode="text"
              onPress={handleClearGoal}
              compact
              textColor={theme.colors.error}
              style={{ alignSelf: 'flex-start', marginTop: 4 }}
            >
              Manuel hedefi kaldır
            </Button>
          )}

          <View style={[styles.currentGoalBox, { backgroundColor: theme.dark ? 'rgba(76,175,80,0.1)' : '#E8F5E9' }]}>
            <MaterialCommunityIcons name="target" size={20} color="#4CAF50" />
            <Text style={{ color: '#4CAF50', fontWeight: '700', fontSize: 14, marginLeft: 8 }}>
              Aktif Hedef: {formatMl(dailyGoal)}
            </Text>
          </View>
        </Surface>

        {/* Bilgi */}
        <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={Platform.OS === 'ios' ? 0 : 1}>
          <Text style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
            ℹ️ Bilgi
          </Text>
          <List.Item
            title="Su Takip Uygulaması"
            description="v1.0.0"
            left={(props) => <List.Icon {...props} icon="information" />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
          />
          <Divider />
          <List.Item
            title="Günlük su ihtiyacı"
            description="Vücut ağırlığınızın kg başına 30ml su içmeniz önerilir"
            left={(props) => <List.Icon {...props} icon="water-alert" />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
          />
          <Divider />
          <List.Item
            title="İçeceklerin su oranı"
            description="Farklı içeceklerin su içeriği otomatik olarak hesaplanır"
            left={(props) => <List.Icon {...props} icon="calculator" />}
            titleStyle={{ color: theme.colors.onSurface }}
            descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
          />
        </Surface>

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
  },
  card: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  settingDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  input: {
    flex: 1,
  },
  saveBtn: {
    borderRadius: 12,
    marginTop: 6,
  },
  infoBox: {
    padding: 12,
    borderRadius: 12,
  },
  infoText: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  currentGoalBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    marginTop: 12,
  },
});
