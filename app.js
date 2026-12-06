// Shared WAFA ("Step With Style") storefront data & logic (Home & Shop pages)
(function () {
  'use strict';

  // Conditional polyfill for Popover API in older browsers
  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js';
    s.async = true;
    document.head.appendChild(s);
  }

  const CATEGORIES = [
    {
      slug: 'running',
      name: 'Running Shoes',
      subtitle: 'Lightweight performance trainers',
      img: 'assets/categories/running.jpg',
      alt: 'Performance running shoes styled on an outdoor athletic track',
      featured: true
    },
    {
      slug: 'loafers',
      name: 'Loafers',
      subtitle: 'Handcrafted slip-on classics',
      img: 'assets/categories/loafers.jpg',
      alt: 'Suede and full-grain leather penny loafers arranged with natural linen',
      featured: true
    },
    {
      slug: 'sandals',
      name: 'Sandals',
      subtitle: 'Breathable everyday leather slides',
      img: 'assets/categories/sandals.jpg',
      alt: 'Collection of handcrafted leather sandals and slides on warm travertine stone'
    },
    {
      slug: 'wallets',
      name: 'Wallets',
      subtitle: 'Full-grain bifold & cardholders',
      img: 'assets/categories/wallets.jpg',
      alt: 'Curated flat-lay of forest green, espresso, and cognac leather wallets'
    },
    {
      slug: 'belts',
      name: 'Leather Belts',
      subtitle: 'Minimalist stitched leather straps',
      img: 'assets/categories/belts.jpg',
      alt: 'Coiled full-grain leather belts with brushed brass and matte buckles'
    }
  ];

  const PRODUCTS = [
    {
      id: 'apex-carbon-x1',
      name: 'Apex Carbon X1',
      category: 'running',
      categoryLabel: 'Running',
      priceBdt: 12490,
      priceUsd: 104,
      rating: 4.9,
      reviews: 142,
      badge: 'New Arrival',
      sizes: [39, 40, 41, 42, 43, 44, 45],
      colors: [
        { name: 'Forest Green', hex: '#026322' },
        { name: 'Espresso Black', hex: '#1B1816' },
        { name: 'Slate Sage', hex: '#4A5D50' }
      ],
      img: 'assets/categories/running.jpg',
      hoverImage: 'assets/categories/court.jpg',
      desc: 'Full-length propulsion plate paired with dual-density nitrogen foam for high-efficiency road tempo and race days.'
    },
    {
      id: 'aero-stride-sage',
      name: 'AeroStride Sage 02',
      category: 'running',
      categoryLabel: 'Running',
      priceBdt: 7850,
      priceUsd: 65,
      rating: 4.8,
      reviews: 98,
      badge: 'Best Seller',
      sizes: [39, 40, 41, 42, 43, 44],
      colors: [
        { name: 'Forest Green', hex: '#026322' },
        { name: 'Sage Mist', hex: '#869787' }
      ],
      img: 'assets/categories/running.jpg',
      hoverImage: 'assets/categories/court.jpg',
      desc: 'Breathable open-weave knit upper with cushioned heel geometry engineered for daily 5K–15K pavement mileage.'
    },
    {
      id: 'aero-stride-lite',
      name: 'AeroStride Lite Edition',
      category: 'running',
      categoryLabel: 'Running',
      priceBdt: 6990,
      priceUsd: 58,
      rating: 4.7,
      reviews: 61,
      badge: 'New Arrival',
      sizes: [40, 41, 42, 43, 44],
      colors: [
        { name: 'Espresso Black', hex: '#1B1816' },
        { name: 'Forest Green', hex: '#026322' }
      ],
      img: 'assets/categories/court.jpg',
      hoverImage: 'assets/categories/running.jpg',
      desc: 'Featherweight daily recovery trainer with forefoot flex grooves and moisture-wicking comfort sockliner.'
    },
    {
      id: 'banani-penny-loafer',
      name: 'Banani Penny Loafer',
      category: 'loafers',
      categoryLabel: 'Loafers',
      priceBdt: 8490,
      priceUsd: 71,
      rating: 4.9,
      reviews: 88,
      badge: 'Genuine Leather',
      sizes: [39, 40, 41, 42, 43, 44, 45],
      colors: [
        { name: 'Espresso Black', hex: '#1B1816' },
        { name: 'Tan Leather', hex: '#B87A4B' }
      ],
      img: 'assets/products/loafer-penny-product.jpg',
      hoverImage: 'assets/categories/loafers.jpg',
      desc: 'Goodyear-inspired hand-stitched full-grain leather penny loafer with supple calfskin lining and stacked heel.'
    },
    {
      id: 'espresso-suede-hybrid',
      name: 'Suede Loafer Hybrid',
      category: 'loafers',
      categoryLabel: 'Loafers',
      priceBdt: 7290,
      priceUsd: 61,
      rating: 4.8,
      reviews: 64,
      badge: 'Best Seller',
      sizes: [40, 41, 42, 43, 44],
      colors: [
        { name: 'Espresso Black', hex: '#2B211C' },
        { name: 'Tan Leather', hex: '#B87A4B' },
        { name: 'Forest Green', hex: '#026322' }
      ],
      img: 'assets/categories/loafers.jpg',
      hoverImage: 'assets/products/loafer-penny-product.jpg',
      desc: 'Hand-stitched suede moccasin upper mounted on a featherlight cushioned outsole for effortless smart-casual comfort.'
    },
    {
      id: 'wafa-courtyard-slide',
      name: 'Courtyard Two-Strap Slide',
      category: 'sandals',
      categoryLabel: 'Sandals',
      priceBdt: 4490,
      priceUsd: 37,
      rating: 4.8,
      reviews: 79,
      badge: 'Best Seller',
      sizes: [39, 40, 41, 42, 43, 44],
      colors: [
        { name: 'Forest Green', hex: '#026322' },
        { name: 'Tan Leather', hex: '#B87A4B' },
        { name: 'Espresso Black', hex: '#1B1816' }
      ],
      img: 'assets/products/sandal-product.jpg',
      hoverImage: 'assets/categories/sandals.jpg',
      desc: 'Vegetable-tanned two-strap upper paired with a contoured suede-lined cork footbed built for warm city days.'
    },
    {
      id: 'dhaka-fisherman-sandal',
      name: 'Dhaka Fisherman Sandal',
      category: 'sandals',
      categoryLabel: 'Sandals',
      priceBdt: 5290,
      priceUsd: 44,
      rating: 4.9,
      reviews: 53,
      badge: 'Genuine Leather',
      sizes: [40, 41, 42, 43, 44, 45],
      colors: [
        { name: 'Tan Leather', hex: '#B87A4B' },
        { name: 'Espresso Black', hex: '#1B1816' }
      ],
      img: 'assets/products/sandal-fisherman-product.jpg',
      hoverImage: 'assets/categories/sandals.jpg',
      desc: 'Woven full-grain leather cage upper with antique brass ankle buckle and rugged grippy lugged outsole.'
    },
    {
      id: 'wafa-forest-bifold',
      name: 'Forest Grain Bifold Wallet',
      category: 'wallets',
      categoryLabel: 'Wallets',
      priceBdt: 2890,
      priceUsd: 24,
      rating: 4.9,
      reviews: 112,
      badge: 'Best Seller',
      sizes: ['One Size'],
      colors: [
        { name: 'Forest Green', hex: '#026322' },
        { name: 'Espresso Black', hex: '#1B1816' },
        { name: 'Tan Leather', hex: '#B87A4B' }
      ],
      img: 'assets/products/wallet-product.jpg',
      hoverImage: 'assets/categories/wallets.jpg',
      desc: 'Slim full-grain leather bifold with 6 card slots, full-length currency sleeve, and hand-burnished edges.'
    },
    {
      id: 'slim-rfid-cardholder',
      name: 'Slim Two-Tone Cardholder',
      category: 'wallets',
      categoryLabel: 'Wallets',
      priceBdt: 1950,
      priceUsd: 16,
      rating: 4.8,
      reviews: 74,
      badge: 'Genuine Leather',
      sizes: ['One Size'],
      colors: [
        { name: 'Forest Green', hex: '#026322' },
        { name: 'Tan Leather', hex: '#B87A4B' }
      ],
      img: 'assets/products/cardholder-product.jpg',
      hoverImage: 'assets/categories/wallets.jpg',
      desc: 'Pocket-friendly 4-slot leather card sleeve crafted in contrasting forest green and saddle tan with waxed thread.'
    },
    {
      id: 'atelier-stitched-belt',
      name: 'Atelier Stitched Belt',
      category: 'belts',
      categoryLabel: 'Leather Belts',
      priceBdt: 2490,
      priceUsd: 21,
      rating: 4.8,
      reviews: 68,
      badge: 'Genuine Leather',
      sizes: [30, 32, 34, 36, 38],
      colors: [
        { name: 'Espresso Black', hex: '#1B1816' },
        { name: 'Tan Leather', hex: '#B87A4B' }
      ],
      img: 'assets/products/belt-product.jpg',
      hoverImage: 'assets/categories/belts.jpg',
      desc: '35mm full-grain bridle leather strap finished with tonal waxed linen stitching and a solid matte gunmetal buckle.'
    },
    {
      id: 'heritage-brass-belt',
      name: 'Heritage Brass Dress Belt',
      category: 'belts',
      categoryLabel: 'Leather Belts',
      priceBdt: 2790,
      priceUsd: 23,
      rating: 4.9,
      reviews: 45,
      badge: 'New Arrival',
      sizes: [30, 32, 34, 36, 38],
      colors: [
        { name: 'Tan Leather', hex: '#B87A4B' },
        { name: 'Espresso Black', hex: '#1B1816' },
        { name: 'Forest Green', hex: '#026322' }
      ],
      img: 'assets/categories/belts.jpg',
      hoverImage: 'assets/products/belt-product.jpg',
      desc: 'Vegetable-tanned dress belt paired with a solid brushed brass buckle designed to pair cleanly with loafers and chinos.'
    },
    {
      id: 'banani-court-low',
      name: 'Banani Court Low',
      category: 'court',
      categoryLabel: 'Court & Casual',
      priceBdt: 6490,
      priceUsd: 54,
      rating: 4.9,
      reviews: 215,
      badge: 'Best Seller',
      sizes: [39, 40, 41, 42, 43, 44],
      colors: [
        { name: 'Warm Ivory', hex: '#EFECE4' },
        { name: 'Forest Green', hex: '#026322' }
      ],
      img: 'assets/categories/court.jpg',
      hoverImage: 'assets/categories/running.jpg',
      desc: 'Full-grain cream leather panels accented with brushed suede heel tabs and a stitched cupsole for all-day versatility.'
    }
  ];

  const STORAGE_KEYS = {
    cart: 'wafa_cart_v1',
    wishlist: 'wafa_wishlist_v1',
    promo: 'wafa_promo_v1',
    currency: 'wafa_currency_v1',
    cardColors: 'wafa_card_colors_v1'
  };

  const VALID_CATEGORIES = new Set(['all', 'sandals', 'running', 'court', 'trail', 'loafers', 'wallets', 'belts']);
  const FOOTWEAR_SIZES = ['39', '40', '41', '42', '43', '44', '45'];
  const BELT_WAIST_SIZES = ['30', '32', '34', '36', '38'];
  const USD_RATE = 120; // Fallback 1 USD = 120 BDT display conversion

  const state = {
    category: 'all',
    size: 'all',
    sort: 'featured',
    search: '',
    wishlistOnly: false,
    currency: 'BDT', // 'BDT' or 'USD'
    wishlist: new Set(),
    selectedCardColor: {},
    cart: [], // { key, id, name, img, priceBdt, priceUsd, category, size, color, qty }
    promoApplied: false,
    modalProductId: null,
    modalColor: null,
    modalSize: null
  };

  const isShopPage = Boolean(document.getElementById('product-grid'));
  const isHomePage = Boolean(document.getElementById('category-grid'));

  function formatSizeLabel(product, sz) {
    if (product && product.category === 'belts') {
      return `${sz}"`;
    }
    return typeof sz === 'number' ? `EU ${sz}` : String(sz);
  }

  function escapeAttr(val) {
    return String(val).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  }

  // Safe localStorage helpers
  function storageGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota or privacy-mode errors
    }
  }

  function loadPersistedState() {
    const savedCurrency = storageGet(STORAGE_KEYS.currency, 'BDT');
    state.currency = savedCurrency === 'USD' ? 'USD' : 'BDT';

    const savedWishlist = storageGet(STORAGE_KEYS.wishlist, []);
    state.wishlist = new Set(
      Array.isArray(savedWishlist)
        ? savedWishlist.filter(id => PRODUCTS.some(p => p.id === id))
        : []
    );

    state.promoApplied = Boolean(storageGet(STORAGE_KEYS.promo, false));

    const savedColors = storageGet(STORAGE_KEYS.cardColors, {});
    state.selectedCardColor = savedColors && typeof savedColors === 'object' ? savedColors : {};

    const savedCart = storageGet(STORAGE_KEYS.cart, []);
    state.cart = Array.isArray(savedCart)
      ? savedCart
          .map(entry => {
            const p = PRODUCTS.find(x => x.id === entry.id);
            if (!p) return null;
            const qty = Math.max(1, Number(entry.qty) || 1);
            const size = typeof p.sizes[0] === 'number'
              ? (Number(entry.size) || p.sizes[0])
              : (entry.size || p.sizes[0]);
            const color = entry.color || p.colors[0].name;
            return {
              key: entry.key || `${p.id}__${size}__${color}`,
              id: p.id,
              name: p.name,
              img: p.img,
              category: p.category,
              priceBdt: p.priceBdt,
              priceUsd: p.priceUsd,
              size,
              color,
              qty
            };
          })
          .filter(Boolean)
      : [];
  }

  function persistCart() {
    const compact = state.cart.map(item => ({
      key: item.key,
      id: item.id,
      size: item.size,
      color: item.color,
      qty: item.qty
    }));
    storageSet(STORAGE_KEYS.cart, compact);
  }

  function persistWishlist() {
    storageSet(STORAGE_KEYS.wishlist, Array.from(state.wishlist));
  }

  function persistPromo() {
    storageSet(STORAGE_KEYS.promo, state.promoApplied);
  }

  function persistCurrency() {
    storageSet(STORAGE_KEYS.currency, state.currency);
  }

  function persistCardColors() {
    storageSet(STORAGE_KEYS.cardColors, state.selectedCardColor);
  }

  function formatPrice(bdt, usdOverride) {
    if (state.currency === 'USD') {
      const usd = typeof usdOverride === 'number' ? usdOverride : Math.round(bdt / USD_RATE);
      return '$' + usd.toLocaleString('en-US');
    }
    return '৳' + bdt.toLocaleString('en-US');
  }

  function syncCurrencyUI() {
    const btn = document.getElementById('currency-toggle');
    if (btn) {
      btn.textContent = state.currency === 'BDT' ? '৳ BDT' : '$ USD';
    }
    const heroPriceEl = document.querySelector('.hero-price');
    if (heroPriceEl && PRODUCTS[0]) {
      heroPriceEl.textContent = formatPrice(PRODUCTS[0].priceBdt, PRODUCTS[0].priceUsd);
    }
  }

  // Toast Notification (top-layer popover so it stays visible above open <dialog> modals)
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = msg;
    if (typeof toast.showPopover === 'function') {
      try {
        if (toast.matches(':popover-open')) toast.hidePopover();
      } catch {}
      try {
        toast.showPopover();
      } catch {
        toast.classList.add(':popover-open');
        toast.style.display = 'flex';
      }
    } else {
      toast.classList.add(':popover-open');
      toast.style.display = 'flex';
    }

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (typeof toast.hidePopover === 'function') {
        try {
          toast.hidePopover();
        } catch {
          toast.classList.remove(':popover-open');
          toast.style.display = '';
        }
      } else {
        toast.classList.remove(':popover-open');
        toast.style.display = '';
      }
    }, 2600);
  }

  // Responsive Navbar Popover Sync (popover only on < 1024px, inline flex on >= 1024px)
  function initResponsiveNav() {
    const siteMenu = document.getElementById('site-menu');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (!siteMenu) return;

    const mq = window.matchMedia('(min-width: 1024px)');
    function syncMenuMode() {
      if (mq.matches) {
        if (typeof siteMenu.hidePopover === 'function') {
          try {
            if (siteMenu.matches(':popover-open')) siteMenu.hidePopover();
          } catch {}
        }
        siteMenu.removeAttribute('popover');
        siteMenu.classList.remove('hidden');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      } else {
        siteMenu.setAttribute('popover', 'auto');
        siteMenu.classList.remove('hidden');
      }
    }

    syncMenuMode();
    mq.addEventListener('change', syncMenuMode);

    if (menuBtn) {
      siteMenu.addEventListener('toggle', (e) => {
        menuBtn.setAttribute('aria-expanded', e.newState === 'open' ? 'true' : 'false');
      });
    }
  }

  function syncActiveNavLink() {
    const links = document.querySelectorAll('.nav-link[data-nav-link]');
    const activeKey = isHomePage ? 'home' : state.category;
    links.forEach(link => {
      const isCurrent = link.dataset.navLink === activeKey;
      if (isCurrent) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function closeMobileNavIfOpen() {
    const siteMenu = document.getElementById('site-menu');
    if (siteMenu && typeof siteMenu.hidePopover === 'function') {
      try {
        if (siteMenu.matches(':popover-open')) siteMenu.hidePopover();
      } catch {}
    }
  }

  // Fallback light-dismiss for <dialog closedby="any"> in browsers lacking closedBy (e.g., Safari)
  function setupDialogFallbacks() {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }

  // Home Page: Hero & 2+3 Bento Category Showcase (strict category-only cards)
  function renderHomeCategories() {
    const grid = document.getElementById('category-grid');
    if (!grid) return;

    grid.innerHTML = CATEGORIES.map((cat, idx) => {
      const spanClasses = cat.featured
        ? 'lg:col-span-3'
        : idx === CATEGORIES.length - 1
          ? 'sm:col-span-2 lg:col-span-2'
          : 'lg:col-span-2';
      const aspectClass = cat.featured
        ? 'aspect-[4/3] lg:aspect-[16/10]'
        : idx === CATEGORIES.length - 1
          ? 'aspect-[4/3] sm:aspect-[16/9] lg:aspect-[4/3]'
          : 'aspect-[4/3]';
      return `
        <a href="shop.html?category=${cat.slug}" class="${spanClasses} group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#03A00A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F9F6]">
          <article class="relative ${aspectClass} rounded-2xl overflow-hidden bg-[#0B1A10] border border-[#0B1A10]/10 shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
            <img src="${cat.img}" alt="${cat.alt}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#0B1A10]/85 via-[#0B1A10]/25 to-transparent"></div>
            <div class="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col justify-end">
              <h3 class="font-display font-bold ${cat.featured ? 'text-2xl sm:text-[26px]' : 'text-xl sm:text-2xl'} text-white tracking-tight leading-snug">${cat.name}</h3>
              <p class="text-xs sm:text-sm text-[#F5F9F6]/85 mt-1 leading-relaxed">${cat.subtitle}</p>
              <span class="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#F5F9F6]/90 group-hover:text-[#9CF00C] transition-colors">
                <span>Explore</span>
                <i data-lucide="arrow-right" class="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true"></i>
              </span>
            </div>
          </article>
        </a>
      `;
    }).join('');
  }

  function hydrateHeroMedia() {
    const heroImg = document.getElementById('hero-img');
    if (heroImg && !heroImg.getAttribute('src') && PRODUCTS[0]) {
      heroImg.src = PRODUCTS[0].img;
    }
  }

  // Smart Dynamic Size Filter for shop.html
  function renderSizeFilter() {
    if (!isShopPage) return;
    const wrap = document.getElementById('size-filter-wrap');
    const labelEl = document.getElementById('size-filter-label');
    const btnsEl = document.getElementById('size-filter-buttons');
    if (!wrap || !labelEl || !btnsEl) return;

    if (state.category === 'wallets') {
      state.size = 'all';
      wrap.classList.add('hidden');
      btnsEl.innerHTML = '';
      return;
    }

    wrap.classList.remove('hidden');

    const isBelts = state.category === 'belts';
    const sizes = isBelts ? BELT_WAIST_SIZES : FOOTWEAR_SIZES;
    labelEl.textContent = isBelts ? 'Waist:' : 'EU Size:';

    if (state.size !== 'all' && !sizes.includes(state.size)) {
      state.size = 'all';
    }

    const options = ['all', ...sizes];
    btnsEl.innerHTML = options.map(sz => {
      const active = state.size === sz;
      const text = sz === 'all' ? 'All' : (isBelts ? `${sz}"` : sz);
      return `
        <button type="button" data-size="${sz}" aria-pressed="${active ? 'true' : 'false'}" class="size-filter-btn px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors tabular-nums ${active ? 'bg-[#026322] text-white' : 'bg-[#ECF3EE] border border-[#D6E5DB] text-[#0B1A10]/80 hover:bg-[#D6E5DB]/60'}">
          ${text}
        </button>
      `;
    }).join('');
  }

  function syncShopFilterControls() {
    if (!isShopPage) return;

    document.querySelectorAll('.cat-pill').forEach(btn => {
      const active = btn.dataset.cat === state.category;
      btn.className = `cat-pill px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${active ? 'bg-[#026322] text-white' : 'bg-[#ECF3EE] border border-[#D6E5DB] text-[#0B1A10]/85 hover:bg-[#D6E5DB]/60'}`;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    renderSizeFilter();

    const sortEl = document.getElementById('sort-select');
    if (sortEl) sortEl.value = state.sort;

    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('clear-search-btn');
    const searchWrap = document.getElementById('search-bar-wrap');
    if (searchInput) searchInput.value = state.search;
    if (clearBtn) clearBtn.classList.toggle('hidden', !state.search);
    if (searchWrap && state.search) searchWrap.classList.remove('hidden');

    syncActiveNavLink();
  }

  function syncShopUrl(push = false) {
    if (!isShopPage) return;
    const url = new URL(window.location.href);
    if (state.category && state.category !== 'all') url.searchParams.set('category', state.category);
    else url.searchParams.delete('category');

    if (state.search.trim()) url.searchParams.set('search', state.search.trim());
    else url.searchParams.delete('search');

    if (state.wishlistOnly) url.searchParams.set('wishlist', '1');
    else url.searchParams.delete('wishlist');

    if (push) history.pushState(null, '', url);
    else history.replaceState(null, '', url);
  }

  function applyQueryParamsOnShop() {
    if (!isShopPage) return;
    const params = new URLSearchParams(window.location.search);
    const cat = (params.get('category') || 'all').toLowerCase();
    state.category = VALID_CATEGORIES.has(cat) ? cat : 'all';

    const q = params.get('search') || '';
    state.search = q;

    const wish = params.get('wishlist');
    state.wishlistOnly = wish === '1' || wish === 'true';

    syncShopFilterControls();
  }

  function getFilteredProducts() {
    const list = PRODUCTS.filter(p => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (state.size !== 'all' && !p.sizes.includes(Number(state.size))) return false;
      if (state.wishlistOnly && !state.wishlist.has(p.id)) return false;
      if (state.search.trim()) {
        const q = state.search.trim().toLowerCase();
        const hay = (
          p.name +
          ' ' +
          p.categoryLabel +
          ' ' +
          p.desc +
          ' ' +
          p.colors.map(c => c.name).join(' ')
        ).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === 'price-asc') list.sort((a, b) => a.priceBdt - b.priceBdt);
    else if (state.sort === 'price-desc') list.sort((a, b) => b.priceBdt - a.priceBdt);
    else if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    const empty = document.getElementById('empty-state');
    const countEl = document.getElementById('results-count');
    const banner = document.getElementById('active-filter-banner');
    const bannerText = document.getElementById('active-filter-text');

    const items = getFilteredProducts();
    if (countEl) {
      countEl.textContent = `Showing ${items.length} ${items.length === 1 ? 'item' : 'items'}`;
    }

    if (banner && bannerText) {
      if (state.wishlistOnly || state.search.trim()) {
        banner.classList.remove('hidden');
        const parts = [];
        if (state.wishlistOnly) parts.push('Saved Wishlist');
        if (state.search.trim()) parts.push(`Search: "${state.search.trim()}"`);
        bannerText.textContent = `Active view: ${parts.join(' · ')}`;
      } else {
        banner.classList.add('hidden');
      }
    }

    if (items.length === 0) {
      grid.innerHTML = '';
      if (empty) empty.classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
      return;
    }
    if (empty) empty.classList.add('hidden');

    grid.innerHTML = items.map(p => {
      const wished = state.wishlist.has(p.id);
      const activeColor = state.selectedCardColor[p.id] || p.colors[0].name;
      const isLimeBadge = p.badge === 'New Arrival' || p.badge === 'Best Seller';
      return `
        <article class="group bg-white rounded-2xl border border-[#D6E5DB] overflow-hidden flex flex-col justify-between transition-all hover:shadow-lg hover:border-[#026322]/40 hover:-translate-y-0.5">
          <div>
            <div class="relative aspect-[4/3] bg-[#ECF3EE] overflow-hidden cursor-pointer" data-quickview="${p.id}">
              <img src="${p.img}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${p.hoverImage ? 'group-hover:opacity-0' : ''}" />
              ${p.hoverImage ? `<img src="${p.hoverImage}" alt="" aria-hidden="true" loading="lazy" class="absolute inset-0 w-full h-full object-cover opacity-0 scale-100 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 pointer-events-none" />` : ''}
              ${p.badge ? `<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide shadow-sm ${isLimeBadge ? 'bg-[#9CF00C] text-[#0B1A10]' : 'bg-[#026322] text-white'}">${p.badge}</span>` : ''}
              <button type="button" data-wish="${p.id}" aria-label="Save ${p.name}" aria-pressed="${wished ? 'true' : 'false'}" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm border border-[#D6E5DB] flex items-center justify-center hover:scale-110 transition-transform ${wished ? 'text-[#026322]' : 'text-[#4A5D50]'}">
                <i data-lucide="heart" class="w-4 h-4 ${wished ? 'fill-current' : ''}"></i>
              </button>
            </div>
            <div class="p-4 space-y-2.5">
              <div class="flex items-center justify-between text-[11px] text-[#4A5D50]">
                <span class="px-2 py-0.5 rounded-md bg-[#ECF3EE] border border-[#D6E5DB] uppercase tracking-wider font-semibold text-[#026322]">${p.categoryLabel}</span>
                <span class="inline-flex items-center gap-1 font-medium text-[#0B1A10]">
                  <i data-lucide="star" class="w-3 h-3 fill-[#03A00A] text-[#03A00A]"></i>
                  ${p.rating} (${p.reviews})
                </span>
              </div>
              <h3 class="font-display font-bold text-base leading-snug text-[#0B1A10]">
                <button type="button" data-quickview="${p.id}" class="text-left hover:text-[#026322] transition-colors">${p.name}</button>
              </h3>
              <div class="flex items-center justify-between pt-0.5">
                <div class="flex items-center gap-1.5">
                  ${p.colors.map(c => `
                    <button type="button" data-card-color="${p.id}|${c.name}" title="${c.name}" aria-label="Select ${c.name} colorway for ${p.name}" class="w-4 h-4 rounded-full border transition-transform hover:scale-110 ${activeColor === c.name ? 'ring-2 ring-[#026322] ring-offset-1 ring-offset-white' : 'border-[#D6E5DB]'}" style="background:${c.hex}"></button>
                  `).join('')}
                </div>
                <span class="text-[11px] text-[#4A5D50] truncate max-w-[120px]">${activeColor}</span>
              </div>
            </div>
          </div>

          <div class="px-4 pb-4 pt-2.5 flex items-center justify-between gap-2 border-t border-[#D6E5DB]">
            <span class="font-display font-bold text-base tabular-nums text-[#0B1A10]">${formatPrice(p.priceBdt, p.priceUsd)}</span>
            <button type="button" data-quickadd="${p.id}" class="px-3.5 py-2 rounded-xl bg-[#026322] text-white text-xs font-semibold hover:bg-[#03A00A] transition-colors">
              Quick Add
            </button>
          </div>
        </article>
      `;
    }).join('');

    if (window.lucide) lucide.createIcons();
  }

  // Badges, Cart, Modals & Drawer
  function updateBadges() {
    const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const cartBadge = document.getElementById('cart-badge');
    if (cartBadge) cartBadge.textContent = cartCount;

    const wishBadge = document.getElementById('wishlist-badge');
    if (wishBadge) {
      wishBadge.textContent = state.wishlist.size;
      if (state.wishlist.size > 0) wishBadge.classList.remove('hidden');
      else wishBadge.classList.add('hidden');
    }
  }

  function addToCart(productId, size, color) {
    const p = PRODUCTS.find(x => x.id === productId);
    if (!p) return;
    const chosenSize = size || p.sizes[Math.floor(p.sizes.length / 2)];
    const chosenColor = color || state.selectedCardColor[p.id] || p.colors[0].name;
    const key = `${p.id}__${chosenSize}__${chosenColor}`;
    const existing = state.cart.find(item => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        id: p.id,
        name: p.name,
        img: p.img,
        category: p.category,
        priceBdt: p.priceBdt,
        priceUsd: p.priceUsd,
        size: chosenSize,
        color: chosenColor,
        qty: 1
      });
    }
    persistCart();
    updateBadges();
    renderCart();
    showToast(`Added ${p.name} (${formatSizeLabel(p, chosenSize)}) to bag`);
  }

  function renderCart() {
    const listEl = document.getElementById('cart-items-list');
    const emptyEl = document.getElementById('cart-empty');
    const footerEl = document.getElementById('cart-footer');
    if (!listEl || !emptyEl || !footerEl) return;

    if (state.cart.length === 0) {
      listEl.classList.add('hidden');
      footerEl.classList.add('hidden');
      emptyEl.classList.remove('hidden');
      const chkTotal = document.getElementById('checkout-total');
      if (chkTotal) chkTotal.textContent = formatPrice(0, 0);
      if (window.lucide) lucide.createIcons();
      return;
    }

    listEl.classList.remove('hidden');
    footerEl.classList.remove('hidden');
    emptyEl.classList.add('hidden');

    listEl.innerHTML = state.cart.map(item => {
      const unitUsd = typeof item.priceUsd === 'number' ? item.priceUsd : Math.round(item.priceBdt / USD_RATE);
      return `
        <div class="flex gap-3.5 p-3 rounded-2xl bg-[#ECF3EE] border border-[#D6E5DB]">
          <img src="${item.img}" alt="${item.name}" class="w-20 h-20 rounded-xl object-cover bg-white shrink-0" />
          <div class="flex-1 min-w-0 flex flex-col justify-between">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <h4 class="font-display font-bold text-sm truncate text-[#0B1A10]">${item.name}</h4>
                <p class="text-[11px] text-[#4A5D50]">${item.color} · ${formatSizeLabel(item, item.size)}</p>
              </div>
              <button type="button" data-remove-key="${item.key}" class="text-[#4A5D50] hover:text-[#026322] p-1" aria-label="Remove ${item.name}">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
            <div class="flex items-center justify-between pt-2">
              <div class="inline-flex items-center rounded-lg border border-[#D6E5DB] bg-white text-[#0B1A10]">
                <button type="button" data-qty-dec="${item.key}" aria-label="Decrease quantity" class="px-2.5 py-1 text-xs font-bold hover:text-[#026322]">-</button>
                <span class="px-2 text-xs font-semibold tabular-nums">${item.qty}</span>
                <button type="button" data-qty-inc="${item.key}" aria-label="Increase quantity" class="px-2.5 py-1 text-xs font-bold hover:text-[#026322]">+</button>
              </div>
              <span class="font-display font-bold text-sm tabular-nums text-[#0B1A10]">${formatPrice(item.priceBdt * item.qty, unitUsd * item.qty)}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const subtotalBdt = state.cart.reduce((s, i) => s + i.priceBdt * i.qty, 0);
    const subtotalUsd = state.cart.reduce((s, i) => s + (typeof i.priceUsd === 'number' ? i.priceUsd : Math.round(i.priceBdt / USD_RATE)) * i.qty, 0);
    const discountBdt = state.promoApplied ? Math.round(subtotalBdt * 0.1) : 0;
    const discountUsd = state.promoApplied ? Math.round(subtotalUsd * 0.1) : 0;
    const afterDiscountBdt = subtotalBdt - discountBdt;
    const afterDiscountUsd = subtotalUsd - discountUsd;
    const shippingBdt = afterDiscountBdt >= 5000 ? 0 : 120;
    const shippingUsd = shippingBdt === 0 ? 0 : 1;
    const totalBdt = afterDiscountBdt + shippingBdt;
    const totalUsd = afterDiscountUsd + shippingUsd;

    document.getElementById('cart-subtotal').textContent = formatPrice(subtotalBdt, subtotalUsd);
    const discRow = document.getElementById('cart-discount-row');
    if (state.promoApplied) {
      discRow.classList.remove('hidden');
      document.getElementById('cart-discount').textContent = '-' + formatPrice(discountBdt, discountUsd);
    } else {
      discRow.classList.add('hidden');
    }

    const promoInput = document.getElementById('promo-input');
    const promoFeedback = document.getElementById('promo-feedback');
    if (promoInput && promoFeedback) {
      if (state.promoApplied) {
        if (!promoInput.value.trim()) promoInput.value = 'WAFA10';
        promoFeedback.textContent = '10% discount applied!';
        promoFeedback.className = 'text-xs font-medium text-[#026322]';
      } else if (promoFeedback.textContent === '10% discount applied!') {
        promoFeedback.classList.add('hidden');
        promoInput.value = '';
      }
    }

    document.getElementById('cart-shipping').textContent = shippingBdt === 0 ? 'Free' : formatPrice(shippingBdt, shippingUsd);
    document.getElementById('cart-total').textContent = formatPrice(totalBdt, totalUsd);
    document.getElementById('checkout-total').textContent = formatPrice(totalBdt, totalUsd);

    if (window.lucide) lucide.createIcons();
  }

  function openProductModal(productId) {
    const p = PRODUCTS.find(x => x.id === productId);
    const dialog = document.getElementById('product-modal');
    if (!p || !dialog) return;

    state.modalProductId = p.id;
    state.modalColor = state.selectedCardColor[p.id] || p.colors[0].name;
    state.modalSize = p.sizes.includes(42) ? 42 : (p.sizes.includes(34) ? 34 : p.sizes[0]);

    document.getElementById('modal-img').src = p.img;
    document.getElementById('modal-img').alt = p.name;
    const badgeEl = document.getElementById('modal-badge');
    if (p.badge) {
      badgeEl.textContent = p.badge;
      badgeEl.classList.remove('hidden');
      const isLime = p.badge === 'New Arrival' || p.badge === 'Best Seller';
      badgeEl.className = `absolute top-4 left-4 px-2.5 py-1 rounded-full text-[11px] font-bold ${isLime ? 'bg-[#9CF00C] text-[#0B1A10]' : 'bg-[#026322] text-white'}`;
    } else {
      badgeEl.classList.add('hidden');
    }
    document.getElementById('modal-category').textContent = p.categoryLabel;
    document.getElementById('modal-rating').innerHTML = `<i data-lucide="star" class="w-3.5 h-3.5 fill-[#03A00A] text-[#03A00A]"></i> ${p.rating} (${p.reviews} reviews)`;
    document.getElementById('modal-title').textContent = p.name;
    document.getElementById('modal-price').textContent = formatPrice(p.priceBdt, p.priceUsd);
    document.getElementById('modal-desc').textContent = p.desc;

    renderModalSelections(p);
    if (!dialog.open) dialog.showModal();
    if (window.lucide) lucide.createIcons();
  }

  function renderModalSelections(p) {
    if (!p) return;
    document.getElementById('modal-color-name').textContent = state.modalColor;
    document.getElementById('modal-colors').innerHTML = p.colors.map(c => `
      <button type="button" data-modal-color="${c.name}" aria-label="Select ${c.name}" class="w-7 h-7 rounded-full border ${state.modalColor === c.name ? 'ring-2 ring-[#026322] ring-offset-2 ring-offset-white' : 'border-[#D6E5DB]'}" style="background:${c.hex}" title="${c.name}"></button>
    `).join('');

    document.getElementById('modal-sizes').innerHTML = p.sizes.map(sz => `
      <button type="button" data-modal-size="${escapeAttr(sz)}" class="py-2 rounded-xl text-xs font-semibold border transition-colors tabular-nums ${state.modalSize === sz ? 'bg-[#026322] text-white border-[#026322]' : 'bg-[#ECF3EE] text-[#0B1A10] border-[#D6E5DB] hover:border-[#026322]'}">
        ${formatSizeLabel(p, sz)}
      </button>
    `).join('');

    const wishBtn = document.getElementById('modal-wish-btn');
    const wished = state.wishlist.has(p.id);
    wishBtn.className = `p-3.5 rounded-xl border transition-colors ${wished ? 'border-[#026322] text-[#026322] bg-[#ECF3EE]' : 'border-[#D6E5DB] hover:border-[#026322] text-[#0B1A10]'}`;
    wishBtn.setAttribute('aria-pressed', wished ? 'true' : 'false');
  }

  function openSizeModal() {
    const dialog = document.getElementById('size-modal');
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    if (window.lucide) lucide.createIcons();
  }

  function openCartDrawer(mode = 'cart') {
    const overlay = document.getElementById('cart-overlay');
    const cartView = document.getElementById('cart-view');
    const chkView = document.getElementById('checkout-view');
    const okView = document.getElementById('order-success-view');
    const title = document.getElementById('drawer-title');
    if (!overlay || !cartView || !chkView || !okView || !title) return;

    cartView.classList.add('hidden');
    chkView.classList.add('hidden');
    okView.classList.add('hidden');

    if (mode === 'cart') {
      title.textContent = 'Your Bag';
      cartView.classList.remove('hidden');
      renderCart();
    } else if (mode === 'checkout') {
      title.textContent = 'Checkout';
      chkView.classList.remove('hidden');
    } else if (mode === 'success') {
      title.textContent = 'Receipt';
      okView.classList.remove('hidden');
    }

    if (!overlay.open) overlay.showModal();
    if (window.lucide) lucide.createIcons();
  }

  function resetAllFilters() {
    state.category = 'all';
    state.size = 'all';
    state.search = '';
    state.wishlistOnly = false;
    syncShopFilterControls();
    syncShopUrl(false);
    renderCatalog();
  }

  // Event Delegation
  document.addEventListener('click', (e) => {
    const target = e.target;

    // Shop Page Category Pills
    const catBtn = target.closest('[data-cat]');
    if (catBtn && isShopPage) {
      const cat = catBtn.dataset.cat;
      state.category = VALID_CATEGORIES.has(cat) ? cat : 'all';
      state.wishlistOnly = false;
      syncShopFilterControls();
      syncShopUrl(false);
      renderCatalog();
      return;
    }

    // Navbar / Footer Category Links when already on Shop Page
    const shopLink = target.closest('a[data-nav-link], a.footer-cat-link');
    if (shopLink && isShopPage && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      const href = shopLink.getAttribute('href') || '';
      if (href.startsWith('shop.html')) {
        e.preventDefault();
        const url = new URL(href, window.location.href);
        const cat = (url.searchParams.get('category') || 'all').toLowerCase();
        state.category = VALID_CATEGORIES.has(cat) ? cat : 'all';
        state.wishlistOnly = false;
        syncShopFilterControls();
        syncShopUrl(true);
        renderCatalog();
        closeMobileNavIfOpen();
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    // Size filter
    const sizeBtn = target.closest('[data-size]');
    if (sizeBtn && isShopPage) {
      state.size = sizeBtn.dataset.size;
      renderSizeFilter();
      renderCatalog();
      return;
    }

    // Card color swatch
    const colorBtn = target.closest('[data-card-color]');
    if (colorBtn) {
      const [id, colorName] = colorBtn.dataset.cardColor.split('|');
      state.selectedCardColor[id] = colorName;
      persistCardColors();
      renderCatalog();
      return;
    }

    // Wishlist toggle on card
    const wishBtn = target.closest('[data-wish]');
    if (wishBtn) {
      const id = wishBtn.dataset.wish;
      if (state.wishlist.has(id)) {
        state.wishlist.delete(id);
        showToast('Removed from saved items');
      } else {
        state.wishlist.add(id);
        showToast('Saved to wishlist');
      }
      persistWishlist();
      updateBadges();
      renderCatalog();
      return;
    }

    // Quick Add
    const quickAddBtn = target.closest('[data-quickadd]');
    if (quickAddBtn) {
      addToCart(quickAddBtn.dataset.quickadd);
      return;
    }

    // Quick View
    const qvBtn = target.closest('[data-quickview]');
    if (qvBtn) {
      openProductModal(qvBtn.dataset.quickview);
      return;
    }

    // Modal color/size
    const mColor = target.closest('[data-modal-color]');
    if (mColor && state.modalProductId) {
      state.modalColor = mColor.dataset.modalColor;
      renderModalSelections(PRODUCTS.find(x => x.id === state.modalProductId));
      return;
    }
    const mSize = target.closest('[data-modal-size]');
    if (mSize && state.modalProductId) {
      const p = PRODUCTS.find(x => x.id === state.modalProductId);
      const raw = mSize.dataset.modalSize;
      state.modalSize = p && typeof p.sizes[0] === 'number' ? Number(raw) : raw;
      renderModalSelections(p);
      return;
    }

    // Cart item controls
    const incBtn = target.closest('[data-qty-inc]');
    if (incBtn) {
      const item = state.cart.find(i => i.key === incBtn.dataset.qtyInc);
      if (item) {
        item.qty += 1;
        persistCart();
        updateBadges();
        renderCart();
      }
      return;
    }
    const decBtn = target.closest('[data-qty-dec]');
    if (decBtn) {
      const idx = state.cart.findIndex(i => i.key === decBtn.dataset.qtyDec);
      if (idx !== -1) {
        if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
        else state.cart.splice(idx, 1);
        persistCart();
        updateBadges();
        renderCart();
      }
      return;
    }
    const remBtn = target.closest('[data-remove-key]');
    if (remBtn) {
      state.cart = state.cart.filter(i => i.key !== remBtn.dataset.removeKey);
      persistCart();
      updateBadges();
      renderCart();
    }
  });

  // Header & Filter Controls
  const currencyBtn = document.getElementById('currency-toggle');
  if (currencyBtn) {
    currencyBtn.addEventListener('click', () => {
      state.currency = state.currency === 'BDT' ? 'USD' : 'BDT';
      persistCurrency();
      syncCurrencyUI();
      renderCatalog();
      renderCart();
      const modal = document.getElementById('product-modal');
      if (state.modalProductId && modal && modal.open) {
        const p = PRODUCTS.find(x => x.id === state.modalProductId);
        if (p) document.getElementById('modal-price').textContent = formatPrice(p.priceBdt, p.priceUsd);
      }
    });
  }

  const searchToggleBtn = document.getElementById('search-toggle-btn');
  if (searchToggleBtn) {
    searchToggleBtn.addEventListener('click', () => {
      const wrap = document.getElementById('search-bar-wrap');
      if (!wrap) return;
      wrap.classList.toggle('hidden');
      const isOpen = !wrap.classList.contains('hidden');
      searchToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (isOpen) {
        document.getElementById('search-input')?.focus();
      }
    });
  }

  const searchInput = document.getElementById('search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      if (clearSearchBtn) clearSearchBtn.classList.toggle('hidden', !state.search);
      if (isShopPage) {
        syncShopUrl(false);
        renderCatalog();
      }
    });
  }

  const searchForm = document.getElementById('search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (searchInput?.value || '').trim();
      if (isShopPage) {
        state.search = q;
        syncShopUrl(false);
        renderCatalog();
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = q ? `shop.html?search=${encodeURIComponent(q)}` : 'shop.html';
      }
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      state.search = '';
      if (searchInput) searchInput.value = '';
      clearSearchBtn.classList.add('hidden');
      if (isShopPage) {
        syncShopUrl(false);
        renderCatalog();
      }
    });
  }

  const wishlistFilterBtn = document.getElementById('wishlist-filter-btn');
  if (wishlistFilterBtn) {
    wishlistFilterBtn.addEventListener('click', () => {
      if (isShopPage) {
        state.wishlistOnly = !state.wishlistOnly;
        syncShopUrl(false);
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        renderCatalog();
      } else {
        window.location.href = 'shop.html?wishlist=1';
      }
    });
  }

  document.getElementById('reset-all-filters-btn')?.addEventListener('click', resetAllFilters);
  document.getElementById('empty-reset-btn')?.addEventListener('click', resetAllFilters);

  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  document.getElementById('hero-quickview-btn')?.addEventListener('click', () => {
    openProductModal('apex-carbon-x1');
  });

  // Product Modal Actions
  document.getElementById('close-modal-btn')?.addEventListener('click', () => {
    document.getElementById('product-modal')?.close();
  });

  document.getElementById('modal-add-btn')?.addEventListener('click', () => {
    if (state.modalProductId) {
      addToCart(state.modalProductId, state.modalSize, state.modalColor);
      document.getElementById('product-modal')?.close();
      openCartDrawer('cart');
    }
  });

  document.getElementById('modal-wish-btn')?.addEventListener('click', () => {
    if (!state.modalProductId) return;
    if (state.wishlist.has(state.modalProductId)) {
      state.wishlist.delete(state.modalProductId);
      showToast('Removed from saved items');
    } else {
      state.wishlist.add(state.modalProductId);
      showToast('Saved to wishlist');
    }
    persistWishlist();
    updateBadges();
    renderCatalog();
    renderModalSelections(PRODUCTS.find(x => x.id === state.modalProductId));
  });

  // Size Calculator Modal
  document.getElementById('open-size-guide-btn')?.addEventListener('click', openSizeModal);
  document.getElementById('modal-size-guide-link')?.addEventListener('click', () => {
    document.getElementById('product-modal')?.close();
    openSizeModal();
  });
  document.getElementById('close-size-modal-btn')?.addEventListener('click', () => {
    document.getElementById('size-modal')?.close();
  });

  document.getElementById('foot-cm-slider')?.addEventListener('input', (e) => {
    const cm = parseFloat(e.target.value);
    document.getElementById('cm-readout').textContent = cm.toFixed(1) + ' cm';
    let eu = 42;
    if (cm < 25.2) eu = 39;
    else if (cm < 25.9) eu = 40;
    else if (cm < 26.6) eu = 41;
    else if (cm < 27.3) eu = 42;
    else if (cm < 28.0) eu = 43;
    else if (cm < 28.7) eu = 44;
    else eu = 45;
    document.getElementById('recommended-eu').textContent = `EU ${eu}`;
  });

  // Cart Drawer Actions
  document.getElementById('open-cart-btn')?.addEventListener('click', () => openCartDrawer('cart'));
  document.getElementById('close-cart-btn')?.addEventListener('click', () => {
    document.getElementById('cart-overlay')?.close();
  });

  document.getElementById('cart-browse-btn')?.addEventListener('click', () => {
    document.getElementById('cart-overlay')?.close();
    if (isShopPage) {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = 'shop.html';
    }
  });

  document.getElementById('promo-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('promo-input').value.trim().toUpperCase();
    const fb = document.getElementById('promo-feedback');
    fb.classList.remove('hidden');
    if (code === 'WAFA10') {
      state.promoApplied = true;
      persistPromo();
      fb.textContent = '10% discount applied!';
      fb.className = 'text-xs font-medium text-[#026322]';
      renderCart();
    } else {
      fb.textContent = 'Invalid code. Try WAFA10.';
      fb.className = 'text-xs font-medium text-[#4A5D50]';
    }
  });

  document.getElementById('go-checkout-btn')?.addEventListener('click', () => openCartDrawer('checkout'));
  document.getElementById('back-to-bag-btn')?.addEventListener('click', () => openCartDrawer('cart'));

  document.getElementById('checkout-view')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('chk-name').value.trim();
    const pay = document.querySelector('input[name="payMethod"]:checked').value;
    const orderId = 'WFA-' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('order-id-pill').textContent = orderId;
    document.getElementById('order-summary-text').textContent = `Thanks, ${name}! Your ${state.cart.reduce((s, i) => s + i.qty, 0)} item(s) will be dispatched via ${pay}.`;
    state.cart = [];
    state.promoApplied = false;
    persistCart();
    persistPromo();
    updateBadges();
    openCartDrawer('success');
  });

  document.getElementById('continue-shopping-btn')?.addEventListener('click', () => {
    document.getElementById('cart-overlay')?.close();
  });

  // Footer Actions
  document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailEl = document.getElementById('newsletter-email');
    const msg = document.getElementById('newsletter-msg');
    const email = emailEl.value.trim();
    msg.textContent = `Subscribed ${email} for Season 05 drop alerts.`;
    msg.classList.remove('hidden');
    emailEl.value = '';
  });

  document.querySelectorAll('.footer-social-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(`${btn.dataset.social}: ${btn.dataset.handle}`);
    });
  });

  document.getElementById('footer-fitlab-btn')?.addEventListener('click', openSizeModal);

  document.getElementById('footer-promo-btn')?.addEventListener('click', () => {
    const code = 'WAFA10';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
    }
    showToast('Copied promo code WAFA10 (10% off)');
  });

  document.getElementById('footer-swap-btn')?.addEventListener('click', () => {
    showToast('Free 7-day size exchange available across Dhaka');
  });

  document.getElementById('back-to-top-btn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Sync across tabs & bfcache navigation
  window.addEventListener('storage', () => {
    loadPersistedState();
    syncCurrencyUI();
    updateBadges();
    renderCatalog();
    renderCart();
  });

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      loadPersistedState();
      syncCurrencyUI();
      updateBadges();
      if (isShopPage) {
        applyQueryParamsOnShop();
        renderCatalog();
      }
      renderCart();
    }
  });

  window.addEventListener('popstate', () => {
    if (isShopPage) {
      applyQueryParamsOnShop();
      renderCatalog();
    }
  });

  // Initialize
  loadPersistedState();
  initResponsiveNav();
  setupDialogFallbacks();
  syncCurrencyUI();
  syncActiveNavLink();
  if (isHomePage) {
    hydrateHeroMedia();
    renderHomeCategories();
  }
  if (isShopPage) {
    applyQueryParamsOnShop();
    renderCatalog();
  }
  updateBadges();
  if (window.lucide) lucide.createIcons();
})();
