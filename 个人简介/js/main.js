/* =========================================================
   个人作品集 · 交互脚本
   想更新作品？只改下面的 WORKS 数组即可。
   - category: "poster"（海报设计）或 "web"（网页作品）
   - image:    图片路径（放在 assets 文件夹里）
   - thumb:    卡片/弹窗图片区的背景色（建议取作品主色）
   ========================================================= */

const WORKS = [
  {
    id: 'sound-fest',
    title: '《声》夏日声音节主视觉',
    category: 'poster',
    catLabel: '海报设计',
    year: '2025',
    image: 'assets/work-poster-1.svg',
    thumb: '#FFD52E',
    desc: '为校园音乐节设计的主视觉海报。以超大汉字「声」作为画面重心，明黄底色搭配蓝、红撞色圆形，模拟舞台灯光与声波扩散的动感，让人一眼就能感受到现场的热度。',
    role: '概念 / 版式 / 字体设计',
    tools: 'Illustrator · Photoshop',
    tags: ['主视觉', '字体排版', '音乐节']
  },
  {
    id: 'see-daily',
    title: '《看见日常》校园摄影展海报',
    category: 'poster',
    catLabel: '海报设计',
    year: '2024',
    image: 'assets/work-poster-2.svg',
    thumb: '#FF4B2B',
    desc: '校园摄影展的展览海报。把相机镜头抽象成同心圆与几何色块，亮红底色配奶油白、钴蓝与明黄，用粗黑描边和倾斜文字块营造出「按下快门」的瞬间感。',
    role: '概念 / 版式设计',
    tools: 'Illustrator · Figma',
    tags: ['展览海报', '几何图形', '摄影展']
  },
  {
    id: 'brew-code',
    title: '《BREW & CODE》咖啡快闪店海报',
    category: 'poster',
    catLabel: '海报设计',
    year: '2025',
    image: 'assets/work-poster-3.svg',
    thumb: '#B8FF3C',
    desc: '为校园创客空间的周末咖啡快闪店做的宣传海报。荧光绿底色搭配手绘感的咖啡杯插画，把「咖啡」与「写代码」这两个看似不相关的词拼在一起，传递轻松、好玩的品牌气质。',
    role: '概念 / 插画 / 版式',
    tools: 'Illustrator · Procreate',
    tags: ['活动海报', '插画', '品牌快闪']
  },
  {
    id: 'portfolio-site',
    title: '个人作品集网站',
    category: 'web',
    catLabel: '网页作品',
    year: '2026',
    image: 'assets/work-web-1.svg',
    thumb: '#2D5BFF',
    desc: '就是你现在看到的这个网站。采用大胆撞色的新粗野主义风格：粗黑描边、硬阴影、高饱和色块与大字号排版。纯 HTML / CSS / JavaScript 手写，没有使用任何框架，包含作品筛选、详情弹窗、复制邮箱、滚动动效与完整的移动端适配。',
    role: '视觉设计 / 前端开发',
    tools: 'HTML5 · CSS3 · JavaScript',
    tags: ['作品集', '响应式', '交互动效']
  },
  {
    id: 'campus-market',
    title: '校园二手集市',
    category: 'web',
    catLabel: '网页作品',
    year: '2025',
    image: 'assets/work-web-2.svg',
    thumb: '#FFD52E',
    desc: '面向在校学生的二手物品交易平台。用明亮的卡片式布局展示商品，支持分类浏览、发布闲置与求购信息，让教材、耳机、单车这些闲置物品在同学之间流转起来。项目涵盖了需求梳理、界面设计与前端实现。',
    role: '前端开发 / UI 设计',
    tools: 'Vue 3 · Vite · CSS3',
    tags: ['校园项目', '电商', '响应式']
  },
  {
    id: 'campus-dashboard',
    title: '校园数据可视化看板',
    category: 'web',
    catLabel: '网页作品',
    year: '2024',
    image: 'assets/work-web-3.svg',
    thumb: '#111111',
    desc: '把校园平台的访问量、活跃用户与板块热度做成一眼就能读懂的图表。深色界面搭配高对比度强调色，用柱状图、环形进度与排行条呈现关键指标，并适配不同尺寸的屏幕。',
    role: '前端开发 / 数据可视化',
    tools: 'JavaScript · ECharts · Figma',
    tags: ['数据可视化', '看板', '暗色主题']
  }
];

const CATEGORY_LABELS = { poster: '海报设计', web: '网页作品' };

/* ---------------- 工具函数 ---------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const pad2 = (n) => String(n).padStart(2, '0');

/* ---------------- 渲染作品卡片 ---------------- */
const worksGrid = $('#worksGrid');
let activeFilter = 'all';

function filteredWorks() {
  return activeFilter === 'all' ? WORKS : WORKS.filter((w) => w.category === activeFilter);
}

function createCard(work, index) {
  const card = document.createElement('article');
  card.className = 'work-card';
  card.dataset.id = work.id;
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `${work.title}，点击查看详情`);
  card.style.setProperty('--thumb', work.thumb);
  card.style.animationDelay = `${index * 60}ms`;

  card.innerHTML = `
    <div class="work-media">
      <span class="work-cat">${work.catLabel}</span>
      <img src="${work.image}" alt="${work.title}" loading="lazy" />
      <span class="work-no">${pad2(WORKS.indexOf(work) + 1)}</span>
    </div>
    <div class="work-body">
      <h3 class="work-title">${work.title}</h3>
      <p class="work-desc">${work.desc.split('。')[0]}。</p>
      <div class="work-foot">
        <ul class="work-tags">${work.tags.slice(0, 2).map((t) => `<li class="work-tag">${t}</li>`).join('')}</ul>
        <span class="work-more">查看详情 ↗</span>
      </div>
    </div>
  `;

  const open = () => openModal(work);
  card.addEventListener('click', open);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  });
  return card;
}

function renderWorks() {
  const list = filteredWorks();
  worksGrid.innerHTML = '';
  list.forEach((work, i) => worksGrid.appendChild(createCard(work, i)));
}

/* ---------------- 分类筛选 ---------------- */
const filterBtns = $$('.filter-btn');

function updateFilterCounts() {
  filterBtns.forEach((btn) => {
    const key = btn.dataset.filter;
    const count = key === 'all' ? WORKS.length : WORKS.filter((w) => w.category === key).length;
    const badge = $('.count', btn);
    if (badge) badge.textContent = pad2(count);
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.filter === activeFilter) return;
    activeFilter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle('is-active', isActive);
      b.setAttribute('aria-selected', String(isActive));
    });
    renderWorks();
  });
});

/* ---------------- 作品详情弹窗 ---------------- */
const modal = $('#workModal');
const modalCard = $('.modal-card', modal);
const modalImg = $('#modalImg');
let lastFocused = null;
let modalCloseTimer = null;
const MODAL_EXIT_MS = 240; // 略长于 CSS 退出过渡，保证动画播完再隐藏

function openModal(work) {
  clearTimeout(modalCloseTimer);
  lastFocused = document.activeElement;

  if (modalImg.getAttribute('src') !== work.image) modalImg.src = work.image;
  modalImg.alt = work.title;
  $('#modalMedia').style.setProperty('--thumb', work.thumb);
  $('#modalCat').textContent = work.catLabel;
  $('#modalYear').textContent = work.year;
  $('#modalTitle').textContent = work.title;
  $('#modalDesc').textContent = work.desc;
  $('#modalRole').textContent = work.role;
  $('#modalTools').textContent = work.tools;
  $('#modalTags').innerHTML = work.tags.map((t) => `<li>${t}</li>`).join('');

  // 锁定页面滚动，并补偿滚动条宽度，避免弹窗打开时页面左右跳动
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.paddingRight = scrollbarWidth > 0 ? `${scrollbarWidth}px` : '';
  document.body.classList.add('modal-open');

  // 先显示弹窗让浏览器应用初始状态，再加 is-open 触发过渡
  modal.hidden = false;
  void modal.offsetWidth;
  modal.classList.add('is-open');
  $('.modal-close', modal).focus({ preventScroll: true });
}

function closeModal() {
  if (modal.hidden || !modal.classList.contains('is-open')) return;
  modal.classList.remove('is-open');
  document.body.classList.remove('modal-open');
  document.body.style.paddingRight = '';
  clearTimeout(modalCloseTimer);
  modalCloseTimer = setTimeout(() => {
    modal.hidden = true;
  }, MODAL_EXIT_MS);
  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus({ preventScroll: true });
  }
}

modal.addEventListener('click', (e) => {
  if (e.target.closest('[data-close]')) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeMenu();
  }
  // 弹窗内焦点循环
  if (e.key === 'Tab' && !modal.hidden) {
    const focusables = $$('button, a[href], [tabindex]:not([tabindex="-1"])', modalCard);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

/* ---------------- 移动端菜单 ---------------- */
const nav = $('#nav');
const menuToggle = $('#menuToggle');

function closeMenu() {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', '打开菜单');
}

menuToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '关闭菜单' : '打开菜单');
});

nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) closeMenu();
});

document.addEventListener('click', (e) => {
  if (!nav.classList.contains('open')) return;
  if (e.target.closest('#nav') || e.target.closest('#menuToggle')) return;
  closeMenu();
});

/* ---------------- 头像加载失败时的占位 ---------------- */
const avatarImg = $('#avatarImg');
const avatarFallback = $('#avatarFallback');

function showAvatarFallback() {
  avatarImg.hidden = true;
  avatarFallback.hidden = false;
}

avatarImg.addEventListener('error', showAvatarFallback);
if (avatarImg.complete && avatarImg.naturalWidth === 0) showAvatarFallback();
if (avatarImg.complete && avatarImg.naturalWidth > 0) avatarImg.hidden = false;

/* ---------------- 复制邮箱 / 微信号 ---------------- */
const copyEmailBtn = $('#copyEmail');

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) { /* 继续走降级方案 */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (err) {
    return false;
  }
}

function flashButton(btn, ok) {
  const original = btn.dataset.originalText || btn.textContent;
  btn.dataset.originalText = original;
  btn.textContent = ok ? '已复制 ✓' : '已选中，按 Ctrl+C 复制';
  clearTimeout(btn._timer);
  btn._timer = setTimeout(() => { btn.textContent = original; }, 2600);
}

// 复制失败时自动选中文字，方便手动复制
function selectElementText(el) {
  if (!el) return;
  try {
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  } catch (err) { /* 忽略 */ }
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const ok = await copyText(copyEmailBtn.dataset.email || '');
    if (!ok) selectElementText($('#emailLink'));
    flashButton(copyEmailBtn, ok);
  });
}

// 微信号卡片：点击复制微信号
const wechatCard = $('.social-wechat');
if (wechatCard) {
  wechatCard.addEventListener('click', async (e) => {
    e.preventDefault();
    const strong = $('strong', wechatCard);
    const small = $('small', wechatCard);
    if (!navigator.clipboard && !window.isSecureContext) {
      // 本地 file:// 打开时没有剪贴板 API，退化为选中提示
    }
    const id = (strong ? strong.textContent : '').trim();
    const ok = await copyText(id);
    if (!ok) selectElementText(strong);
    const original = small.textContent;
    small.textContent = ok ? '已复制微信号 ✓' : '请手动复制微信号';
    clearTimeout(wechatCard._timer);
    wechatCard._timer = setTimeout(() => { small.textContent = original; }, 2000);
  });
}

/* ---------------- 滚动进入动画 ---------------- */
const revealEls = $$('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

/* ---------------- 底部滚动字幕：保证任意屏宽都能无缝铺满 ---------------- */
const contactTrack = $('.contact-marquee-track');
if (contactTrack) {
  const halves = $$('span', contactTrack);
  const ensureCover = () => {
    if (halves.length < 2) return;
    let guard = 0;
    while (contactTrack.scrollWidth / 2 < window.innerWidth && guard < 4) {
      halves.forEach((span) => { span.textContent += span.textContent; });
      guard += 1;
    }
  };
  ensureCover();
  window.addEventListener('resize', ensureCover, { passive: true });
}

/* ---------------- 顶部阴影 & 年份 ---------------- */
const header = $('#siteHeader');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------------- 初始化 ---------------- */
updateFilterCounts();
renderWorks();
