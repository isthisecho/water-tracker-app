import { useState, useEffect, useCallback } from 'react';
import { getDrinkLog, addDrinkEntry, removeDrinkEntry, getWeeklyData, getTodayKey, getSettings, saveSettings } from '../utils/storage';
import { calculateDailyGoal, calculateWaterAmount } from '../utils/waterCalculator';
import { DEFAULT_WEIGHT } from '../constants/beverages';

export const useWaterTracker = () => {
  const [todayLog, setTodayLog] = useState([]);
  const [weeklyData, setWeeklyData] = useState([]);
  const [settings, setSettings] = useState({
    weight: DEFAULT_WEIGHT,
    dailyGoal: calculateDailyGoal(DEFAULT_WEIGHT),
    manualGoal: null,
    isDarkMode: false,
  });
  const [loading, setLoading] = useState(true);

  const dailyGoal = settings.manualGoal || settings.dailyGoal;
  const todayTotal = todayLog.reduce((sum, entry) => sum + (entry.waterAmount || 0), 0);
  const todayKey = getTodayKey();

  // İlk yükleme
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      const [log, weekly, savedSettings] = await Promise.all([
        getDrinkLog(todayKey),
        getWeeklyData(),
        getSettings(),
      ]);
      setTodayLog(log || []);
      setWeeklyData(weekly || []);
      if (savedSettings) {
        setSettings(savedSettings);
      }
    } catch (error) {
      console.error('loadInitialData error:', error);
    } finally {
      setLoading(false);
    }
  };

  // İçecek ekle
  const addDrink = useCallback(async (beverage, amountMl) => {
    const waterAmount = calculateWaterAmount(amountMl, beverage.waterRatio);
    const entry = {
      beverageId: beverage.id,
      beverageName: beverage.name,
      beverageIcon: beverage.icon,
      beverageColor: beverage.color,
      totalAmount: amountMl,
      waterAmount,
      waterRatio: beverage.waterRatio,
    };

    const updated = await addDrinkEntry(todayKey, entry);
    if (updated) {
      setTodayLog(updated);
      // Haftalık veriyi de güncelle
      const weekly = await getWeeklyData();
      setWeeklyData(weekly);
    }
  }, [todayKey]);

  // İçecek sil
  const removeDrink = useCallback(async (entryId) => {
    const updated = await removeDrinkEntry(todayKey, entryId);
    if (updated) {
      setTodayLog(updated);
      const weekly = await getWeeklyData();
      setWeeklyData(weekly);
    }
  }, [todayKey]);

  // Ayarları güncelle
  const updateSettings = useCallback(async (newSettings) => {
    const updated = {
      ...settings,
      ...newSettings,
      dailyGoal: newSettings.weight
        ? calculateDailyGoal(newSettings.weight)
        : settings.dailyGoal,
    };
    setSettings(updated);
    await saveSettings(updated);
  }, [settings]);

  // Hızlı su ekle (sadece su, belirtilen ml ile)
  const quickAddWater = useCallback(async (amountMl) => {
    const waterBeverage = {
      id: 'water',
      name: 'Su',
      icon: 'water',
      waterRatio: 1.0,
      color: '#42A5F5',
    };
    await addDrink(waterBeverage, amountMl);
  }, [addDrink]);

  // Veriyi yenile
  const refresh = useCallback(async () => {
    await loadInitialData();
  }, []);

  return {
    todayLog,
    todayTotal,
    dailyGoal,
    weeklyData,
    settings,
    loading,
    addDrink,
    removeDrink,
    updateSettings,
    quickAddWater,
    refresh,
  };
};
