/**
 * Koperasi Merah Putih Kelurahan Kepandean - Interactive JavaScript Engine
 * Author: Senior Full Stack Developer & UI/UX Architect
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all core features
  initDarkMode();
  initStickyNavbar();
  initScrollAnimations();
  initStatCounters();
  initCountdownTimer();
  initProductsCatalog();
  initArticlesCatalog();
  initStructureTabs();
  initGalleryLightbox();
  initTestimonialsSlider();
  initFaqAccordion();
  initContactForm();
  initBackToTop();
});

/* ==========================================================================
   1. DARK MODE MANAGER
   ========================================================================== */
function initDarkMode() {
  const toggleBtn = document.getElementById('dark-mode-toggle');
  const toggleIcon = document.getElementById('dark-mode-icon');
  const toggleText = document.getElementById('dark-mode-text');

  if (!toggleBtn) return;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('koperasi-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
    updateThemeUI(true);
  } else {
    document.documentElement.classList.remove('dark');
    updateThemeUI(false);
  }

  toggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('koperasi-theme', isDark ? 'dark' : 'light');
    updateThemeUI(isDark);
  });

  function updateThemeUI(isDark) {
    if (toggleIcon) {
      toggleIcon.className = isDark ? 'fas fa-sun text-yellow-400' : 'fas fa-moon text-slate-600';
    }
    if (toggleText) {
      toggleText.textContent = isDark ? 'Mode Terang' : 'Mode Gelap';
    }
  }
}

/* ==========================================================================
   2. STICKY NAVBAR & MOBILE MENU
   ========================================================================== */
function initStickyNavbar() {
  const navbar = document.getElementById('main-navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuLinks = document.querySelectorAll('.mobile-nav-link');

  // Scroll effect on navbar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar?.classList.add('shadow-md', 'py-2');
      navbar?.classList.remove('py-4');
    } else {
      navbar?.classList.remove('shadow-md');
      navbar?.classList.add('py-4');
    }
  });

  // Mobile menu toggle
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('hidden');
      if (isOpen) {
        mobileMenu.classList.remove('hidden');
        mobileMenuBtn.innerHTML = '<i class="fas fa-xmark text-2xl"></i>';
      } else {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars text-2xl"></i>';
      }
    });

    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars text-2xl"></i>';
      });
    });
  }
}

/* ==========================================================================
   3. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('opacity-100', 'translate-y-0');
        entry.target.classList.remove('opacity-0', 'translate-y-8');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    el.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-8');
    observer.observe(el);
  });
}

/* ==========================================================================
   4. STATISTIC COUNTER ANIMATION
   ========================================================================== */
function initStatCounters() {
  const statSection = document.getElementById('statistik');
  if (!statSection) return;

  let counted = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counted) {
        counted = true;
        animateCounters();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statSection);

  function animateCounters() {
    const counters = document.querySelectorAll('.counter-val');
    counters.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target') || '0');
      const suffix = counter.getAttribute('data-suffix') || '';
      const prefix = counter.getAttribute('data-prefix') || '';
      const duration = 2000; // ms
      const steps = 50;
      const stepTime = duration / steps;
      let current = 0;
      const increment = target / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        
        let formattedVal = Math.floor(current).toLocaleString('id-ID');
        if (target % 1 !== 0) {
          formattedVal = current.toFixed(1);
        }
        counter.textContent = `${prefix}${formattedVal}${suffix}`;
      }, stepTime);
    });
  }
}

/* ==========================================================================
   5. COUNTDOWN TIMER FOR EVENTS
   ========================================================================== */
function initCountdownTimer() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');

  if (!daysEl) return;

  // Set event date to 18 days from current date
  const eventDate = new Date();
  eventDate.setDate(eventDate.getDate() + 18);
  eventDate.setHours(9, 0, 0, 0);

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate.getTime() - now;

    if (distance < 0) {
      if (daysEl) daysEl.textContent = '00';
      if (hoursEl) hoursEl.textContent = '00';
      if (minsEl) minsEl.textContent = '00';
      if (secsEl) secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ==========================================================================
   6. PRODUK UNGGULAN (KATALOG UMKM) & SEARCH/FILTER
   ========================================================================== */
const PRODUCTS = [
  {
    id: 1,
    name: 'Keripik Tempe Crunch Kepandean',
    price: 15000,
    category: 'Makanan & Minuman',
    seller: 'UMKM Berkah Ibu Kepandean',
    description: 'Keripik tempe renyah tanpa bahan pengawet dengan bumbu rempah tradisional khas Kelurahan Kepandean.',
    fullDesc: 'Dibuat dari kedelai pilihan berkualitas tinggi yang difermentasi sempurna. Diproses secara higienis menggunakan minyak goreng bersih sekali pakai, menghasilkan tekstur garing renyah dan gurih alami.',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80',
    stock: 'Tersedia',
    weight: '250 gram'
  },
  {
    id: 2,
    name: 'Batik Tulis Motif Banten Kepandean',
    price: 250000,
    category: 'Fashion & Konveksi',
    seller: 'Sanggar Batik Kepandean',
    description: 'Kain batik tulis eksklusif dengan ornamen khas warisan budaya Banten dipadu sentuhan warna modern.',
    fullDesc: 'Kain batik tulis asli karya pengrajin batik berpengalaman Kelurahan Kepandean. Bahan katun primissima super halus, nyaman dipakai, dan tidak luntur. Cocok untuk seragam resmi maupun gaun elegan.',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80',
    stock: 'Tersedia',
    weight: '500 gram'
  },
  {
    id: 3,
    name: 'Madu Hutan Murni Kepandean 500ml',
    price: 95000,
    category: 'Pertanian',
    seller: 'Kelompok Tani Lebah Merah',
    description: 'Madu murni hasil budidaya kelompok tani lokal, kaya akan nutrisi, kebal tubuh, dan enzim alami.',
    fullDesc: 'Dipanen secara berkala dari sarang lebah yang menghisap nektar bunga liar Kepandean. Tanpa campuran gula sintetis maupun pemanas tinggi. Teruji khasiatnya meningkatkan daya tahan tubuh.',
    image: 'https://images.unsplash.com/photo-1587049352847-81a56d773cae?auto=format&fit=crop&w=600&q=80',
    stock: 'Tersedia',
    weight: '700 gram'
  },
  {
    id: 4,
    name: 'Tas Anyaman Pandan Modern',
    price: 65000,
    category: 'Kerajinan',
    seller: 'Galeri Anyaman Mandiri',
    description: 'Tas etnik berbahan daun pandan laut berkualitas tinggi dengan aksen kulit sintetis elegan.',
    fullDesc: 'Produk kerajinan tangan wanita Kelurahan Kepandean. Daun pandan dikeringkan dan dianyam secara rapat presisi, lalu dilapisi pelindung jamur dan air. Kuat, ramah lingkungan, dan trendy.',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80',
    stock: 'Tersedia',
    weight: '350 gram'
  },
  {
    id: 5,
    name: 'Sirup Jahe Merah Instan 350ml',
    price: 25000,
    category: 'Makanan & Minuman',
    seller: 'Rempah Asli Kepandean',
    description: 'Minuman herbal hangat dari ekstraksi rimpang jahe merah murni dan gula aren kualitas super.',
    fullDesc: 'Sirup herbal konsentrat yang praktis diseduh dengan air hangat maupun es. Membantu meredakan pegal linu, hangat di tenggorokan, dan menjaga imunitas harian.',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80',
    stock: 'Tersedia',
    weight: '450 gram'
  },
  {
    id: 6,
    name: 'Kopi Robusta Kepandean 250g',
    price: 45000,
    category: 'Pertanian',
    seller: 'Kopi Tani Merah Putih',
    description: 'Biji kopi pilihan yang di-roasting dengan tingkat kematangan medium dark, aroma bold nan mantap.',
    fullDesc: 'Disortir secara ketat dari biji kopi petik merah. Menghasilkan cita rasa pahit lembut dengan karakter nutty dan chocolaty khas pegunungan lokal.',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80',
    stock: 'Tersedia',
    weight: '250 gram'
  },
  {
    id: 7,
    name: 'Sambal Cumi Asin Kepandean',
    price: 30000,
    category: 'Makanan & Minuman',
    seller: 'Dapur Mbak Nita',
    description: 'Sambal rumahan dengan potongan cumi asin segar melimpah, pedas gurih nagih.',
    fullDesc: 'Dimasak dengan teknik sterilisasi dalam kemasan jar kaca kedap udara. Awet disimpan tanpa pengawet buatan. Siap santap dengan nasi hangat!',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80',
    stock: 'Tersedia',
    weight: '200 gram'
  },
  {
    id: 8,
    name: 'Dompet Kulit Handcrafted',
    price: 85000,
    category: 'Kerajinan',
    seller: 'Pengrajin Muda Kepandean',
    description: 'Dompet pria & wanita berbahan kulit sintetis premium dengan jahitan tangan yang rapi dan awet.',
    fullDesc: 'Dilengkapi 6 slot kartu, 2 slot uang kertas, dan 1 kantong koin berresleting. Desain minimalis profesional cocok untuk penggunaan harian.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
    stock: 'Tersedia',
    weight: '180 gram'
  }
];

let activeCategory = 'Semua';

function initProductsCatalog() {
  const grid = document.getElementById('products-grid');
  const searchInput = document.getElementById('search-product-input');
  const categoryBtns = document.querySelectorAll('.product-cat-btn');

  if (!grid) return;

  renderProducts(PRODUCTS);

  // Search Input Listener
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      filterAndRenderProducts(e.target.value, activeCategory);
    });
  }

  // Category Filter Listener
  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryBtns.forEach(b => {
        b.classList.remove('bg-red-600', 'text-white');
        b.classList.add('bg-slate-100', 'text-slate-700', 'dark:bg-slate-800', 'dark:text-slate-300');
      });
      btn.classList.remove('bg-slate-100', 'text-slate-700', 'dark:bg-slate-800', 'dark:text-slate-300');
      btn.classList.add('bg-red-600', 'text-white');

      activeCategory = btn.getAttribute('data-category') || 'Semua';
      filterAndRenderProducts(searchInput ? searchInput.value : '', activeCategory);
    });
  });
}

function filterAndRenderProducts(searchKeyword, category) {
  const query = searchKeyword.toLowerCase().trim();
  const filtered = PRODUCTS.filter(p => {
    const matchCategory = category === 'Semua' || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(query) ||
                        p.seller.toLowerCase().includes(query) ||
                        p.description.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  renderProducts(filtered);
}

function renderProducts(items) {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-12 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
        <i class="fas fa-box-open text-5xl text-slate-400 mb-3"></i>
        <h3 class="text-lg font-semibold text-slate-700 dark:text-slate-300">Produk Tidak Ditemukan</h3>
        <p class="text-sm text-slate-500">Coba ubah kata kunci pencarian atau kategori filter Anda.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map(product => {
    const formattedPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(product.price);
    const waText = encodeURIComponent(`Halo Koperasi Merah Putih Kepandean, saya berminat membeli produk UMKM: ${product.name} (Harga: ${formattedPrice}). Mohon informasi pemesanannya.`);

    return `
      <div class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700/60 overflow-hidden flex flex-col group">
        <div class="relative img-zoom-container h-48 bg-slate-100 dark:bg-slate-700">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
          <span class="absolute top-3 right-3 px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-xs font-semibold rounded-full text-red-600 dark:text-red-400 shadow-sm">
            ${product.category}
          </span>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-1">
              <i class="fas fa-store text-emerald-600 dark:text-emerald-400 mr-1.5"></i>
              <span>${product.seller}</span>
            </div>
            <h3 class="font-bold text-slate-900 dark:text-white text-base group-hover:text-red-600 transition-colors line-clamp-1">
              ${product.name}
            </h3>
            <p class="text-slate-600 dark:text-slate-300 text-xs mt-2 line-clamp-2">
              ${product.description}
            </p>
          </div>
          
          <div class="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/60">
            <div class="text-lg font-extrabold text-red-600 dark:text-red-400 mb-3">
              ${formattedPrice}
            </div>
            <div class="grid grid-cols-2 gap-2">
              <button onclick="openProductModal(${product.id})" class="px-3 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1">
                <i class="fas fa-circle-info"></i> Detail
              </button>
              <a href="https://wa.me/6281234567890?text=${waText}" target="_blank" rel="noopener noreferrer" class="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1 shadow-sm">
                <i class="fab fa-whatsapp"></i> Beli
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

window.openProductModal = function(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const formattedPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(product.price);
  const waText = encodeURIComponent(`Halo Koperasi Merah Putih Kepandean, saya berminat memesan produk UMKM: ${product.name} (${formattedPrice}). Mohon panduan langkah pembelian.`);

  const modalBody = document.getElementById('product-modal-body');
  if (modalBody) {
    modalBody.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-700 max-h-72">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div class="flex flex-col justify-between">
          <div>
            <span class="inline-block px-3 py-1 bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 text-xs font-bold rounded-full mb-2">
              ${product.category}
            </span>
            <h2 class="text-xl font-bold text-slate-900 dark:text-white">${product.name}</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
              <i class="fas fa-store text-emerald-600"></i> ${product.seller}
            </p>
            <div class="text-2xl font-black text-red-600 dark:text-red-400 my-3">
              ${formattedPrice}
            </div>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              ${product.fullDesc}
            </p>
            <div class="grid grid-cols-2 gap-3 text-xs bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700 mb-4">
              <div>
                <span class="text-slate-400 block">Status Stok:</span>
                <span class="font-bold text-emerald-600 dark:text-emerald-400">${product.stock}</span>
              </div>
              <div>
                <span class="text-slate-400 block">Berat Produk:</span>
                <span class="font-bold text-slate-700 dark:text-slate-300">${product.weight}</span>
              </div>
            </div>
          </div>
          <a href="https://wa.me/6281234567890?text=${waText}" target="_blank" class="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-center rounded-xl transition-colors flex items-center justify-center gap-2 shadow-md">
            <i class="fab fa-whatsapp text-lg"></i> Pesan Langsung via WhatsApp
          </a>
        </div>
      </div>
    `;
  }

  const modal = document.getElementById('product-modal');
  modal?.classList.add('active');
};

window.closeProductModal = function() {
  const modal = document.getElementById('product-modal');
  modal?.classList.remove('active');
};

/* ==========================================================================
   7. ARTIKEL CATALOG & MODAL
   ========================================================================== */
const ARTICLES = [
  {
    id: 1,
    title: 'Strategi UMKM Kepandean Menembus Pasar Digital & E-Commerce',
    author: 'Ahmad Fauzi, S.Kom',
    date: '20 Juli 2026',
    category: 'Tips UMKM',
    snippet: 'Digitalisasi bukan lagi opsi melainkan kebutuhan mendesak. Simak 5 langkah praktis mengoptimalkan jualan online untuk pelaku usaha mikro.',
    content: `
      <p class="mb-4">Perkembangan teknologi informasi memberikan peluang emas bagi UMKM di Kelurahan Kepandean untuk menjangkau pembeli di luar batas wilayah Banten.</p>
      <h4 class="font-bold text-base text-slate-800 dark:text-slate-200 mt-4 mb-2">1. Foto Produk yang Jernih & Menarik</h4>
      <p class="mb-4">Gunakan pencahayaan alami di pagi hari saat mengambil foto produk. Pastikan latar belakang bersih dan fokus produk terlihat jelas.</p>
      <h4 class="font-bold text-base text-slate-800 dark:text-slate-200 mt-4 mb-2">2. Optimasi Profil Bisnis WhatsApp</h4>
      <p class="mb-4">Manfaatkan fitur Katalog di WhatsApp Business agar pembeli bisa langsung melihat daftar harga dan deskripsi tanpa harus menanyakan satu per satu.</p>
      <h4 class="font-bold text-base text-slate-800 dark:text-slate-200 mt-4 mb-2">3. Bergabung dengan Ekosistem Koperasi Merah Putih</h4>
      <p class="mb-4">Koperasi membantu pemasaran terpadu, pendampingan legalitas NIB, hingga promosi bersama di platform resmi desa.</p>
    `,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    title: 'Pentingnya Menabung di Koperasi untuk Ketahanan Ekonomi Keluarga',
    author: 'Siti Rahmawati, S.E.',
    date: '18 Juli 2026',
    category: 'Edukasi Koperasi',
    snippet: 'Simpanan sukarela dan simpanan wajib di koperasi memberikan imbal dividen (SHU) berkala sekaligus dana cadangan keluarga.',
    content: `
      <p class="mb-4">Menabung di koperasi desa tidak hanya menyimpan uang, tetapi juga ikut memutarkan roda perekonomian tetangga dan UMKM sekitar.</p>
      <p class="mb-4">Setiap rupiah yang disimpan digunakan untuk menyalurkan pembiayaan modal usaha kepada anggota lain yang membutuhkan, dengan bagi hasil yang adil dan transparan.</p>
    `,
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    title: 'Peluang Usaha Budidaya Hidroponik di Lahan Sempit Perkotaan',
    author: 'Ir. Budi Santoso',
    date: '15 Juli 2026',
    category: 'Pertanian',
    snippet: 'Memanfaatkan pekarangan rumah untuk menanam sayuran organik bernilai tinggi seperti pakcoy, selada, dan kangkung hidroponik.',
    content: `
      <p class="mb-4">Metode hidroponik NFT dan Wick sangat cocok diterapkan di area Kelurahan Kepandean. Modal awal yang terjangkau dapat menghasilkan panen rutin setiap 25–30 hari.</p>
    `,
    image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=600&q=80'
  }
];

function initArticlesCatalog() {
  const container = document.getElementById('articles-grid');
  const searchInput = document.getElementById('search-article-input');

  if (!container) return;

  renderArticles(ARTICLES);

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      const filtered = ARTICLES.filter(a =>
        a.title.toLowerCase().includes(query) ||
        a.snippet.toLowerCase().includes(query) ||
        a.category.toLowerCase().includes(query)
      );
      renderArticles(filtered);
    });
  }
}

function renderArticles(items) {
  const container = document.getElementById('articles-grid');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-10 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
        <p class="text-slate-500">Tidak ada artikel yang cocok dengan pencarian Anda.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(article => `
    <article class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700/60 overflow-hidden flex flex-col group">
      <div class="relative img-zoom-container h-48 bg-slate-100 dark:bg-slate-700">
        <img src="${article.image}" alt="${article.title}" class="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
        <span class="absolute top-3 left-3 px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full shadow-md">
          ${article.category}
        </span>
      </div>
      <div class="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex items-center text-xs text-slate-400 dark:text-slate-500 mb-2 gap-3">
            <span><i class="far fa-user mr-1 text-red-500"></i> ${article.author}</span>
            <span><i class="far fa-calendar mr-1"></i> ${article.date}</span>
          </div>
          <h3 class="font-bold text-slate-900 dark:text-white text-lg group-hover:text-red-600 transition-colors line-clamp-2">
            ${article.title}
          </h3>
          <p class="text-slate-600 dark:text-slate-300 text-sm mt-3 line-clamp-3 leading-relaxed">
            ${article.snippet}
          </p>
        </div>
        <button onclick="openArticleModal(${article.id})" class="mt-6 inline-flex items-center text-sm font-bold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 gap-2 transition-all">
          Baca Selengkapnya <i class="fas fa-arrow-right text-xs transition-transform group-hover:translate-x-1"></i>
        </button>
      </div>
    </article>
  `).join('');
}

window.openArticleModal = function(id) {
  const article = ARTICLES.find(a => a.id === id);
  if (!article) return;

  const modalBody = document.getElementById('article-modal-body');
  if (modalBody) {
    modalBody.innerHTML = `
      <div class="rounded-2xl overflow-hidden h-64 bg-slate-100 dark:bg-slate-700 mb-6">
        <img src="${article.image}" alt="${article.title}" class="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
      <div class="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-3 gap-4">
        <span class="px-3 py-1 bg-red-100 dark:bg-red-900/40 text-red-600 font-bold rounded-full">${article.category}</span>
        <span><i class="far fa-user text-red-500 mr-1"></i> ${article.author}</span>
        <span><i class="far fa-calendar mr-1"></i> ${article.date}</span>
      </div>
      <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-4 leading-snug">${article.title}</h2>
      <div class="text-slate-700 dark:text-slate-300 text-sm leading-relaxed prose dark:prose-invert max-w-none">
        ${article.content}
      </div>
    `;
  }

  const modal = document.getElementById('article-modal');
  modal?.classList.add('active');
};

window.closeArticleModal = function() {
  const modal = document.getElementById('article-modal');
  modal?.classList.remove('active');
};

/* ==========================================================================
   8. ORGANISATION STRUCTURE TABS
   ========================================================================== */
function initStructureTabs() {
  const btnPengurus = document.getElementById('tab-pengurus');
  const btnPengawas = document.getElementById('tab-pengawas');
  const contentPengurus = document.getElementById('content-pengurus');
  const contentPengawas = document.getElementById('content-pengawas');

  if (!btnPengurus || !btnPengawas) return;

  btnPengurus.addEventListener('click', () => {
    btnPengurus.classList.add('bg-red-600', 'text-white');
    btnPengurus.classList.remove('bg-slate-100', 'text-slate-700', 'dark:bg-slate-800', 'dark:text-slate-300');
    
    btnPengawas.classList.remove('bg-red-600', 'text-white');
    btnPengawas.classList.add('bg-slate-100', 'text-slate-700', 'dark:bg-slate-800', 'dark:text-slate-300');

    contentPengurus?.classList.remove('hidden');
    contentPengawas?.classList.add('hidden');
  });

  btnPengawas.addEventListener('click', () => {
    btnPengawas.classList.add('bg-red-600', 'text-white');
    btnPengawas.classList.remove('bg-slate-100', 'text-slate-700', 'dark:bg-slate-800', 'dark:text-slate-300');

    btnPengurus.classList.remove('bg-red-600', 'text-white');
    btnPengurus.classList.add('bg-slate-100', 'text-slate-700', 'dark:bg-slate-800', 'dark:text-slate-300');

    contentPengawas?.classList.remove('hidden');
    contentPengurus?.classList.add('hidden');
  });
}

/* ==========================================================================
   9. GALLERY LIGHTBOX MODAL
   ========================================================================== */
const GALLERY_ITEMS = [
  { src: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80', title: 'Rapat Anggota Tahunan (RAT) 2025', desc: 'Musyawarah pertanggungjawaban pengurus dan pembagian SHU anggota.' },
  { src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80', title: 'Pelatihan Literasi Keuangan UMKM', desc: 'Pendampingan pembukuan digital & manajemen arus kas untuk UMKM binaan.' },
  { src: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80', title: 'Bazaar Produk Lokal Kepandean', desc: 'Pameran hasil karya dan jajanan kuliner usaha anggota koperasi.' },
  { src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80', title: 'Penyerahan Sertifikat NIB & Halal', desc: 'Fasilitas sertifikasi gratis bagi 30 UMKM binaan Koperasi Kepandean.' },
  { src: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800&q=80', title: 'Kunjungan Lapangan Kelompok Tani', desc: 'Pemeriksaan kualitas hasil panen madu dan hidroponik lokal.' },
  { src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80', title: 'Sosialisasi Program Simpanan Syariah', desc: 'Edukasi skema akad gotong royong bagi warga baru Kelurahan Kepandean.' }
];

let currentGalleryIdx = 0;

function initGalleryLightbox() {
  window.openLightbox = function(index) {
    currentGalleryIdx = index;
    updateLightboxContent();
    const modal = document.getElementById('lightbox-modal');
    modal?.classList.add('active');
  };

  window.closeLightbox = function() {
    const modal = document.getElementById('lightbox-modal');
    modal?.classList.remove('active');
  };

  window.prevLightbox = function() {
    currentGalleryIdx = (currentGalleryIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    updateLightboxContent();
  };

  window.nextLightbox = function() {
    currentGalleryIdx = (currentGalleryIdx + 1) % GALLERY_ITEMS.length;
    updateLightboxContent();
  };

  function updateLightboxContent() {
    const item = GALLERY_ITEMS[currentGalleryIdx];
    const imgEl = document.getElementById('lightbox-img');
    const titleEl = document.getElementById('lightbox-title');
    const descEl = document.getElementById('lightbox-desc');

    if (imgEl) imgEl.src = item.src;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
  }
}

/* ==========================================================================
   10. TESTIMONIALS SLIDER
   ========================================================================== */
function initTestimonialsSlider() {
  const testimonials = [
    {
      name: 'Ibu Hj. Nuryati',
      role: 'Anggota Koperasi & Pemilik Dapur Mbak Nita',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      text: 'Sejak bergabung menjadi anggota Koperasi Merah Putih Kepandean, usaha olahan cumi saya berkembang pesat. Terima kasih atas pendampingan pemasaran online dan pinjaman modal bunga rendahnya!'
    },
    {
      name: 'Bapak Hendra Wijaya',
      role: 'Pengrajin Batik Tulis Kepandean',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      text: 'Fasilitas pameran di bazaar desa sangat membantu produk batik kami dikenal luas. Pembagian SHU setiap tahun juga sangat transparan dan adil.'
    },
    {
      name: 'Ibu Ratna Susanti',
      role: 'Ibu Rumah Tangga & Anggota Simpanan',
      avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80',
      text: 'Sangat aman dan berkah menabung di koperasi sendiri. Pelayanannya ramah, proses simpan pinjam tidak berbelit-belit, dan pengurusnya sangat amanah.'
    }
  ];

  let currentIdx = 0;
  const card = document.getElementById('testimonial-card');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');

  if (!card) return;

  function renderTestimonial(idx) {
    const t = testimonials[idx];
    card.innerHTML = `
      <div class="flex flex-col md:flex-row items-center gap-6 p-8 bg-white dark:bg-slate-800 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700">
        <img src="${t.avatar}" alt="${t.name}" class="w-24 h-24 rounded-full object-cover ring-4 ring-red-500/20 shadow-md" referrerPolicy="no-referrer" />
        <div class="flex-1 text-center md:text-left">
          <div class="flex justify-center md:justify-start gap-1 text-amber-400 mb-3">
            <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
          </div>
          <p class="text-slate-700 dark:text-slate-200 text-base italic leading-relaxed mb-4">
            "${t.text}"
          </p>
          <h4 class="font-extrabold text-slate-900 dark:text-white text-lg">${t.name}</h4>
          <p class="text-xs font-semibold text-red-600 dark:text-red-400 mt-0.5">${t.role}</p>
        </div>
      </div>
    `;
  }

  renderTestimonial(currentIdx);

  prevBtn?.addEventListener('click', () => {
    currentIdx = (currentIdx - 1 + testimonials.length) % testimonials.length;
    renderTestimonial(currentIdx);
  });

  nextBtn?.addEventListener('click', () => {
    currentIdx = (currentIdx + 1) % testimonials.length;
    renderTestimonial(currentIdx);
  });
}

/* ==========================================================================
   11. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const items = document.querySelectorAll('.accordion-item');
  items.forEach(item => {
    const btn = item.querySelector('.accordion-header');
    btn?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   12. CONTACT FORM WITH TOAST FEEDBACK
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('cf-name')?.value;
    const email = document.getElementById('cf-email')?.value;

    showToast(`Terima kasih Bapak/Ibu ${name || ''}! Pesan Anda telah berhasil terkirim. Tim Sekretariat Koperasi akan menghubungi via Email/WhatsApp.`);

    form.reset();
  });
}

function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');

  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}

/* ==========================================================================
   13. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.remove('opacity-0', 'pointer-events-none');
      btn.classList.add('opacity-100', 'pointer-events-auto');
    } else {
      btn.classList.add('opacity-0', 'pointer-events-none');
      btn.classList.remove('opacity-100', 'pointer-events-auto');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
