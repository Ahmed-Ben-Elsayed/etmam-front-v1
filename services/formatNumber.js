/**
 * تنسيق الأرقام الكبيرة إلى صيغة مختصرة
 * @param {number} num - الرقم المراد تنسيقه
 * @param {number} decimals - عدد المنازل العشرية (افتراضي: 1)
 * @returns {string} الرقم المنسق (مثال: 1.5K, 2.3M, 1.2B)
 */
export const formatNumber = (num, decimals = 1) => {
  if (num === null || num === undefined || isNaN(num)) {
    return '0';
  }

  const absNum = Math.abs(num);

  // تريليون
  if (absNum >= 1e12) {
    return (num / 1e12).toFixed(decimals) + 'T';
  }

  // مليار
  if (absNum >= 1e9) {
    return (num / 1e9).toFixed(decimals) + 'B';
  }

  // مليون
  if (absNum >= 1e6) {
    return (num / 1e6).toFixed(decimals) + 'M';
  }

  // ألف
  if (absNum >= 1e3) {
    return (num / 1e3).toFixed(decimals) + 'K';
  }

  // أقل من ألف
  return num.toString();
};

/**
 * تنسيق الأرقام مع فواصل الآلاف
 * @param {number} num - الرقم المراد تنسيقه
 * @param {string} locale - اللغة (افتراضي: 'ar-SA')
 * @returns {string} الرقم مع فواصل
 */
export const formatNumberWithCommas = (num, locale = 'ar-SA') => {
  if (num === null || num === undefined || isNaN(num)) {
    return '0';
  }

  return new Intl.NumberFormat(locale).format(num);
};

/**
 * تنسيق الأرقام مع اختيار بين الصيغتين
 * @param {number} num - الرقم المراد تنسيقه
 * @param {string} type - نوع التنسيق ('short' أو 'comma')
 * @param {number} decimals - عدد المنازل العشرية
 * @returns {string} الرقم المنسق
 */
export const formatNumberComplex = (num, type = 'short', decimals = 1) => {
  if (type === 'short') {
    return formatNumber(num, decimals);
  } else if (type === 'comma') {
    return formatNumberWithCommas(num);
  }
  return num.toString();
};
