import { ML_PER_KG, DEFAULT_WEIGHT } from '../constants/beverages';

/**
 * Kiloya göre günlük önerilen su miktarını (ml) hesaplar
 * Formül: 30ml x vücut ağırlığı (kg)
 */
export const calculateDailyGoal = (weightKg = DEFAULT_WEIGHT) => {
  return Math.round(weightKg * ML_PER_KG);
};

/**
 * İçecekteki gerçek su miktarını hesaplar
 * @param {number} totalMl - İçilen miktar (ml)
 * @param {number} waterRatio - İçeceğin su oranı (0-1)
 * @returns {number} Su miktarı (ml)
 */
export const calculateWaterAmount = (totalMl, waterRatio) => {
  return Math.round(totalMl * waterRatio);
};

/**
 * İlerleme yüzdesini hesaplar (0-1 arası)
 */
export const calculateProgress = (currentMl, goalMl) => {
  if (goalMl <= 0) return 0;
  return Math.min(currentMl / goalMl, 1);
};

/**
 * ml değerini okunabilir formata çevirir
 */
export const formatMl = (ml) => {
  if (ml >= 1000) {
    const liters = (ml / 1000).toFixed(1);
    return `${liters}L`;
  }
  return `${ml}ml`;
};

/**
 * Yüzdeyi formatlı stringe çevirir
 */
export const formatPercentage = (ratio) => {
  return `%${Math.round(ratio * 100)}`;
};

/**
 * Zaman damgasını saat:dakika formatına çevirir
 */
export const formatTime = (isoString) => {
  const date = new Date(isoString);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};
