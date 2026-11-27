// Varsayılan Uygulama Listesi
const DEFAULT_APPS = [
  {
    id: 'youtube',
    name: 'YouTube',
    url: 'https://m.youtube.com',
    desktopUrl: 'https://www.youtube.com',
    scheme: 'vnd.youtube://',
    category: 'media',
    icon: 'fa-brands fa-youtube',
    color: '#ff0000',
    hasEmbed: true
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com',
    scheme: 'instagram://',
    category: 'social',
    icon: 'fa-brands fa-instagram',
    color: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)'
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    url: 'https://api.whatsapp.com/',
    desktopUrl: 'https://web.whatsapp.com',
    scheme: 'whatsapp://',
    category: 'chat',
    icon: 'fa-brands fa-whatsapp',
    color: '#25d366'
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    url: 'https://www.tiktok.com',
    scheme: 'tiktok://',
    category: 'social',
    icon: 'fa-brands fa-tiktok',
    color: '#000000'
  },
  {
    id: 'twitter',
    name: 'X (Twitter)',
    url: 'https://x.com',
    scheme: 'twitter://',
    category: 'social',
    icon: 'fa-brands fa-x-twitter',
    color: '#111827'
  },
  {
    id: 'spotify',
    name: 'Spotify',
    url: 'https://open.spotify.com',
    scheme: 'spotify://',
    category: 'media',
    icon: 'fa-brands fa-spotify',
    color: '#1db954'
  },
  {
    id: 'telegram',
    name: 'Telegram',
    url: 'https://web.telegram.org',
    scheme: 'tg://',
    category: 'chat',
    icon: 'fa-brands fa-telegram',
    color: '#24a1de'
  },
  {
    id: 'discord',
    name: 'Discord',
    url: 'https://discord.com/app',
    scheme: 'discord://',
    category: 'chat',
    icon: 'fa-brands fa-discord',
    color: '#5865f2'
  },
  {
    id: 'netflix',
    name: 'Netflix',
    url: 'https://www.netflix.com',
    scheme: 'nflx://',
    category: 'media',
    icon: 'fa-solid fa-film',
    color: '#e50914'
  },
  {
    id: 'twitch',
    name: 'Twitch',
    url: 'https://www.twitch.tv',
    scheme: 'twitch://',
    category: 'media',
    icon: 'fa-brands fa-twitch',
    color: '#9146ff'
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    url: 'https://chatgpt.com',
    category: 'tools',
    icon: 'fa-solid fa-robot',
    color: '#10a37f'
  },
  {
    id: 'google',
    name: 'Google',
    url: 'https://www.google.com',
    category: 'tools',
    icon: 'fa-brands fa-google',
    color: '#4285f4'
  },
  {
    id: 'maps',
    name: 'Haritalar',
    url: 'https://maps.google.com',
    scheme: 'geo:',
    category: 'tools',
    icon: 'fa-solid fa-map-location-dot',
    color: '#34a853'
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    url: 'https://www.pinterest.com',
    scheme: 'pinterest://',
    category: 'social',
    icon: 'fa-brands fa-pinterest',
    color: '#e60023'
  },
  {
    id: 'reddit',
    name: 'Reddit',
    url: 'https://www.reddit.com',
    scheme: 'reddit://',
    category: 'social',
    icon: 'fa-brands fa-reddit-alien',
    color: '#ff4500'
  },
  {
    id: 'trendyol',
    name: 'Trendyol',
    url: 'https://www.trendyol.com',
    category: 'tools',
    icon: 'fa-solid fa-bag-shopping',
    color: '#f27a1a'
  }
];

// Durum Değişkenleri
let userApps = [];
let currentCategory = 'all';
let searchQuery = '';
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

// DOM Elemanları
const appGrid = document.getElementById('appGrid');
const appCount = document.getElementById('appCount');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const clockDate = document.getElementById('clockDate');
const greetingText = document.getElementById('greetingText');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const addAppBtn = document.getElementById('addAppBtn');
const addModal = document.getElementById('addModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelModalBtn = document.getElementById('cancelModalBtn');
const modalOverlay = document.getElementById('modalOverlay');
const addAppForm = document.getElementById('addAppForm');
const toastEl = document.getElementById('toast');

// YouTube Modalı
const youtubeModal = document.getElementById('youtubeModal');
const closeYtBtn = document.getElementById('closeYtBtn');
const ytOverlay = document.getElementById('ytOverlay');
const ytSearchInput = document.getElementById('ytSearchInput');
const ytSearchSubmit = document.getElementById('ytSearchSubmit');
const ytIframe = document.getElementById('ytIframe');

// Başlatma
function init() {
  loadSavedApps();
  loadTheme();
  setupClock();
  setupEventListeners();
  renderApps();

  // PWA Service Worker Kaydı
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(err => {
      console.log('Service Worker kaydı atlandı:', err);
    });
  }
}

// Kayıtlı Uygulamaları Yükle
function loadSavedApps() {
  const saved = localStorage.getItem('omni_user_apps');
  if (saved) {
    try {
      userApps = JSON.parse(saved);
    } catch (e) {
      userApps = [];
    }
  }
}

function saveUserApps() {
  localStorage.setItem('omni_user_apps', JSON.stringify(userApps));
}

// Saat ve Karşılama
function setupClock() {
  function updateTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    
    clockDate.textContent = `${hours}:${minutes} | ${now.getDate()} ${months[now.getMonth()]} ${days[now.getDay()]}`;

    const h = now.getHours();
    if (h >= 5 && h < 12) {
      greetingText.textContent = 'Günaydın ☀️';
    } else if (h >= 12 && h < 18) {
      greetingText.textContent = 'İyi Günler 👋';
    } else if (h >= 18 && h < 23) {
      greetingText.textContent = 'İyi Akşamlar 🌆';
    } else {
      greetingText.textContent = 'İyi Geceler 🌙';
    }
  }
  updateTime();
  setInterval(updateTime, 1000);
}

// Uygulamaları Ekrana Bas
function renderApps() {
  const allList = [...DEFAULT_APPS, ...userApps];
  
  // Filtreleme
  let filtered = allList.filter(app => {
    const matchesCat = (currentCategory === 'all') || (app.category === currentCategory);
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  appCount.textContent = `${filtered.length} Uygulama`;
  appGrid.innerHTML = '';

  if (filtered.length === 0) {
    appGrid.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-compass"></i>
        <p>Aradığınız kriterde uygulama bulunamadı.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(app => {
    const card = document.createElement('div');
    card.className = 'app-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');

    // İkon gösterimi (FontAwesome veya Emoji)
    let iconHtml = '';
    if (app.icon.startsWith('fa-') || app.icon.includes('fa-')) {
      iconHtml = `<i class="${app.icon}"></i>`;
    } else {
      iconHtml = `<span>${app.icon}</span>`;
    }

    // Renk veya gradient
    const bgStyle = app.color.startsWith('linear-gradient')
      ? `background: ${app.color};`
      : `background-color: ${app.color};`;

    // Silme butonu (yalnızca kullanıcının eklediklerinde)
    const isCustom = userApps.some(u => u.id === app.id);
    const deleteBtnHtml = isCustom 
      ? `<button class="app-delete-btn" data-id="${app.id}" title="Uygulamayı Kaldır"><i class="fa-solid fa-trash"></i></button>` 
      : '';

    // YouTube hızlı gömülü izleyici
    const ytQuickBtn = app.hasEmbed 
      ? `<span class="yt-quick-play" title="İçeride Oynat"><i class="fa-solid fa-play"></i></span>`
      : '';

    card.innerHTML = `
      ${deleteBtnHtml}
      <div class="app-icon-wrap" style="${bgStyle}">
        ${iconHtml}
      </div>
      <div class="app-title">${escapeHtml(app.name)}</div>
      <div class="app-category-label">${getCategoryName(app.category)}</div>
      ${ytQuickBtn}
    `;

    // Tıklama olayı
    card.addEventListener('click', (e) => {
      // Silme butonuna tıklandıysa sil
      if (e.target.closest('.app-delete-btn')) {
        e.stopPropagation();
        deleteApp(app.id);
        return;
      }

      // YouTube hızlı gömülü butona tıklandıysa
      if (e.target.closest('.yt-quick-play')) {
        e.stopPropagation();
        openYoutubeModal();
        return;
      }

      openApp(app);
    });

    appGrid.appendChild(card);
  });
}

// Uygulamayı Aç
function openApp(app) {
  let targetUrl = app.url;

  // Cihaz masaüstü ise ve desktopUrl varsa onu kullan (Örn: WhatsApp Web)
  if (!isMobile && app.desktopUrl) {
    targetUrl = app.desktopUrl;
  }

  // Yeni sekmede ya da tam ekran pencerede aç
  showToast(`${app.name} açılıyor...`);
  window.open(targetUrl, '_blank', 'noopener,noreferrer');
}

// Kategori Adı
function getCategoryName(cat) {
  switch (cat) {
    case 'social': return 'Sosyal Medya';
    case 'chat': return 'Mesajlaşma';
    case 'media': return 'Video & Müzik';
    case 'tools': return 'Araçlar';
    case 'custom': return 'Özel';
    default: return 'Genel';
  }
}

// Uygulama Sil
function deleteApp(id) {
  userApps = userApps.filter(a => a.id !== id);
  saveUserApps();
  renderApps();
  showToast('Uygulama kaldırıldı.');
}

// Olay Dinleyicileri
function setupEventListeners() {
  // Kategori Butonları
  document.querySelectorAll('.cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category');
      renderApps();
    });
  });

  // Arama Girişi
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    clearSearchBtn.style.display = searchQuery.length > 0 ? 'block' : 'none';
    renderApps();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.style.display = 'none';
    renderApps();
    searchInput.focus();
  });

  // Hızlı Arama Motorları
  document.querySelectorAll('.engine-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      const engine = tag.getAttribute('data-engine');
      const query = searchInput.value.trim();
      if (!query) {
        showToast('Lütfen arama çubuğuna bir kelime yazın!');
        searchInput.focus();
        return;
      }
      if (engine === 'google') {
        window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
      } else if (engine === 'youtube') {
        window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, '_blank');
      }
    });
  });

  // Tema Değiştirme
  themeToggleBtn.addEventListener('click', toggleTheme);

  // Modal Aç/Kapa
  addAppBtn.addEventListener('click', () => openModal(addModal));
  closeModalBtn.addEventListener('click', () => closeModal(addModal));
  cancelModalBtn.addEventListener('click', () => closeModal(addModal));
  modalOverlay.addEventListener('click', () => closeModal(addModal));

  // Yeni Uygulama Formu
  addAppForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('appName').value.trim();
    let url = document.getElementById('appUrl').value.trim();
    const category = document.getElementById('appCategory').value;
    const icon = document.getElementById('appIcon').value.trim() || 'fa-globe';
    const color = document.getElementById('appColor').value;

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }

    const newApp = {
      id: 'custom_' + Date.now(),
      name,
      url,
      category,
      icon,
      color
    };

    userApps.push(newApp);
    saveUserApps();
    renderApps();
    closeModal(addModal);
    addAppForm.reset();
    showToast(`${name} başarıyla eklendi!`);
  });

  // YouTube Modalı Kapatma
  closeYtBtn.addEventListener('click', closeYoutubeModal);
  ytOverlay.addEventListener('click', closeYoutubeModal);
  ytSearchSubmit.addEventListener('click', performYoutubeSearch);
  ytSearchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performYoutubeSearch();
  });
}

// Modal Kontrolleri
function openModal(modal) {
  modal.classList.add('active');
}

function closeModal(modal) {
  modal.classList.remove('active');
}

// YouTube Player Modalı
function openYoutubeModal() {
  openModal(youtubeModal);
  // Varsayılan popüler veya arama iframe'i
  ytIframe.src = 'https://www.youtube.com/embed?listType=search&list=trend+music';
}

function closeYoutubeModal() {
  closeModal(youtubeModal);
  ytIframe.src = '';
}

function performYoutubeSearch() {
  const query = ytSearchInput.value.trim();
  if (query) {
    ytIframe.src = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(query)}`;
  }
}

// Tema Yönetimi
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('omni_theme', newTheme);

  const icon = themeToggleBtn.querySelector('i');
  if (newTheme === 'light') {
    icon.className = 'fa-solid fa-sun';
  } else {
    icon.className = 'fa-solid fa-moon';
  }
}

function loadTheme() {
  const saved = localStorage.getItem('omni_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  const icon = themeToggleBtn.querySelector('i');
  if (saved === 'light') {
    icon.className = 'fa-solid fa-sun';
  } else {
    icon.className = 'fa-solid fa-moon';
  }
}

// Toast Bildirimi
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2500);
}

// Yardımcı Güvenlik
function escapeHtml(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

// Başlat
init();
