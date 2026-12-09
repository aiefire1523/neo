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
      section.querySelector('.hero-kicker').textContent = localize(post.kicker || post.location);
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

  const THEME_KEY = 'neo-theme';
  const THEME_FIELDS = [
    ['--accent', '强调色'],
    ['--ink', '标题色'],
    ['--body', '正文色'],
    ['--muted', '次要文字'],
    ['--canvas', '页面背景'],
    ['--surface-soft', '浅灰背景'],
    ['--hairline', '分隔线']
  ];
  const DEFAULT_THEME = {
    '--accent': '#C26B3A',
    '--ink': '#171A20',
    '--body': '#393C41',
    '--muted': '#5C5E62',
    '--canvas': '#FFFFFF',
    '--surface-soft': '#F4F4F4',
    '--hairline': '#EEEEEE'
  };

  function clamp(value) {
    return Math.max(0, Math.min(255, Math.round(value)));
  }

  function shade(hex, percent) {
    const raw = hex.replace('#', '');
    const full = raw.length === 3
      ? raw.split('').map(function (c) { return c + c; }).join('')
      : raw;
    const number = parseInt(full, 16);
    const channels = [
      (number >> 16) & 255,
      (number >> 8) & 255,
      number & 255
    ];
    return '#' + channels.map(function (channel) {
      return clamp(channel * (1 + percent / 100)).toString(16).padStart(2, '0');
    }).join('').toUpperCase();
  }

  function getTheme() {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(THEME_KEY)) || {};
    } catch (error) {
      saved = {};
    }
    const theme = {};
    THEME_FIELDS.forEach(function (field) {
      theme[field[0]] = saved[field[0]] || DEFAULT_THEME[field[0]];
    });
    return theme;
  }

  function applyTheme(theme) {
    Object.keys(theme).forEach(function (key) {
      document.documentElement.style.setProperty(key, theme[key]);
    });
    document.documentElement.style.setProperty('--accent-hover', shade(theme['--accent'], 18));
    document.documentElement.style.setProperty('--accent-active', shade(theme['--accent'], -15));
  }

  function themeCss(theme) {
    const lines = THEME_FIELDS.map(function (field) {
      return '  ' + field[0] + ': ' + theme[field[0]] + ';';
    });
    lines.push('  --accent-hover: ' + shade(theme['--accent'], 18) + ';');
    lines.push('  --accent-active: ' + shade(theme['--accent'], -15) + ';');
    return ':root {\n' + lines.join('\n') + '\n}\n';
  }

  function initThemePanel() {
    if (document.getElementById('neo-theme-panel')) return;

    const toggle = document.createElement('button');
    toggle.id = 'neo-theme-toggle';
    toggle.className = 'theme-toggle';
    toggle.type = 'button';
    toggle.textContent = '外观';

    const panel = document.createElement('div');
    panel.id = 'neo-theme-panel';
    panel.className = 'theme-panel';

    const initial = getTheme();
    const heading = document.createElement('h2');
    heading.textContent = '外观设置';
    panel.appendChild(heading);

    THEME_FIELDS.forEach(function (field) {
      const row = document.createElement('label');
      row.className = 'theme-row';

      const label = document.createElement('span');
      label.textContent = field[1];

      const input = document.createElement('input');
      input.type = 'color';
      input.setAttribute('data-theme-key', field[0]);
      input.value = initial[field[0]];

      row.appendChild(label);
      row.appendChild(input);
      panel.appendChild(row);
    });

    const actions = document.createElement('div');
    actions.className = 'theme-actions';

    const resetButton = document.createElement('button');
    resetButton.className = 'filter-btn';
    resetButton.type = 'button';
    resetButton.setAttribute('data-theme-reset', '');
    resetButton.textContent = '恢复默认';

    const copyButton = document.createElement('button');
    copyButton.className = 'filter-btn';
    copyButton.type = 'button';
    copyButton.setAttribute('data-theme-copy', '');
    copyButton.textContent = '复制 CSS';

    actions.appendChild(resetButton);
    actions.appendChild(copyButton);
    panel.appendChild(actions);

    const note = document.createElement('p');
    note.className = 'theme-note';
    note.textContent = '更改只保存在当前浏览器。点“复制 CSS”可把配置永久写入代码。';
    panel.appendChild(note);

    document.body.appendChild(toggle);
    document.body.appendChild(panel);

    const inputs = panel.querySelectorAll('input[type="color"]');

    inputs.forEach(function (input) {
      input.addEventListener('input', function (event) {
        const theme = getTheme();
        theme[event.target.getAttribute('data-theme-key')] = event.target.value;
        localStorage.setItem(THEME_KEY, JSON.stringify(theme));
        applyTheme(theme);
      });
    });

    toggle.addEventListener('click', function () {
      panel.classList.toggle('is-open');
    });

    panel.addEventListener('click', function (event) {
      const clickedReset = event.target.closest('[data-theme-reset]');
      if (clickedReset) {
        localStorage.removeItem(THEME_KEY);
        const theme = getTheme();
        inputs.forEach(function (input) {
          input.value = theme[input.getAttribute('data-theme-key')];
        });
        applyTheme(theme);
        return;
      }

      const clickedCopy = event.target.closest('[data-theme-copy]');
      if (clickedCopy) {
        const text = themeCss(getTheme());
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            clickedCopy.textContent = '已复制';
            setTimeout(function () { clickedCopy.textContent = '复制 CSS'; }, 1500);
          });
        } else {
          window.prompt('复制下面的 CSS：', text);
        }
      }
    });
  }

  function init() {
    applyTheme(getTheme());
    renderNav();
    renderFooter();
    applyI18n();
    initScroll();
    initReveal();
    initActions();
    initThemePanel();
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
