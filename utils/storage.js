import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  DRINK_LOG: 'drink_log',
  SETTINGS: 'settings',
};

/**
 * Bugünün tarih anahtarını döndürür (YYYY-MM-DD)
 */
export const getTodayKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

/**
 * Belirli bir günün içecek loglarını getirir
 */
export const getDrinkLog = async (dateKey) => {
  try {
    const key = `${KEYS.DRINK_LOG}_${dateKey}`;
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('getDrinkLog error:', error);
    return [];
  }
};

/**
 * İçecek loguna yeni bir kayıt ekler
 */
export const addDrinkEntry = async (dateKey, entry) => {
  try {
    const key = `${KEYS.DRINK_LOG}_${dateKey}`;
    const existing = await getDrinkLog(dateKey);
    const updated = [...existing, { ...entry, id: Date.now().toString(), timestamp: new Date().toISOString() }];
    await AsyncStorage.setItem(key, JSON.stringify(updated));
    return updated;
  } catch (error) {
    console.error('addDrinkEntry error:', error);
    return null;
  }
};

/**
 * Belirli bir log kaydını siler
 */
export const removeDrinkEntry = async (dateKey, entryId) => {
  try {
    const key = `${KEYS.DRINK_LOG}_${dateKey}`;
    const existing = await getDrinkLog(dateKey);
    const updated = existing.filter((e) => e.id !== entryId);
    await AsyncStorage.setItem(key, JSON.stringify(updated));
    return updated;
  } catch (error) {
    console.error('removeDrinkEntry error:', error);
    return null;
  }
};

/**
 * Son 7 günün log verilerini getirir
 */
export const getWeeklyData = async () => {
  try {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      const log = await getDrinkLog(dateKey);
      const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
      days.push({
        dateKey,
        dayName: dayNames[date.getDay()],
        dayNumber: date.getDate(),
        entries: log,
        totalWater: log.reduce((sum, e) => sum + (e.waterAmount || 0), 0),
      });
    }
    return days;
  } catch (error) {
    console.error('getWeeklyData error:', error);
    return [];
  }
};

/**
 * Ayarları kaydet
 */
export const saveSettings = async (settings) => {
  try {
    await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.error('saveSettings error:', error);
    return false;
  }
};

/**
 * Ayarları getir
 */
export const getSettings = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.SETTINGS);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('getSettings error:', error);
    return null;
  }
};
