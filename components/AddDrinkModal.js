import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, Pressable, Image } from 'react-native';
import { Modal, Portal, Text, TextInput, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import BeverageCard from './BeverageCard';
import { BEVERAGES } from '../constants/beverages';
import { formatMl, calculateWaterAmount } from '../utils/waterCalculator';
import * as Haptics from 'expo-haptics';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const AddDrinkModal = ({ visible, onDismiss, onAdd }) => {
  const theme = useTheme();
  const [selectedBeverage, setSelectedBeverage] = useState(null);
  const [amount, setAmount] = useState('');

  const handleSelectBeverage = (beverage) => {
    setSelectedBeverage(beverage);
    setAmount(String(beverage.defaultAmount));
  };

  const handleAdd = () => {
    if (!selectedBeverage || !amount || isNaN(parseInt(amount))) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onAdd(selectedBeverage, parseInt(amount));
    handleClose();
  };

  const handleClose = () => {
    setSelectedBeverage(null);
    setAmount('');
    onDismiss();
  };

  const waterAmount = selectedBeverage && amount
    ? calculateWaterAmount(parseInt(amount) || 0, selectedBeverage.waterRatio)
    : 0;

  const quickAmounts = [150, 200, 250, 330, 500];

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={handleClose}
        contentContainerStyle={[
          styles.modal,
          {
            backgroundColor: theme.colors.surface,
            maxHeight: SCREEN_HEIGHT * 0.85,
          },
        ]}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Handle bar */}
          <View style={styles.handleContainer}>
            <View style={[styles.handle, { backgroundColor: theme.dark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)' }]} />
          </View>

          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={[styles.title, { color: theme.colors.onSurface }]}>
                İçecek Ekle
              </Text>
              <Text style={[styles.headerSubtitle, { color: theme.colors.onSurfaceVariant }]}>
                Ne içtiniz? Birini seçin
              </Text>
            </View>
            <Pressable
              onPress={handleClose}
              style={({ pressed }) => [
                styles.closeBtn,
                {
                  backgroundColor: theme.dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
                  opacity: pressed ? 0.6 : 1,
                },
              ]}
            >
              <MaterialCommunityIcons name="close" size={18} color={theme.colors.onSurfaceVariant} />
            </Pressable>
          </View>

          {/* İçecek Grid */}
          <View style={styles.beverageGrid}>
            {BEVERAGES.map((beverage) => (
              <BeverageCard
                key={beverage.id}
                beverage={beverage}
                selected={selectedBeverage?.id === beverage.id}
                onPress={handleSelectBeverage}
              />
            ))}
          </View>

          {/* Miktar Seçimi */}
          {selectedBeverage && (
            <View style={styles.amountSection}>
              {/* Seçili içecek banner */}
              <View style={[styles.selectedBanner, { backgroundColor: theme.dark ? 'rgba(66,165,245,0.12)' : 'rgba(30,136,229,0.06)' }]}>
                <Image
                  source={selectedBeverage.image}
                  style={{ width: 32, height: 32, borderRadius: 8 }}
                  resizeMode="contain"
                />
                <Text style={[styles.selectedName, { color: theme.colors.onSurface }]}>
                  {selectedBeverage.name}
                </Text>
                <Text style={[styles.selectedRatio, { color: theme.colors.onSurfaceVariant }]}>
                  %{Math.round(selectedBeverage.waterRatio * 100)} su
                </Text>
              </View>

              <Text style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}>
                Miktar seçin
              </Text>

              {/* Pill style miktar butonları */}
              <View style={styles.quickAmounts}>
                {quickAmounts.map((quickAmt) => {
                  const isSelected = amount === String(quickAmt);
                  return (
                    <Pressable
                      key={quickAmt}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        setAmount(String(quickAmt));
                      }}
                      style={[
                        styles.amountPill,
                        {
                          backgroundColor: isSelected
                            ? theme.colors.primary
                            : (theme.dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)'),
                          borderColor: isSelected
                            ? theme.colors.primary
                            : (theme.dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)'),
                        },
                      ]}
                    >
                      <Text style={[
                        styles.amountPillText,
                        { color: isSelected ? '#FFFFFF' : theme.colors.onSurface },
                      ]}>
                        {quickAmt}
                      </Text>
                      <Text style={[
                        styles.amountPillUnit,
                        { color: isSelected ? 'rgba(255,255,255,0.7)' : theme.colors.onSurfaceVariant },
                      ]}>
                        ml
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {/* Manuel input */}
              <TextInput
                mode="outlined"
                label="Veya manuel girin"
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                style={styles.input}
                right={<TextInput.Affix text="ml" />}
                dense
              />

              {/* Su içeriği bilgisi */}
              {waterAmount > 0 && (
                <View style={[styles.waterResult, { backgroundColor: theme.dark ? 'rgba(66,165,245,0.12)' : '#E3F2FD' }]}>
                  <MaterialCommunityIcons name="water" size={20} color={theme.colors.primary} />
                  <View style={styles.waterResultText}>
                    <Text style={[styles.waterResultValue, { color: theme.colors.primary }]}>
                      {formatMl(waterAmount)}
                    </Text>
                    <Text style={[styles.waterResultLabel, { color: theme.colors.onSurfaceVariant }]}>
                      su olarak hesaplandı
                    </Text>
                  </View>
                </View>
              )}
            </View>
          )}

          {/* Aksiyon butonları */}
          <View style={styles.actions}>
            <Pressable
              onPress={handleClose}
              style={({ pressed }) => [
                styles.cancelBtn,
                {
                  backgroundColor: theme.dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Text style={[styles.cancelText, { color: theme.colors.onSurfaceVariant }]}>
                İptal
              </Text>
            </Pressable>

            <Pressable
              onPress={handleAdd}
              disabled={!selectedBeverage || !amount}
              style={({ pressed }) => [
                styles.addBtn,
                {
                  backgroundColor: (!selectedBeverage || !amount)
                    ? (theme.dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)')
                    : theme.colors.primary,
                  opacity: pressed && selectedBeverage && amount ? 0.85 : 1,
                  transform: [{ scale: pressed && selectedBeverage && amount ? 0.97 : 1 }],
                },
              ]}
            >
              <MaterialCommunityIcons
                name="plus"
                size={18}
                color={(!selectedBeverage || !amount) ? theme.colors.onSurfaceVariant : '#FFFFFF'}
              />
              <Text style={[
                styles.addText,
                { color: (!selectedBeverage || !amount) ? theme.colors.onSurfaceVariant : '#FFFFFF' },
              ]}>
                Ekle
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </Modal>
    </Portal>
  );
};

const styles = StyleSheet.create({
  modal: {
    marginHorizontal: 12,
    marginBottom: 12,
    marginTop: 'auto',
    borderRadius: 28,
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 8,
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
    marginTop: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  beverageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'center',
    marginBottom: 8,
  },
  amountSection: {
    marginTop: 8,
  },
  selectedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    gap: 10,
    marginBottom: 16,
  },
  selectedName: {
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
  },
  selectedRatio: {
    fontSize: 12,
    fontWeight: '600',
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
  },
  quickAmounts: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  amountPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    gap: 2,
  },
  amountPillText: {
    fontSize: 14,
    fontWeight: '700',
  },
  amountPillUnit: {
    fontSize: 10,
    fontWeight: '500',
  },
  input: {
    marginBottom: 12,
    fontSize: 14,
  },
  waterResult: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    gap: 12,
    marginBottom: 4,
  },
  waterResultText: {
    flex: 1,
  },
  waterResultValue: {
    fontSize: 18,
    fontWeight: '800',
  },
  waterResultLabel: {
    fontSize: 11,
    marginTop: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  cancelBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '600',
  },
  addBtn: {
    flex: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 6,
  },
  addText: {
    fontSize: 15,
    fontWeight: '700',
  },
});

export default AddDrinkModal;
