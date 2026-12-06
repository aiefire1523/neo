(function () {
  const DATA = window.SITE_DATA;
  const LANG_KEY = 'neo-lang';

  function getLang() {
    const params = new URLSearchParams(location.search);
    const fromUrl = params.get('lang');
    if (fromUrl === 'zh' || fromUrl === 'en') return fromUrl;
    const stored = localStorage.getItem(LANG_KEY);
    return stored === 'en' ? 'en' : 'zh';
  }

  function t(key) {
    const lang = getLang();
    return (DATA.i18n[lang] && DATA.i18n[lang][key]) || key;
  }

  function localize(value) {
    return typeof value === 'string' ? value : value[getLang()];
  }

  function withLang(url, lang) {
    const target = new URL(url, location.href);
    target.searchParams.set('lang', lang || getLang());
    return target.pathname + target.search + target.hash;
  }

  function urlWithLang(lang) {
    const target = new URL(location.href);
    target.searchParams.set('lang', lang);
    return target.toString();
  }

  function applyI18n(root) {
    (root || document).querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.documentElement.lang = getLang() === 'zh' ? 'zh-CN' : 'en';
  }

  function getPost(id) {
    return DATA.posts.find(function (post) { return post.id === id; });
  }

  function renderNav() {
    const header = document.getElementById('site-nav');
    if (!header) return;
    const lang = getLang();
    const isHome = document.body.classList.contains('page-home');
    header.className = 'site-header' + (isHome ? ' site-header--transparent' : ' is-scrolled');
    header.innerHTML =
      '<a class="brand" href="' + withLang('index.html', lang) + '">' + t('brand') + '</a>' +
      '<nav class="nav-links" id="nav-links">' +
        '<a class="nav-link" href="' + withLang('index.html', lang) + '">' + t('navHome') + '</a>' +
        '<a class="nav-link" href="' + withLang('list.html', lang) + '">' + t('navJourneys') + '</a>' +
      '</nav>' +
      '<div class="nav-actions">' +
        '<button class="lang-toggle" type="button" data-lang-toggle>' + (lang === 'zh' ? 'EN' : '中') + '</button>' +
        '<button class="nav-toggle" type="button" data-nav-toggle aria-label="Menu">☰</button>' +
      '</div>';
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (footer) footer.textContent = t('footer');
  }

  function initScroll() {
    const header = document.getElementById('site-nav');
    if (!header) return;
    function update() {
      if (document.body.classList.contains('page-home')) {
        header.classList.toggle('is-scrolled', window.scrollY > 40);
      } else {
        header.classList.add('is-scrolled');
      }
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initReveal(root) {
    const elements = (root || document).querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach(function (el) { observer.observe(el); });
  }

  function initActions() {
    document.addEventListener('click', function (event) {
      const langButton = event.target.closest('[data-lang-toggle]');
      if (langButton) {
        const next = getLang() === 'zh' ? 'en' : 'zh';
        localStorage.setItem(LANG_KEY, next);
        location.href = urlWithLang(next);
        return;
      }

      const navButton = event.target.closest('[data-nav-toggle]');
      if (navButton) {
        const header = document.getElementById('site-nav');
        if (header) header.classList.toggle('is-open');
        return;
      }

      if (event.target.closest('.nav-links a')) {
        const header = document.getElementById('site-nav');
        if (header) header.classList.remove('is-open');
      }
    });
  }

  function cardHTML(post) {
    const lang = getLang();
    return '<a class="card reveal" href="' + withLang('post.html?id=' + encodeURIComponent(post.id), lang) + '">' +
      '<img src="' + (post.thumb || post.cover) + '" alt="' + localize(post.name) + '" loading="lazy">' +
      '<div class="card-body">' +
        '<div class="card-title">' + localize(post.name) + '</div>' +
        '<div class="card-meta">' + localize(post.location) + ' · ' + post.date + '</div>' +
        '<p class="card-excerpt">' + localize(post.excerpt) + '</p>' +
      '</div>' +
    '</a>';
  }

  function renderCards(container, list) {
    container.innerHTML = list.map(cardHTML).join('');
    initReveal(container);
  }

  function renderHomeHeroes() {
    const lang = getLang();
    document.querySelectorAll('.hero[data-post]').forEach(function (section) {
      const post = getPost(section.getAttribute('data-post'));
      if (!post) return;
      const image = section.querySelector('.hero-media');
      image.src = post.cover;
      image.alt = localize(post.name);
      section.querySelector('.hero-kicker').textContent = localize(post.location);
      section.querySelector('.hero-title').textContent = localize(post.name);
      section.querySelector('.hero-subtitle').textContent = localize(post.subtitle);

      const read = section.querySelector('[data-hero-read]');
      read.textContent = t('readPost');
      read.href = withLang('post.html?id=' + encodeURIComponent(post.id), lang);

      const all = section.querySelector('[data-hero-all]');
      if (all) {
        all.textContent = t('allDestinations');
        all.href = withLang('list.html', lang);
      }
    });
  }

  function renderHomeGrid() {
    const grid = document.getElementById('home-grid');
    if (!grid) return;
    document.getElementById('featured-title').textContent = t('featuredTitle');
    document.getElementById('featured-subtitle').textContent = t('featuredSubtitle');
    renderCards(grid, DATA.posts);
  }

  function renderListPage() {
    const grid = document.getElementById('post-grid');
    const filters = document.getElementById('filter-bar');
    if (!grid || !filters) return;

    document.getElementById('list-title').textContent = t('listTitle');
    document.getElementById('list-subtitle').textContent = t('listSubtitle');

    const themes = [
      ['all', t('filterAll')],
      ['city', t('filterCity')],
      ['nature', t('filterNature')]
    ];

    filters.innerHTML = themes.map(function (item, index) {
      return '<button class="filter-btn' + (index === 0 ? ' is-active' : '') + '" type="button" data-filter="' + item[0] + '">' + item[1] + '</button>';
    }).join('');

    function draw(filter) {
      const list = filter === 'all'
        ? DATA.posts
        : DATA.posts.filter(function (post) { return post.theme === filter; });
      renderCards(grid, list);
    }

    draw('all');

    filters.addEventListener('click', function (event) {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      filters.querySelectorAll('.filter-btn').forEach(function (item) {
        item.classList.toggle('is-active', item === button);
      });
      draw(button.getAttribute('data-filter'));
    });
  }

  function init() {
    renderNav();
    renderFooter();
    applyI18n();
    initScroll();
    initReveal();
    initActions();
  }

  window.NeoApp = {
    init: init,
    getLang: getLang,
    t: t,
    localize: localize,
    withLang: withLang,
    getPost: getPost,
    applyI18n: applyI18n,
    renderCards: renderCards,
    renderHomeHeroes: renderHomeHeroes,
    renderHomeGrid: renderHomeGrid,
    renderListPage: renderListPage
  };
})();
