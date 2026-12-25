// === Store Settings (غير رقم الواتساب من هنا) ===
const WHATSAPP_NUMBER = "201000000000";

const translations = {
  ar: {
    brandName: "فوكس وهيما",
    navHome: "الرئيسية",
    navCollection: "الأقسام",
    navAbout: "عن المحل",
    navContact: "تواصل معنا",
    heroBadge: "تشكيلة 2026 الجديدة",
    heroTitle: "خطوتك بتفرق.. اختار ستايلك من فوكس وهيما",
    heroDesc: "أحدث موديلات السنيكرز والجزم الكاجوال والرياضية والكلاسيك بخامات مريحة وأسعار تنافسية.",
    heroBtnShop: "تصفح الأقسام",
    heroBtnContact: "اطلب عبر واتساب",
    collectionTitle: "أقسام المحل",
    collectionSub: "اختر القسم المناسب لإطلالتك",
    filterAll: "الكل",
    filterSneakers: "سنيكرز",
    filterCasual: "جزم كاجوال",
    filterRunning: "رانينج ورياضة",
    filterClassic: "كلاسيك",
    filterBoots: "بوت وهاف بوت",
    orderBtn: "اطلب عبر واتساب",
    sizesLabel: "المقاسات:",
    currency: "ج.م",
    feat1Title: "خامات عالية الجودة",
    feat1Desc: "ننتقي أفضل الموديلات المريحة للقدم والمناسبة للاستخدام اليومي الشاق.",
    feat2Title: "شحن سريع لجميع المحافظات",
    feat2Desc: "توصيل لحد باب البيت في أسرع وقت وبأفضل تكلفة شحن.",
    feat3Title: "تحديث مستمر للموديلات",
    feat3Desc: "بنوفرلك أحدث التريندات في عالم السنيكرز والجزم أول بأول وبأفضل سعر.",
    contactTitle: "جاهز تطلب مقاسك؟",
    contactDesc: "تواصل معانا مباشرة على واتساب وهنأكدلك المقاس والسعر والتوصيل فوراً.",
    contactBtn: "محادثة واتساب",
    footerCopy: "© 2026 فوكس وهيما للكوتشيات. جميع الحقوق محفوظة."
  },
  en: {
    brandName: "Fox & Hema",
    navHome: "Home",
    navCollection: "Categories",
    navAbout: "About",
    navContact: "Contact",
    heroBadge: "New 2026 Collection",
    heroTitle: "Step Up Your Style with Fox & Hema",
    heroDesc: "Latest sneakers, casual shoes, running shoes, and classic footwear with comfort and fair pricing.",
    heroBtnShop: "Browse Categories",
    heroBtnContact: "Order on WhatsApp",
    collectionTitle: "Shop by Category",
    collectionSub: "Pick the category that fits your look",
    filterAll: "All",
    filterSneakers: "Sneakers",
    filterCasual: "Casual Shoes",
    filterRunning: "Running & Sport",
    filterClassic: "Classic",
    filterBoots: "Boots",
    orderBtn: "Order on WhatsApp",
    sizesLabel: "Sizes:",
    currency: "EGP",
    feat1Title: "Quality Materials",
    feat1Desc: "Carefully selected comfortable models built for everyday wear.",
    feat2Title: "Fast Nationwide Shipping",
    feat2Desc: "Quick delivery to your doorstep at fair shipping rates.",
    feat3Title: "Fresh Drops",
    feat3Desc: "We keep our shelves updated with the latest sneaker and shoe trends.",
    contactTitle: "Ready to Order Your Size?",
    contactDesc: "Message us directly on WhatsApp to confirm size, price, and shipping.",
    contactBtn: "Chat on WhatsApp",
    footerCopy: "© 2026 Fox & Hema Sneakers. All rights reserved."
  }
};

const products = [
  {
    id: 1,
    category: "sneakers",
    catAr: "سنيكرز",
    catEn: "Sneakers",
    nameAr: "فوكس ستريت ريد",
    nameEn: "Fox Street Red",
    price: 1250,
    sizes: "40 - 45",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    category: "casual",
    catAr: "جزم كاجوال",
    catEn: "Casual Shoes",
    nameAr: "ستريت وايت كاجوال",
    nameEn: "Street White Casual",
    price: 1100,
    sizes: "39 - 44",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    category: "classic",
    catAr: "كلاسيك",
    catEn: "Classic",
    nameAr: "هيما كلاسيك بلاك",
    nameEn: "Hema Classic Black",
    price: 980,
    sizes: "41 - 45",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    category: "running",
    catAr: "رانينج ورياضة",
    catEn: "Running & Sport",
    nameAr: "إير سبورت جراي",
    nameEn: "Air Sport Grey",
    price: 1350,
    sizes: "40 - 46",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    category: "sneakers",
    catAr: "سنيكرز",
    catEn: "Sneakers",
    nameAr: "فوكس هاي توب",
    nameEn: "Fox High Top",
    price: 1400,
    sizes: "40 - 45",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    category: "boots",
    catAr: "بوت وهاف بوت",
    catEn: "Boots",
    nameAr: "هاف بوت جلد طبيعي",
    nameEn: "Leather Half Boot",
    price: 1550,
    sizes: "41 - 45",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80"
  }
];

let currentLang = "ar";
let currentFilter = "all";

document.addEventListener("DOMContentLoaded", () => {
  const productsGrid = document.getElementById("productsGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const langToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const generalWhatsapp = document.getElementById("generalWhatsapp");

  function renderProducts() {
    if (!productsGrid) return;
    const t = translations[currentLang];
    const filtered = currentFilter === "all"
      ? products
      : products.filter(p => p.category === currentFilter);

    productsGrid.innerHTML = filtered.map(p => {
      const title = currentLang === "ar" ? p.nameAr : p.nameEn;
      const cat = currentLang === "ar" ? p.catAr : p.catEn;
      const msg = encodeURIComponent(
        currentLang === "ar"
          ? `أهلاً، عاوز أطلب: ${title} (${cat}) - ${p.price} ج.م`
          : `Hi, I'd like to order: ${title} (${cat}) - ${p.price} EGP`
      );

      return `
        <article class="product-card">
          <img class="product-image" src="${p.image}" alt="${title}" loading="lazy" />
          <div class="product-body">
            <span class="product-cat">${cat}</span>
            <h3 class="product-title">${title}</h3>
            <div class="product-meta">
              <span class="product-price">${p.price} ${t.currency}</span>
              <span class="product-sizes">${t.sizesLabel} ${p.sizes}</span>
            </div>
            <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${msg}" target="_blank" rel="noopener" class="btn btn-primary">${t.orderBtn}</a>
          </div>
        </article>
      `;
    }).join("");
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    if (langToggle) {
      langToggle.textContent = lang === "ar" ? "EN" : "AR";
    }

    const t = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });

    if (generalWhatsapp) {
      generalWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}`;
    }

    renderProducts();
  }

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderProducts();
    });
  });

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "ar" ? "en" : "ar");
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const html = document.documentElement;
      const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
      html.setAttribute("data-theme", next);
    });
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navLinks.classList.remove("open");
      });
    });
  }

  applyLanguage("ar");
});
