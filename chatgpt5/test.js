// --------------------------
// Elements
// --------------------------
const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const langToggle = document.getElementById('langToggle');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const htmlTag = document.documentElement;

// --------------------------
// THEME TOGGLE 🌙 / ☀️
// --------------------------
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.replace('light-mode', 'dark-mode');
  themeToggle.textContent = '☀️';
} else {
  body.classList.add('light-mode');
  themeToggle.textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
  const isDark = body.classList.contains('dark-mode');
  body.classList.toggle('dark-mode', !isDark);
  body.classList.toggle('light-mode', isDark);
  themeToggle.textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// --------------------------
// HAMBURGER MENU 🍔
// --------------------------
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.textContent = navMenu.classList.contains('active') ? '✖' : '☰';
});

document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.textContent = '☰';
  });
});

// --------------------------
// ACCORDION
// --------------------------
document.querySelectorAll('.accordion-item').forEach(item => {
  const header = item.querySelector('.accordion-header');
  header.addEventListener('click', () => {
    const open = item.classList.contains('active');
    document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
    if (!open) item.classList.add('active');
  });
});

// --------------------------
// TESTIMONIAL AUTO SLIDER
// --------------------------
const testimonials = document.querySelectorAll('.testimonial');
let currentIndex = 0;

function showTestimonial(index) {
  testimonials.forEach((t, i) => {
    t.classList.toggle('active', i === index);
  });
}

setInterval(() => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial(currentIndex);
}, 5000);
showTestimonial(currentIndex);

// --------------------------
// TRANSLATIONS (EN / AR)
// --------------------------
const translations = {
  en: {
    menu_services: "Services",
    menu_cases: "Case Studies",
    menu_process: "Process",
    menu_team: "Team",
    menu_contact: "Contact",
    menu_quote: "Request a quote",
    hero_title: "Navigating the digital landscape for success",
    hero_desc: "Our digital marketing agency helps businesses grow and succeed online through innovative strategies and performance-driven campaigns.",
    hero_cta: "Book a consultation",
    services_title: "Services",
    srv1: "Search Engine Optimization",
    srv1_desc: "Boost your visibility and drive organic traffic with our SEO expertise.",
    srv2: "Pay-per-click Advertising",
    srv2_desc: "Maximize ROI with targeted and optimized ad campaigns.",
    srv3: "Social Media Marketing",
    srv3_desc: "Engage your audience across all major social platforms.",
    srv4: "Email Marketing",
    srv4_desc: "Reach customers directly with personalized and impactful messages.",
    srv5: "Content Creation",
    srv5_desc: "Craft high-quality content that aligns with your brand’s voice.",
    srv6: "Analytics & Tracking",
    srv6_desc: "Measure performance and gain insights with powerful analytics.",
    why_title: "Let’s make things happen",
    why_desc: "Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.",
    why_cta: "Get your free proposal",
    cases_title: "Case Studies",
    process_title: "Our Working Process",
    team_title: "Team",
    testimonials_title: "Testimonials",
    contact_title: "Contact Us",
    contact_cta: "Send Message",
    footer_subscribe: "Subscribe to our newsletter",
    footer_copy: "© 2025 Positivus. All rights reserved.",
  },
  ar: {
    menu_services: "خدماتنا",
    menu_cases: "دراسات الحالة",
    menu_process: "آلية العمل",
    menu_team: "الفريق",
    menu_contact: "تواصل معنا",
    menu_quote: "اطلب عرض سعر",
    hero_title: "نقود نجاحك في العالم الرقمي",
    hero_desc: "نساعد الشركات على النمو والنجاح عبر الإنترنت من خلال استراتيجيات مبتكرة وحملات تسويقية فعالة.",
    hero_cta: "احجز استشارة",
    services_title: "خدماتنا",
    srv1: "تحسين محركات البحث",
    srv1_desc: "نزيد ظهورك عبر الإنترنت من خلال تحسينات متقدمة في محركات البحث.",
    srv2: "الإعلانات المدفوعة",
    srv2_desc: "نحقق أقصى عائد استثمار من خلال حملات مدفوعة مستهدفة.",
    srv3: "التسويق عبر وسائل التواصل",
    srv3_desc: "ننشئ تفاعلاً قوياً مع جمهورك عبر المنصات الاجتماعية.",
    srv4: "التسويق عبر البريد الإلكتروني",
    srv4_desc: "نصل إلى عملائك مباشرة برسائل مخصصة وفعالة.",
    srv5: "إنشاء المحتوى",
    srv5_desc: "نكتب محتوى عالي الجودة يعكس هوية علامتك التجارية.",
    srv6: "التحليل والتتبع",
    srv6_desc: "نقيس الأداء ونحلل النتائج لتطوير استراتيجياتك.",
    why_title: "دعنا نجعل الأمور تحدث",
    why_desc: "تواصل معنا اليوم لمعرفة كيف يمكن لخدماتنا التسويقية أن تساعد عملك على النجاح والنمو.",
    why_cta: "احصل على عرض مجاني",
    cases_title: "دراسات الحالة",
    process_title: "آلية عملنا",
    team_title: "فريق العمل",
    testimonials_title: "آراء عملائنا",
    contact_title: "تواصل معنا",
    contact_cta: "إرسال الرسالة",
    footer_subscribe: "اشترك في نشرتنا البريدية",
    footer_copy: "© 2025 بوزيتيفوس. جميع الحقوق محفوظة.",
  }
};

// --------------------------
// LANGUAGE TOGGLE 🌍
// --------------------------
let currentLang = localStorage.getItem('lang') || 'en';
applyLanguage(currentLang);

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  localStorage.setItem('lang', currentLang);
  applyLanguage(currentLang);
});

function applyLanguage(lang) {
  const t = translations[lang];
  htmlTag.lang = lang;
  htmlTag.dir = lang === 'ar' ? 'rtl' : 'ltr';
  body.style.fontFamily = lang === 'ar' ? "'Cairo', sans-serif" : "'Inter', sans-serif";
  langToggle.textContent = lang === 'ar' ? 'EN' : 'AR';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });
}
