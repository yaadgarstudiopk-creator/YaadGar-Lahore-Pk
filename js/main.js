/**
 * YaadGar – main.js (Fully Fixed)
 * Fixes: applyLanguage stub, lang-modal guard, 4-step observer,
 *        5-card why observer, product customizable note, scroll-spy
 */
'use strict';

const WA_NUMBER  = '923044100064';
const WA_DEFAULT = 'Hi, I want to order a personalized gift from YaadGar.';
const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg || WA_DEFAULT)}`;

// ──────────────────────────────────────────────
// 1. COPYRIGHT YEAR
// ──────────────────────────────────────────────
(function setYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = new Date().getFullYear();
})();

// ──────────────────────────────────────────────
// 2. TOP BAR
// ──────────────────────────────────────────────
(function initTopBar() {
  const bar   = document.getElementById('topbar');
  const close = document.getElementById('topbar-close');
  if (!bar) return;
  setTimeout(() => bar.classList.add('is-visible'), 100);
  if (close) close.addEventListener('click', () => { bar.classList.add('is-hidden'); adjustNavbarTop(); });
})();

// ──────────────────────────────────────────────
// 3. NAVBAR
// ──────────────────────────────────────────────
let topbarVisible = true;
function adjustNavbarTop() {
  const nav    = document.getElementById('navbar');
  const topbar = document.getElementById('topbar');
  if (!nav) return;
  topbarVisible = topbar && !topbar.classList.contains('is-hidden');
  const tbH = (topbarVisible && topbar) ? topbar.offsetHeight : 0;
  nav.classList.toggle('scrolled', window.scrollY > 50);
  nav.style.top = tbH + 'px';
}

(function initNavbar() {
  const nav        = document.getElementById('navbar');
  const hamburger  = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const backdrop   = document.getElementById('mobile-menu-backdrop');
  const hIcon      = document.getElementById('hamburger-icon');
  const xIcon      = document.getElementById('close-icon');
  if (!nav) return;

  setTimeout(() => nav.classList.add('is-visible'), 200);
  window.addEventListener('scroll', adjustNavbarTop, { passive: true });
  adjustNavbarTop();

  function smoothScrollTo(href) {
    const target = document.querySelector(href);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.pageYOffset - 100;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  document.querySelectorAll('.nav-link, .mobile-nav-link, .nav-logo').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) { e.preventDefault(); closeMobileMenu(); smoothScrollTo(href); }
    });
  });

  document.querySelectorAll('.footer-link').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) { e.preventDefault(); smoothScrollTo(href); }
    });
  });

  function openMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('is-open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
    if (hIcon) hIcon.style.display = 'none';
    if (xIcon) xIcon.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }
  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    if (hIcon) hIcon.style.display = 'block';
    if (xIcon) xIcon.style.display = 'none';
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', () => {
    mobileMenu && mobileMenu.classList.contains('is-open') ? closeMobileMenu() : openMobileMenu();
  });
  if (backdrop) backdrop.addEventListener('click', closeMobileMenu);

  const viewProdBtn = document.getElementById('hero-view-products');
  if (viewProdBtn) viewProdBtn.addEventListener('click', () => smoothScrollTo('#products'));
})();

// ──────────────────────────────────────────────
// 4. HERO ANIMATIONS
// ──────────────────────────────────────────────
(function initHero() {
  ['hero-headline','hero-subtext','hero-cta','hero-trust','hp1','hp2','hp3','hp4','hp5'].forEach(id => {
    const el = document.getElementById(id);
    if (el) setTimeout(() => el.classList.add('is-visible'), 50);
  });
  const container = document.getElementById('hero-particles');
  if (container) {
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'hero-particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.top  = Math.random() * 100 + '%';
      p.style.animationDelay    = (Math.random() * 6).toFixed(2) + 's';
      p.style.animationDuration = (4 + Math.random() * 4).toFixed(2) + 's';
      container.appendChild(p);
    }
  }
})();

// ──────────────────────────────────────────────
// 5. PRODUCTS
// ──────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1, name: 'Signature White Mug – Classic Edition', category: 'Mug',
    description: 'Our premium white ceramic mug is crafted for those who believe every sip deserves a memory. Personalized with your chosen photo, name, or heartfelt message on the finest gloss-coated surface — this mug makes every morning feel special.',
    image: 'assets/images/Products/Product 1/WM.jfif', badge: 'Bestseller', stock: 5,
    features: ['Premium-grade white ceramic with glossy finish','Full-color, fade-resistant photo/text printing','Dishwasher-safe & food-grade safe','Capacity: 330ml | Ideal for coffee, tea & more','Design preview sent before printing'],
    gallery: ['assets/images/Products/Product 1/WM1.jfif','assets/images/Products/Product 1/WM2.jfif'],
  },
  {
    id: 2, name: 'Signature White Mug – Name & Quote Edition', category: 'Mug',
    description: 'A timeless white mug tailored to your words. Whether it is a meaningful quote, a name, or a special date — our Name & Quote Edition transforms your mug into a personal statement piece. Elegant, refined, and deeply personal.',
    image: 'assets/images/Products/Product 2/WM.jfif', badge: 'Popular', stock: 4,
    features: ['High-quality white ceramic body','Custom name, quote or calligraphy','Vibrant UV-resistant print technology','Gift-ready premium packaging available','Microwave & dishwasher safe'],
    gallery: ['assets/images/Products/Product 2/WM1.jpg','assets/images/Products/Product 2/WM2.jpg','assets/images/Products/Product 2/WM3.jpg'],
  },
  {
    id: 3, name: 'Obsidian Black Mug – Luxury Photo Edition', category: 'Mug',
    description: 'Bold. Sophisticated. Unforgettable. Our Obsidian Black Mug elevates your cherished photo against a stunning matte-black canvas. A luxury gift that speaks volumes without saying a word.',
    image: 'assets/images/Products/Product 3/BG.jpg', badge: 'Premium', stock: 4,
    features: ['Premium matte-black ceramic construction','High-resolution photo printing with vivid contrast','Scratch-resistant coating for longevity','Capacity: 330ml | Ergonomic handle design','Arrives in elegant gift box (5-day prep required)'],
    gallery: ['assets/images/Products/Product 3/BG1.jfif','assets/images/Products/Product 3/BG2.jpg','assets/images/Products/Product 3/BG3.jpg'],
  },
 {
    id: 4,
    name: 'Magic Mug – Personalized Name & Art Edition',
    category: 'Mug',
    description: "Where artistry meets identity. The Magic Name & Art Mug reveals your custom name or artwork with a unique, color-changing effect, making every sip a surprising delight. Watch your design come alive as the mug warms, creating a captivating and personal experience.",
    image: 'assets/images/Products/Product 4/MM.jpg',
    badge: 'Exclusive',
    stock: 3,
    features: [
        'Premium heat-sensitive ceramic that changes color with hot beverages',
        'Custom name, art, logo, or calligraphy design',
        'Precision digital print for sharp, vibrant visuals',
        'Available in standard & oversized capacity',
        'Optional calligraphy on request'
    ],
    gallery: [
        'assets/images/Products/Product 4/MM1.jpg',
        'assets/images/Products/Product 4/MM2.jpg',
        'assets/images/Products/Product 4/MM3.jpg',
        'assets/images/Products/Product 4/MM4.jpg',
        'assets/images/Products/Product 4/MM5.jpg'
    ],
},


  // === Product 6: Black Floral Nikah Frame (Pehla image - If2.jfif) ===
{
    id: 6,
    name: 'Personalized Floral Nikah Frame – Romantic Edition',
    category: 'Frame',
    description: 'A beautifully designed personalized Islamic Nikah frame that captures your most special union in one elegant floral layout. Featuring custom couple illustration, highlighted wedding date with both Gregorian & Hijri calendars, Quranic verse, and a heartfelt dua, this piece turns your blessed Nikah into timeless art.',
    image: 'assets/images/Products/Product/If2.jpg',
    badge: '✨ Barakah',
    stock: 8,
    features: [
        'Custom couple names in elegant calligraphy',
        'Dual date format (Gregorian + Hijri)',
        'Quranic verse "And We Created You In Pairs"',
        'Romantic facing couple illustration with floral arch',
        'Heartfelt dua "in this world and in the Hereafter"'
    ],
    gallery: [
        'assets/images/Products/Product/If.jfif',
        'assets/images/Products/Product/If1.jfif'
        
    ]
},

// === Product 7: White Minimal Nikah Frame (Dusra image - Ifw.jfif) ===
{
    id: 7,
    name: 'Personalized Quranic Nikah Frame – Minimal Edition',
    category: 'Frame',
    description: 'An elegant minimalist personalized Islamic Nikah frame that beautifully showcases the sacred bond. Featuring back-view couple illustration, Quran 78:8 verse, custom names & date, plus a sincere dua for Allah’s blessings, this piece turns emotions into timeless Islamic art.',
    image: 'assets/images/Products/Product/Ifw.jfif',
    badge: '🌙 Blessed',
    stock: 7,
    features: [
        'Custom names with romantic heart accent',
        'Modern wedding date display',
        'Quran 78:8 verse "And we created you in pairs"',
        'Graceful back-view couple illustration',
        'Special dua for blessings & unity in goodness'
    ],
    gallery: [
        
        'assets/images/Products/Product/Ifw1.jfif',
        'assets/images/Products/Product/Ifw2.jfif',
    ]
},
 {
    id: 5,
    name: 'Birthday Memory Collage Frame – Custom Edition',
    category: 'Frame',
    description: 'A beautifully designed personalized collage frame that captures your most special memories in one elegant layout. Featuring custom photos, a highlighted birthday calendar date, and a heartfelt message, this piece turns emotions into timeless art.',
    image: 'assets/images/Products/Product 5/F.jfif',
    badge: '✨ Magic',
    stock: 6,
    features: [
        'Custom name & heartfelt message',
        'Multi-photo premium collage layout',
        'Highlighted special date calendar design',
        'High-resolution print finish',
        'Elegant decorative theme artwork'
    ],
    gallery: [
        'assets/images/Products/Product 5/F1.jpg',
        'assets/images/Products/Product 5/F2.jfif',
        'assets/images/Products/Product 5/F3.jfif'
    ],
},


// This is a single-line comment

// {
    // id: 6,
    // name: 'Magic Reveal Mug – Surprise Moment Edition',
    // category: 'Mug',
    // description: 'A premium heat-sensitive mug that reveals your custom collage, love note, or special message when hot liquid is poured inside. A magical surprise designed to turn simple moments into unforgettable memories.',
    // image: 'assets/images/Products/Product 6/F.jpg',
    // badge: 'Trending',
    // stock: 5,
    // features: [
    //     'Premium heat-sensitive black coating',
    //     'Full-color collage or photo reveal',
    //     'Works with any hot beverage (60°C+)',
    //     'Safe, food-grade ceramic material',
    //     'Includes optional gift note & care guide'
    // ],
    // gallery: [
    //     'assets/images/Products/Product 6/F1.jpg',
    //     'assets/images/Products/Product 6/f2.jpg',
    //     'assets/images/Products/Product 6/F3.webp',
    //     'assets/images/Products/Product 6/F4.webp'
    // ],
// }
 {
    id: 9, name: 'Classic Photo Frame – 8×12 Keepsake', category: 'Frame',
    description: 'Preserve your most precious moments in our handcrafted 8×12 Classic Photo Frame. Featuring a timeless design with a rich wooden border and a clear protective glass cover.',
    image: 'assets/images/Products/Product 9/WF.jfif', badge: 'Classic', stock: 5,
    sizes: ['4×6 inch', '5×7 inch','6X8 inch'],
    features: ['Premium MDF wood border with elegant finish','Crystal-clear protective glass cover','Landscape & portrait orientation support','Arrives with photo printed & mounted inside','Wall-hanging & desk-standing options'],
    gallery: ['assets/images/Products/Product 9/WF1.jfif','assets/images/Products/Product 9/WF2.jfif','assets/images/Products/Product 9/WF3.jfif','assets/images/Products/Product 9/WF4.jfif'],
  },
  {
    id: 10, name: 'Elegant Photo Frame – 6×8 Premium', category: 'Frame',
    description: 'Our 6×8 Elegant Frame is where sophistication meets sentimentality. Larger in scale, richer in detail — this frame is designed to be the centrepiece of any room.',
    image: 'assets/images/Products/Product 10/F.jfif', badge: 'Popular', stock: 4,
    sizes: ['6×8 inch', '8×10 inch'],
    features: ['Luxury-grade decorative frame border','High-res photo printing included','Anti-glare protective glass','Velvet back stand for table display','Custom message engraving available'],
    gallery: ['assets/images/Products/Product 10/F1.jfif','assets/images/Products/Product 10/F2.jfif'],
  },


  {
    id: 11, name: 'Heart Shape Mirror Frame – Love Edition', category: 'Mirror Frame',
    description: 'The most romantic gift in our collection — a heart-shaped mirror Frame that carries your love story in every reflection. Designed for couples, proposals, and anyone who wants to say "I love you" beautifully.',
    image: 'assets/images/Products/Product 7/HMF.jpg', badge: '❤️ Limited', stock: 3,
    features: ['Heart-shaped mirror-chrome premium finish','Custom couple photo or love message','Stunning visual centerpiece for home décor','Velvet gift packaging for premium unboxing','Hand-finished with quality assurance'],
    gallery: ['assets/images/Products/Product 7/HMF1.jpg','assets/images/Products/Product 7/HMF2.jpg','assets/images/Products/Product 7/HMF3.jpg'],
  },
  {
    id: 8, name: 'Round Mirror Frame – Reflective Elegance', category: 'Mirror Frame',
    description:'A masterpiece of modern gifting — the Round Mirror Frame features a stunning mirror-finish surface that reflects your world while displaying a beautifully personalized photo or design.',
    image: 'assets/images/Products/Product 8/MF.jpg', badge: '❤️ Limited', stock: 3,
    features: ['Polished mirror-chrome round surface','High-definition photo/design printing','Unique 3D depth visual effect','Premium gift box included (5-day prep)','Ideal for anniversaries, Eid & proposal gifts'],
    gallery: ['assets/images/Products/Product 8/MF1.jpg','assets/images/Products/Product 8/MF3.jpg','assets/images/Products/Product 8/MF4.jpg'],
  },
 
];

const STAR_SVG  = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
const ALERT_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
const MSG_SVG   = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;

(function initProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  PRODUCTS.forEach((product, index) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.id = `product-card-${index}`;
    card.style.transitionDelay = `${index * 100}ms`;
    // FIX #20: Added "✨ Fully Customizable" note + correct button text
    card.innerHTML = `
      <div class="product-card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <div class="product-badge-gold">${STAR_SVG}${product.badge}</div>
        <div class="product-badge-maroon">${ALERT_SVG}Only ${product.stock} left</div>
        <div class="product-overlay">
          <button class="quick-view-btn" data-product-id="${product.id}">Quick View</button>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-card-header">
          <h3 class="product-card-name">${product.name}</h3>
          <span class="product-card-category-tag">${product.category}</span>
        </div>
        <p class="product-card-desc">${product.description.substring(0, 100)}...</p>
        <p class="product-customizable-note">✨ Fully Customizable — Message Us for Price &amp; Design Options</p>
        <a href="${waLink(`Hi, I want to order a customized ${product.name} from YaadGar.`)}"
           target="_blank" rel="noopener noreferrer" class="btn-primary">
          ${MSG_SVG}<span>💬 Order on WhatsApp</span>
        </a>
      </div>
    `;
    grid.appendChild(card);
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.product-card').forEach(c => obs.observe(c));

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.quick-view-btn');
    if (btn) {
      const p = PRODUCTS.find(x => x.id === parseInt(btn.dataset.productId));
      if (p) openProductModal(p);
    }
  });
})();

// ──────────────────────────────────────────────
// 6. PRODUCT MODAL
// ──────────────────────────────────────────────
let currentModalProduct = null;

function openProductModal(product) {
  currentModalProduct = product;
  renderModalContent(product, 0);
  document.getElementById('product-modal').classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  document.getElementById('product-modal').classList.remove('is-open');
  document.body.style.overflow = '';
  currentModalProduct = null;
}

function renderModalContent(product, imgIndex) {
  const mc = document.getElementById('modal-content');
  const allImages = [product.image, ...product.gallery];

  const thumbsHtml = `<div class="modal-thumbnails">${allImages.map((img, i) => `
    <button class="modal-thumb ${i === imgIndex ? 'active' : ''}" data-idx="${i}" aria-label="Pick ${i+1}">
      <img src="${img}" alt="View ${i+1}" /><span class="pick-label">Pick ${i+1}</span>
    </button>`).join('')}</div>`;

  const sizeHtml = product.sizes
    ? `<div class="modal-sizes"><h4 class="modal-details-title">Available Sizes:</h4><div class="modal-size-options">${product.sizes.map((s,i) => `<span class="modal-size-tag ${i===0?'active':''}">${s}</span>`).join('')}</div></div>`
    : '';

  mc.innerHTML = `
    <h2 class="modal-title">${product.name}</h2>
    <div class="modal-category-badge">${product.category}</div>
    <div class="modal-body">
      <div class="modal-gallery-section">
        <div class="modal-gallery-main zoom-container">
          <img src="${allImages[imgIndex]}" alt="${product.name}" id="modal-main-img" class="zoom-image" />
          <div class="zoom-hint">🔍 Hover to zoom</div>
        </div>
        ${thumbsHtml}
      </div>
      <div class="modal-details-section">
        <div class="modal-badges">
          <span class="modal-badge-gold">${product.badge}</span>
          <span class="modal-badge-maroon">Only ${product.stock} left</span>
        </div>
        <p class="modal-desc">${product.description}</p>
        ${sizeHtml}
        <h4 class="modal-details-title">Product Features:</h4>
        <ul class="modal-detail-list">${(product.features||[]).map(f => `<li class="modal-detail-item"><span class="modal-detail-dot"></span>${f}</li>`).join('')}</ul>
        <div class="modal-delivery-note">
          <span class="delivery-note-icon">📦</span>
          <div><strong>Delivery & Packaging Note:</strong><br>Fast delivery orders will <em>not</em> include premium packaging. Premium packaging requires a minimum of <strong>5 days</strong> preparation time.</div>
        </div>
        <div class="modal-cta">
          <a href="${waLink(`Hi, I want to order a customized ${product.name} from YaadGar.`)}"
             target="_blank" rel="noopener noreferrer" class="btn-primary">
            ${MSG_SVG}<span>💬 Order Now on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>`;

  mc.querySelectorAll('.modal-thumb').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx);
      const mainImg = document.getElementById('modal-main-img');
      if (mainImg) mainImg.src = allImages[idx];
      mc.querySelectorAll('.modal-thumb').forEach((b, i) => b.classList.toggle('active', i === idx));
    });
  });

  mc.querySelectorAll('.modal-size-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      mc.querySelectorAll('.modal-size-tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
    });
  });

  // Zoom
  const container = mc.querySelector('.zoom-container');
  const mainImg   = document.getElementById('modal-main-img');
  if (container && mainImg) {
    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      mainImg.style.transformOrigin = `${((e.clientX-rect.left)/rect.width)*100}% ${((e.clientY-rect.top)/rect.height)*100}%`;
      mainImg.style.transform = 'scale(2.2)';
    });
    container.addEventListener('mouseleave', () => { mainImg.style.transform='scale(1)'; mainImg.style.transformOrigin='center'; });
  }
}

(function initModal() {
  const modal = document.getElementById('product-modal');
  if (!modal) return;
  const closeBtn   = document.getElementById('modal-close');
  const bgBackdrop = document.getElementById('modal-backdrop');
  if (closeBtn)   closeBtn.addEventListener('click', closeProductModal);
  if (bgBackdrop) bgBackdrop.addEventListener('click', closeProductModal);
  document.addEventListener('keydown', e => { if (e.key==='Escape' && modal.classList.contains('is-open')) closeProductModal(); });
})();

// ──────────────────────────────────────────────
// 7. HOW IT WORKS – FIX #13: observe 4 steps (i<4)
// ──────────────────────────────────────────────
(function initHowItWorks() {
  const stepObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); stepObs.unobserve(entry.target); } });
  }, { threshold: 0.3 });

  for (let i = 0; i < 4; i++) {  // FIX: was i<3
    const el = document.getElementById(`how-step-${i}`);
    if (el) {
      const iw = el.querySelector('.how-step-icon-wrapper');
      if (iw) iw.style.transitionDelay = `${i * 200 + 200}ms`;
      stepObs.observe(el);
    }
  }

  const line = document.getElementById('how-line');
  if (line) {
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const fill = document.getElementById('how-line-fill');
        if (fill) fill.classList.add('is-visible');
      }
    }, { threshold: 0.3 }).observe(line);
  }

  const step3  = document.getElementById('how-step-3');  // FIX: was step2 (last step)
  const banner = document.getElementById('how-payment-banner');
  if (step3 && banner) {
    new IntersectionObserver(([e]) => { if (e.isIntersecting) banner.classList.add('is-visible'); }, { threshold: 0.4 }).observe(step3);
  }
})();

// ──────────────────────────────────────────────
// 8. WHY CHOOSE US – FIX #8: observe 5 cards (i<5)
// ──────────────────────────────────────────────
(function initWhyChooseUs() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.2 });

  for (let i = 0; i < 5; i++) {  // FIX: was i<4
    const el = document.getElementById(`why-${i}`);
    if (el) obs.observe(el);
  }
})();

// ──────────────────────────────────────────────
// 9. FAQ
// ──────────────────────────────────────────────
const FAQS = [
  { id:1, question:'How long does delivery take?',           answer:'We offer fast 2-day delivery within Lahore. For other cities in Pakistan, delivery typically takes 3-5 business days. We always keep you updated on your order status via WhatsApp.' },
  { id:2, question:'Is advance payment required?',           answer:'Yes, we require a 50% advance payment after you approve the design preview. This helps us ensure serious orders and cover material costs. The remaining balance can be paid on delivery.' },
  { id:3, question:'Do you deliver outside Lahore?',         answer:'Yes, we deliver across Pakistan! Shipping charges may apply for cities outside Lahore. Contact us on WhatsApp for exact rates to your city.' },
  { id:4, question:'Can I see the design before printing?',  answer:"Absolutely! We always send a design preview for your approval before printing. We want to make sure you love it! You can request changes until you're completely satisfied." },
  { id:5, question:"What if I'm not satisfied with my order?", answer:"We offer a 100% satisfaction guarantee. If there's any issue with your order, we'll remake it or provide a full refund. Your happiness is our priority!" },
];

(function initFAQ() {
  const list = document.getElementById('faq-list');
  if (!list) return;
  let openId = 1;

  FAQS.forEach((faq, index) => {
    const item = document.createElement('div');
    item.className = 'faq-item';
    item.id = `faq-item-${index}`;
    const isOpen = faq.id === openId;
    item.innerHTML = `
      <div class="faq-box ${isOpen?'is-open':''}" id="faq-box-${faq.id}">
        <button class="faq-question" aria-expanded="${isOpen}" aria-controls="faq-ans-${faq.id}">
          <span class="faq-question-text">${faq.question}</span>
          <span class="faq-question-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span>
        </button>
        <div class="faq-answer" id="faq-ans-${faq.id}" role="region">
          <div class="faq-answer-inner"><div class="faq-divider"></div><p class="faq-answer-text">${faq.answer}</p></div>
        </div>
      </div>`;
    list.appendChild(item);

    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const box      = item.querySelector('.faq-box');
      const isNowOpen = box.classList.contains('is-open');
      list.querySelectorAll('.faq-box.is-open').forEach(b => {
        b.classList.remove('is-open');
        b.querySelector('.faq-question').setAttribute('aria-expanded','false');
      });
      if (!isNowOpen) { box.classList.add('is-open'); btn.setAttribute('aria-expanded','true'); openId = faq.id; }
    });
  });

  const itemObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); itemObs.unobserve(e.target); } });
  }, { threshold: 0.3 });
  document.querySelectorAll('.faq-item').forEach((el, i) => { el.style.transitionDelay = `${i * 100}ms`; itemObs.observe(el); });
})();

// ──────────────────────────────────────────────
// 10. CTA SECTION
// ──────────────────────────────────────────────
(function initCTA() {
  const section = document.getElementById('cta-section');
  if (!section) return;
  const container = document.getElementById('cta-particles');
  if (container) {
    for (let i = 0; i < 15; i++) {
      const p   = document.createElement('div');
      p.className = 'cta-particle';
      p.style.left              = Math.random()*100+'%';
      p.style.top               = Math.random()*100+'%';
      p.style.animationDelay    = (Math.random()*6).toFixed(2)+'s';
      p.style.animationDuration = (4+Math.random()*4).toFixed(2)+'s';
      const dot = document.createElement('div');
      dot.style.cssText = 'width:12px;height:12px;background:rgba(212,160,23,0.2);border-radius:50%';
      p.appendChild(dot);
      container.appendChild(p);
    }
  }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      ['cta-headline','cta-subtext','cta-buttons','cta-phone','cta-indicators'].forEach((id,i) => {
        setTimeout(() => { const el = document.getElementById(id); if (el) el.classList.add('is-visible'); }, i * 200);
      });
    }
  }, { threshold: 0.3 }).observe(section);
})();

// ──────────────────────────────────────────────
// 11. FOOTER ANIMATIONS
// ──────────────────────────────────────────────
(function initFooter() {
  const footer = document.querySelector('footer');
  if (!footer) return;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      for (let i = 0; i < 4; i++) {
        const col = document.getElementById(`footer-col-${i}`);
        if (col) setTimeout(() => col.classList.add('is-visible'), i * 100);
      }
      setTimeout(() => { const d = document.getElementById('footer-divider'); if (d) d.classList.add('is-visible'); }, 500);
      setTimeout(() => { const b = document.getElementById('footer-bottom');  if (b) b.classList.add('is-visible'); }, 600);
    }
  }, { threshold: 0.1 }).observe(footer);
})();

// ──────────────────────────────────────────────
// 12. SCROLL REVEAL
// ──────────────────────────────────────────────
(function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();

// ──────────────────────────────────────────────
// 13. SCROLL SPY
// ──────────────────────────────────────────────
(function initScrollSpy() {
  const sections = ['home','occasions','products','how-it-works','why-choose-us','reviews','faq'];
  const links    = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 120) current = id;
    });
    links.forEach(link => {
      link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--maroon)' : '';
    });
  }, { passive: true });
})();

// ──────────────────────────────────────────────
// 14. LANGUAGE SYSTEM — FIX #23 & #24
//     applyLanguage stub always defined (no crash)
//     lang-btn-en/ur guarded (null-safe)
// ──────────────────────────────────────────────
function applyLanguage(lang) {
  // English-only mode — stub prevents ReferenceError on return visits
  // (language modal is commented out in HTML; this function is a safety stub)
  return;
}

(function initLanguageSystem() {
  // FIX #24: Guard — only wire up buttons if modal exists in DOM
  const modal    = document.getElementById('lang-modal');
  const savedLang = localStorage.getItem('yg_lang');

  if (savedLang) {
    applyLanguage(savedLang);  // safe — stub above always defined
  } else if (modal) {
    // Modal is in DOM: show it and wire up buttons
    const btnEn = document.getElementById('lang-btn-en');
    const btnUr = document.getElementById('lang-btn-ur');
    setTimeout(() => modal.classList.add('is-open'), 600);
    if (btnEn) btnEn.addEventListener('click', () => {
      localStorage.setItem('yg_lang', 'en');
      modal.classList.remove('is-open');
      applyLanguage('en');
    });
    if (btnUr) btnUr.addEventListener('click', () => {
      localStorage.setItem('yg_lang', 'ur');
      modal.classList.remove('is-open');
      applyLanguage('ur');
    });
  } else {
    // No modal in DOM — default to English silently
    localStorage.setItem('yg_lang', 'en');
  }

  // Language toggle button in navbar (if present)
  const toggleBtn = document.getElementById('lang-toggle-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const cur  = localStorage.getItem('yg_lang') || 'en';
      const next = cur === 'en' ? 'ur' : 'en';
      localStorage.setItem('yg_lang', next);
      applyLanguage(next);
    });
  }
})();
