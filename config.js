// config.js
// هذا الملف يحتوي على الإعدادات والمتغيرات العامة للموقع

// ألوان التصميم الأساسية
const COLORS = {
    primaryGold: '#d4af37',
    goldLight: '#f4e4a9',
    goldDark: '#b8941f',
    black: '#121212',
    darkGray: '#1e1e1e',
    mediumGray: '#2d2d2d',
    lightGray: '#e0e0e0',
    white: '#ffffff'
};

// إعدادات الحركات والظلال
const STYLES = {
    shadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
    transition: 'all 0.3s ease'
};

// أسماء الفئات بالعربية
const CATEGORY_NAMES = {
    'premium': 'ممتاز',
    'organic': 'عضوي',
    'herbal': 'أعشاب',
    'floral': 'زهور'
};

// إعدادات التصميم المتجاوب
const BREAKPOINTS = {
    mobile: 768,
    tablet: 992,
    desktop: 1200
};

// إعدادات التطبيق
const APP_CONFIG = {
    notificationDuration: 5000, // مدة ظهور الإشعارات بالميلي ثانية
    autoSlideInterval: 6000, // الفترة بين الشرائح التلقائية
    productsPerPage: 12 // عدد المنتجات في كل صفحة
};