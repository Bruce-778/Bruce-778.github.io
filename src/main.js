import './style.css';
import envelopeIcon from './icons/envelope-simple.svg?raw';
import githubIcon from './icons/github-logo.svg?raw';
import resumeIcon from './icons/file-text.svg?raw';
import downloadIcon from './icons/download-simple.svg?raw';
import locationIcon from './icons/map-pin.svg?raw';
import medalIcon from './icons/medal.svg?raw';
import projectsIcon from './icons/squares-four.svg?raw';
import translateIcon from './icons/translate.svg?raw';
import zoomIcon from './icons/magnifying-glass-plus.svg?raw';
import previousIcon from './icons/caret-left.svg?raw';
import nextIcon from './icons/caret-right.svg?raw';
import closeIcon from './icons/x.svg?raw';

const icon = svg => `<span class="icon" aria-hidden="true">${svg}</span>`;
const resumePath = './assets/bruce-tu-resume.pdf';
const githubProfile = 'https://github.com/Bruce-778';

const universityMarks = {
  pku: 'pku.png',
  ecnu: 'ecnu.png',
  cityu: 'cityu.svg',
  zjut: 'zjut.png',
};

function universityMark(id) {
  const file = universityMarks[id];
  return file ? `<img class="institution-mark" src="./assets/institutions/${file}" width="52" height="52" loading="lazy" alt="" />` : '';
}

const content = {
  zh: {
    nav: [
      ['intro', '首页'],
      ['about', '关于'],
      ['experience', '实习'],
      ['work', '项目'],
      ['education', '学习'],
      ['research', '论文'],
      ['contact', '联系'],
    ],
    hero: {
      title: 'Bruce Tu',
      alias: '屠炳豪',
      motto: 'Always be proud of yourself',
      education: [
        ['cityu', '香港城市大学', '计算机与信息工程硕士在读'],
        ['zjut', '浙江工业大学', '教育技术学本科', '优秀毕业生'],
      ],
      primary: '查看作品',
      secondary: '查看简历',
      portraitAlt: '屠炳豪的肖像照片',
      location: '杭州 / 宁波',
    },
    about: {
      title: '关于我',
      body: '我研究人机交互与 AI 辅助学习。',
      body2: '我也独立开发了两款日本旅行工具。',
      metrics: [
        { value: 2800, suffix: '+', label: '独立访客' },
        { value: 100, suffix: '+', label: '有效咨询' },
        { value: 40, suffix: '%', label: '咨询到下单转化' },
      ],
      galleryLabel: '学习、项目与论文',
      gallery: [
        { label: '校园', title: '香港城市大学', detail: '计算机与信息工程硕士在读', image: 'cityu-campus.webp', alt: '香港城市大学校园实景', kind: 'photo', url: '#education', link: '学习经历' },
        { label: '项目', title: 'Xiooh Travel', detail: '独立开发的日本机场接送平台', image: 'xioohtravel.png', alt: 'Xiooh Travel 已上线网站的首页截图', kind: 'screen', url: 'https://xioohtravel.com/', link: '访问网站' },
        { label: '会议', title: 'ICIC 2026', detail: '大模型认知负荷研究', image: 'conferences/icic-2026.webp', alt: 'ICIC 2026 会议论文集第七卷官方封面', kind: 'cover', url: '#paper-icic', link: '查看论文' },
      ],
    },
    experience: {
      title: '实习经历',
      items: [
        ['xiooh', '实习', '2023.08 — 2024.04', '希游旅行有限公司', '产品与客户服务', '优化用车服务流程与用户转化', ['70+ 日均订单', '60% 二销转化率']],
        ['zhengzhi', '实习', '2025.04 — 2025.05', '整智智能信息技术（杭州）有限公司', '数据标注员', '复核教育文本，推动返工率下降 30%', ['120+ 教育文本', '85%+ 通过率']],
        ['ecnu', '项目实习', '2025.08', '华东师范大学智能教育学院', '项目研究实习生', '研究 K–12 学习特征，参与智能体设计', ['学习研究', '智能体设计']],
        ['pku', '项目研究', '2026.02 — 2026.04', '北京大学', '复杂学习任务与智能体协同研究', '完成眼动数据清洗、分析与可视化', ['40 位学生', '3,500+ 条记录']],
      ],
    },
    work: {
      title: '项目经历',
      visit: '访问网站',
      cards: [
        {
          id: 'travel',
          title: 'Xiooh Travel',
          subtitle: '日本机场接送服务',
          body: '独立设计并开发预订和订单查询功能',
          metric: ['150+ 订单', '¥12 万+ GMV'],
          image: './assets/xioohtravel.png',
          url: 'https://xioohtravel.com/',
          stack: 'Next.js / Supabase',
          alt: 'Xiooh Travel 网站界面截图',
        },
        {
          id: 'planner',
          title: 'XioohPlanner',
          subtitle: 'AI 日本旅行规划',
          body: '按目的地、预算和偏好生成旅行路线',
          metric: ['多城市规划', '行程分享'],
          image: './assets/xioohplanner.png',
          url: 'https://xioohplanner.vercel.app/',
          stack: 'Vercel / Maps',
          alt: 'XioohPlanner 网站界面截图',
        },
      ],
      moreLabel: '相关项目与研究',
      more: [
        ['知识图谱与协作问题解决', '2024 年国家级大创项目主持人'],
        ['多模态智能体与人机协同写作', '2025 年国家级大创项目主持人'],
      ],
    },
    journey: {
      title: '学习经历',
      items: [
        {
          id: 'cityu', date: '2026.09 — 2027.06', name: ['香港城市大学'],
          degree: '硕士', faculty: '工程学院', status: '在读',
          program: ['计算机与信息工程'],
          programEn: ['MSc Computer and', 'Information Engineering'],
          image: './assets/cityu-campus.webp', imageAlt: '香港城市大学校园',
        },
        {
          id: 'zjut', date: '2022.09 — 2026.06', name: ['浙江工业大学'],
          degree: '本科', faculty: '教育学院',
          program: ['教育技术学（师范）'],
          focus: ['智能体构建与设计', '人机交互', '数据分析'],
          advisor: '导师：许玮', achievements: ['专业排名第 4', '优秀毕业生'],
          image: './assets/zjut-campus.jpg', imageAlt: '浙江工业大学校园',
        },
      ],
      awards: ['浙江工业大学优秀毕业生', '浙江工业大学二等奖学金', '浙江工业大学创新奖学金', 'NECCS 三等奖', '浙江省大学生金融创新大赛金奖', '全国大学生数学竞赛二等奖', '优秀本科毕业论文', '4 项软件著作权'],
    },
    contact: {
      title: '联系我',
      emailLabel: 'Email',
      emailAltLabel: 'Gmail',
      emailAlt: 'bruce031103@gmail.com',
      basedLabel: '所在地',
      location: '宁波',
      resumeLabel: '简历',
    },
    footer: '© 2026 屠炳豪 Bruce Tu',
    toggle: 'EN',
    ariaToggle: '切换到英文',
  },
  en: {
    nav: [
      ['intro', 'Intro'],
      ['about', 'About'],
      ['experience', 'Experience'],
      ['work', 'Projects'],
      ['education', 'Education'],
      ['research', 'Papers'],
      ['contact', 'Contact'],
    ],
    hero: {
      title: 'Binghao Tu',
      alias: '(Bruce)',
      motto: 'Always be proud of yourself',
      education: [
        ['cityu', 'City University of Hong Kong', 'MSc in Computer and Information Engineering'],
        ['zjut', 'Zhejiang University of Technology', 'Bachelor’s in Educational Technology', 'Outstanding Graduate'],
      ],
      primary: 'View projects',
      secondary: 'View résumé',
      portraitAlt: 'Portrait of Binghao Tu, also known as Bruce',
      location: 'Hangzhou / Ningbo',
    },
    about: {
      title: 'About me',
      body: 'I study how people learn with AI.',
      body2: 'I built two travel tools for visitors to Japan.',
      metrics: [
        { value: 2800, suffix: '+', label: 'Unique visitors' },
        { value: 100, suffix: '+', label: 'Qualified leads' },
        { value: 40, suffix: '%', label: 'Booking rate' },
      ],
      galleryLabel: 'Education, projects, and publications',
      gallery: [
        { label: 'Campus', title: 'City University of Hong Kong', detail: 'MSc in Computer and Information Engineering', image: 'cityu-campus.webp', alt: 'Photograph of the City University of Hong Kong campus', kind: 'photo', url: '#education', link: 'Education' },
        { label: 'Project', title: 'Xiooh Travel', detail: 'Airport transfers in Japan', image: 'xioohtravel.png', alt: 'Homepage screenshot of the live Xiooh Travel website', kind: 'screen', url: 'https://xioohtravel.com/', link: 'Visit website' },
        { label: 'Papers', title: 'ICIC 2026', detail: 'Cognitive overload in LLMs', image: 'conferences/icic-2026.webp', alt: 'Official cover of the ICIC 2026 proceedings, Part VII', kind: 'cover', url: '#paper-icic', link: 'View paper' },
      ],
    },
    experience: {
      title: 'Work experience',
      items: [
        ['xiooh', 'Internship', 'Aug 2023 — Apr 2024', 'Xiooh Travel', 'Product & Customer Service', 'Improved ride services and customer conversion', ['70+ orders/day', '60% upsell rate']],
        ['zhengzhi', 'Internship', 'Apr — May 2025', 'Zhengzhi Intelligent Information Technology', 'Data Annotator', 'Reviewed educational texts and reduced rework by 30%', ['120+ texts', '85%+ pass rate']],
        ['ecnu', 'Research intern', 'Aug 2025', 'East China Normal University', 'School of Intelligent Education', 'Studied K–12 learning and helped design AI agents', ['Learning research', 'Agent design']],
        ['pku', 'Research', 'Feb — Apr 2026', 'Peking University', 'AI collaboration in complex learning', 'Cleaned, analysed and visualised eye-tracking data', ['40 students', '3,500+ records']],
      ],
    },
    work: {
      title: 'Projects',
      visit: 'Visit site',
      cards: [
        {
          id: 'travel',
          title: 'Xiooh Travel',
          subtitle: 'Airport transfers',
          body: 'Designed and built booking and order lookup for trips in Japan.',
          metric: ['150+ orders', '¥120k+ GMV'],
          image: './assets/xioohtravel.png',
          url: 'https://xioohtravel.com/',
          stack: 'Next.js / Supabase',
          alt: 'Xiooh Travel website screenshot',
        },
        {
          id: 'planner',
          title: 'XioohPlanner',
          subtitle: 'AI trip planner',
          body: 'Built a Japan trip planner tailored to budgets and preferences.',
          metric: ['Multi-city routes', 'Trip sharing'],
          image: './assets/xioohplanner.png',
          url: 'https://xioohplanner.vercel.app/',
          stack: 'Vercel / Maps',
          alt: 'XioohPlanner website screenshot',
        },
      ],
      moreLabel: 'Related research',
      more: [
        ['Knowledge graphs for collaborative problem solving', 'Project lead, 2024 National Innovation Program'],
        ['Writing with multimodal AI agents', 'Project lead, 2025 National Innovation Program'],
      ],
    },
    journey: {
      title: 'Learning experience',
      items: [
        {
          id: 'cityu', date: 'Sep 2026 — Jun 2027', name: ['City University', 'of Hong Kong'],
          degree: 'MSc', faculty: 'College of Engineering', status: 'In progress',
          program: ['Computer and', 'Information Engineering'],
          image: './assets/cityu-campus.webp', imageAlt: 'City University of Hong Kong campus',
        },
        {
          id: 'zjut', date: 'Sep 2022 — Jun 2026', name: ['Zhejiang University', 'of Technology'],
          degree: 'Bachelor’s', faculty: 'School of Education',
          program: ['Educational Technology'],
          focus: ['Human–computer interaction', 'AI agent design', 'Data analysis'],
          advisor: 'Advisor: Xu Wei', achievements: ['Ranked 4th', 'Outstanding graduate'],
          image: './assets/zjut-campus.jpg', imageAlt: 'Zhejiang University of Technology campus',
        },
      ],
      awards: ['Outstanding Graduate, ZJUT', 'ZJUT Second-class Scholarship', 'ZJUT Innovation Scholarship', 'NECCS Third Prize', 'Zhejiang Financial Innovation Gold Award', 'National Mathematics Contest Second Prize', 'Outstanding undergraduate thesis', '4 software copyrights'],
    },
    contact: {
      title: 'Contact',
      emailLabel: 'Email',
      emailAltLabel: 'Gmail',
      emailAlt: 'bruce031103@gmail.com',
      basedLabel: 'Based in',
      location: 'Ningbo',
      resumeLabel: 'Résumé',
    },
    footer: '© 2026 Binghao Tu (Bruce)',
    toggle: '中文',
    ariaToggle: 'Switch to Chinese',
  },
};

// Keep the bilingual title, authorship, cover and links together when papers are reordered.
const authorship = {
  first: { zh: '第一作者', en: 'First author' },
  co: { zh: '共同作者', en: 'Co-author' },
};

const publications = [
  {
    id: 'icic', venue: 'ICIC 2026', role: 'first',
    title: 'Do Large Language Models Suffer from Cognitive Overload?',
    image: 'icic-2026.webp',
    alt: { zh: 'ICIC 2026 会议论文集第七卷官方封面', en: 'Official ICIC 2026 proceedings cover, Part VII' },
    url: 'https://link.springer.com/chapter/10.1007/978-981-92-3557-5_2',
    source: 'https://link.springer.com/book/10.1007/978-981-92-3557-5',
  },
  {
    id: 'gccce', venue: 'GCCCE 2025', role: 'first',
    title: 'Gamified Teaching Models for Information Technology under the New Curriculum',
    titleZh: '新课标视域下信息科技课程游戏化教学模式设计与应用',
    award: 'Best Paper Nomination Award',
    image: 'gccce-2025.webp',
    alt: { zh: 'GCCCE 2025 教师论坛论文集官方封面', en: 'Official GCCCE 2025 Teacher Forum proceedings cover' },
    url: 'https://gccce2025.jiangnan.edu.cn/dfiles/18334/doc/pdf/jiaoshi.pdf#page=311',
    source: 'https://gccce2025.jiangnan.edu.cn/dfiles/18334/doc/pdf/jiaoshi.pdf#page=1',
  },
  {
    id: 'emnlp', venue: 'EMNLP 2025', role: 'co',
    title: 'Educator-role Moral and Normative Large Language Models Profiling',
    image: 'emnlp-2025-official-hero.webp',
    alt: { zh: 'EMNLP 2025 官网宣传主视觉：30 周年标识与苏州夜景', en: 'EMNLP 2025 official website hero with the 30th anniversary logo and Suzhou skyline' },
    url: 'https://aclanthology.org/2025.emnlp-main.42/',
    source: 'https://2025.emnlp.org/',
  },
  {
    id: 'citers', venue: 'CITERS 2025', role: 'first',
    title: 'Cultivating Collaborative Problem-Solving Skills in the Era of Human-AI Interaction',
    image: 'citers-2025.webp',
    alt: { zh: 'CITERS 2025 官方会议封面', en: 'Official CITERS 2025 conference cover' },
    url: 'https://citers2025.cite.hku.hk/wp-content/uploads/Conference_Proceedings_of_CITERS_2025.pdf#page=73',
    source: 'https://citers2025.cite.hku.hk/',
  },
];
const publicationTitle = paper => lang === 'zh' && paper.titleZh ? paper.titleZh : paper.title;

// Preprints have no conference artwork or acceptance implied by their presentation.
const preprints = [
  {
    id: '2611.10305',
    title: 'Plug-and-Play Verifier for Decoupling Process Reward in Stabilizing Long-Horizon Agentic Reasoning',
    date: '2026-11-06',
    url: 'https://arxiv.org/abs/2611.10305',
    pdf: 'https://arxiv.org/pdf/2611.10305',
  },
];

let savedLanguage;
try { savedLanguage = localStorage.getItem('bruce-lang'); } catch { /* Storage is optional. */ }
const requestedLanguage = new URLSearchParams(location.search).get('lang');
let lang = ['zh', 'en'].includes(requestedLanguage) ? requestedLanguage : savedLanguage === 'en' ? 'en' : 'zh';
let cleanupView = [];
let galleryIndex = 0;

const app = document.querySelector('#app');
const phrases = (items) => items.map(item => `<span class="text-unit">${item}</span>`).join(' ');

// Keep a meaningful phrase together at the end of prose, even between breakpoints.
function protectLineEndings() {
  const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('zh-CN', { granularity: 'word' }) : null;
  const selectors = [
    'h2', '.hero-motto',
    '.bt-profile-story p', '.gallery-caption h3', '.gallery-caption p',
    '.experience-content h3', '.experience-content strong', '.experience-detail',
    '.project-body > p', '.lab-item h4', '.lab-item p',
    '.publication-copy h3 a',
    '.award-list > li', '.site-footer > span:first-child',
  ].join(',');
  document.querySelectorAll(selectors).forEach(element => {
    if (element.children.length) return;
    const text = element.textContent.trim();
    const chinese = /\p{Script=Han}/u.test(text);
    let tail = chinese ? text.match(/([\p{Script=Han}]{2,4}[^\p{L}\p{N}]*)$/u)?.[0] : text.match(/\S+\s+\S+$/)?.[0];
    if (chinese && segmenter) {
      const words = [...segmenter.segment(text)];
      let count = 0;
      let length = 0;
      for (let index = words.length - 1; index >= 0; index--) {
        if (words[index].isWordLike) {
          count++;
          length += words[index].segment.length;
        }
        if (count >= 2 && length >= 4) {
          tail = text.slice(words[index].index);
          break;
        }
      }
    }
    if (!tail) return;
    const prefix = text.slice(0, -tail.length);
    // Preserve spelling when keeping hyphenated terms together on small screens.
    const unit = phrase => {
      const span = document.createElement('span');
      span.className = 'text-unit';
      span.textContent = phrase;
      return span;
    };
    const parts = prefix.split(/(\b[A-Za-z]+(?:-[A-Za-z]+)+\b)/);
    element.replaceChildren(...parts.map((part, i) => i % 2 ? unit(part) : part), unit(tail));
  });
}

// Leave vertical panning and pinch zoom to the browser.
function onSwipe(surface, moveBy) {
  let start;
  surface.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button, a')) return;
    start = { x: event.clientX, y: event.clientY };
    surface.setPointerCapture(event.pointerId);
  });
  surface.addEventListener('pointerup', event => {
    if (!start || !event.isPrimary) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) moveBy(dx < 0 ? 1 : -1);
  });
  surface.addEventListener('lostpointercapture', () => { start = null; });
}

// Both segmented controls have variable-width labels. Measure only when the
// selected option or its actual layout changes, including after fonts load.
function trackSelection(group) {
  let selected;
  const align = () => {
    if (!selected?.offsetWidth) return;
    group.style.setProperty('--selection-x', `${selected.offsetLeft}px`);
    group.style.setProperty('--selection-width', `${selected.offsetWidth}px`);
  };
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(align);
    observer.observe(group);
    for (const item of group.children) observer.observe(item);
    cleanupView.push(() => observer.disconnect());
  } else {
    window.addEventListener('resize', align);
    cleanupView.push(() => window.removeEventListener('resize', align));
  }
  return item => {
    selected = item;
    align();
  };
}

// Keep reflections local to the control under the pointer. No scroll or
// animation loop is needed, and keyboard and touch users get the same actions.
function setupGlassHighlights() {
  const motion = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  const reflect = event => {
    if (!motion.matches || event.pointerType !== 'mouse') return;
    const control = event.currentTarget;
    const x = Math.round(event.clientX - control.getBoundingClientRect().left);
    control.style.setProperty('--light-x', `${x}px`);
  };
  document.querySelectorAll('.glass-button,.segmented').forEach(control => {
    control.addEventListener('pointermove', reflect, { passive: true });
  });
}

function setupGallery(copy) {
  const gallery = document.querySelector('.interest-gallery');
  const slides = [...gallery.querySelectorAll('.gallery-slide')];
  const selectors = [...gallery.querySelectorAll('[data-gallery-select]')];
  const status = gallery.querySelector('.gallery-status');
  const positionSelection = trackSelection(gallery.querySelector('.gallery-selectors'));
  const show = (index, announce = true) => {
    galleryIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-current', i === galleryIndex);
      slide.setAttribute('aria-hidden', String(i !== galleryIndex));
      slide.inert = i !== galleryIndex;
    });
    selectors.forEach((button, i) => button.setAttribute('aria-pressed', String(i === galleryIndex)));
    positionSelection(selectors[galleryIndex]);
    if (announce) status.textContent = `${galleryIndex + 1} / ${slides.length} · ${copy.gallery[galleryIndex].title}`;
  };
  selectors.forEach((button, i) => button.addEventListener('click', () => {
    button.focus({ preventScroll: true });
    show(i);
  }));
  gallery.querySelector('.gallery-selectors').addEventListener('keydown', event => {
    const target = { ArrowLeft: galleryIndex - 1, ArrowRight: galleryIndex + 1, Home: 0, End: slides.length - 1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    show(target);
    selectors[galleryIndex].focus({ preventScroll: true });
  });
  onSwipe(gallery.querySelector('.gallery-stage'), direction => show(galleryIndex + direction));
  show(galleryIndex, false);
}

function setupActiveNavigation() {
  const header = document.querySelector('.site-header');
  const nav = header.querySelector('.site-nav');
  const links = [...nav.querySelectorAll('a')];
  const positionSelection = trackSelection(nav);
  const menu = document.querySelector('.menu-toggle');
  const currentLabel = menu.querySelector('.menu-current');
  const progress = document.querySelector('.reading-progress');
  const sections = links
    .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);
  let activeId;
  const setActive = (id) => {
    if (activeId === id) return;
    activeId = id;
    links.forEach((link) => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const selected = links.find(link => link.getAttribute('href') === `#${id}`);
    positionSelection(selected);
    const label = selected?.textContent;
    if (label && currentLabel.textContent !== label) {
      currentLabel.textContent = label;
      menu.setAttribute('aria-label', `${lang === 'zh' ? '页面导航：' : 'Page navigation: '}${label}`);
    }
  };
  let frame = 0;
  const update = () => {
    frame = 0;
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    progress.style.transform = `scaleX(${fraction})`;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      setActive(sections.at(-1).id);
      return;
    }
    const threshold = Math.min(150, window.innerHeight * .3);
    const active = sections.filter(section => section.getBoundingClientRect().top <= threshold).at(-1);
    setActive(active?.id || 'intro');
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
  cleanupView.push(() => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    cancelAnimationFrame(frame);
  });
}

function setupCoverPreview() {
  const dialog = document.querySelector('.cover-dialog');
  let selected = 0;
  let trigger;
  const show = index => {
    selected = (index + publications.length) % publications.length;
    const paper = publications[selected];
    dialog.querySelector('h2').textContent = paper.venue;
    const image = dialog.querySelector('img');
    image.src = `./assets/conferences/${paper.image}`;
    image.alt = paper.alt[lang];
    const description = dialog.querySelector('.cover-description');
    description.textContent = publicationTitle(paper);
    description.lang = lang === 'zh' && paper.titleZh ? 'zh-CN' : 'en';
    dialog.querySelector('.cover-count').textContent = `${selected + 1} / ${publications.length}`;
    dialog.querySelector('[data-cover-source]').href = paper.source;
    dialog.querySelector('[data-cover-paper]').href = paper.url;
  };
  document.querySelectorAll('[data-cover-index]').forEach(button => button.addEventListener('click', () => {
    trigger = button;
    show(Number(button.dataset.coverIndex));
    document.documentElement.style.setProperty('--scrollbar-gap', `${window.innerWidth - document.documentElement.clientWidth}px`);
    dialog.showModal();
    dialog.querySelector('.cover-close').focus({ preventScroll: true });
    document.documentElement.classList.add('has-dialog');
  }));
  dialog.querySelectorAll('[data-cover-step]').forEach(button => button.addEventListener('click', () => show(selected + Number(button.dataset.coverStep))));
  onSwipe(dialog.querySelector('.cover-art'), direction => show(selected + direction));
  const handleKey = event => {
    if (!dialog.open || event.metaKey || event.altKey || event.ctrlKey) return;
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(selected + (event.key === 'ArrowRight' ? 1 : -1));
  };
  document.addEventListener('keydown', handleKey);
  cleanupView.push(() => document.removeEventListener('keydown', handleKey));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  const unlockPage = () => {
    document.documentElement.classList.remove('has-dialog');
    document.documentElement.style.removeProperty('--scrollbar-gap');
  };
  dialog.addEventListener('close', () => {
    unlockPage();
    trigger?.focus({ preventScroll: true });
  });
  cleanupView.push(unlockPage);
}

function render() {
  cleanupView.forEach(cleanup => cleanup());
  cleanupView = [];
  const copy = content[lang];
  const resumeLabel = copy.hero.secondary + (lang === 'zh' ? '（中文 PDF，新标签页打开）' : ' (Chinese PDF, opens in a new tab)');
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = 'Binghao Tu';
  app.innerHTML = `
    <div class="site-shell">
      <a class="skip-link" href="#main-content">${lang === 'zh' ? '跳至正文' : 'Skip to content'}</a>
      <div class="reading-progress" aria-hidden="true"></div>
      <header class="site-header">
        <div class="header-inner section-pad">
          <a class="wordmark" href="#intro" aria-label="Bruce · ${copy.nav[0][1]}">Bruce</a>
          <button class="menu-toggle glass-button" type="button" aria-label="${lang === 'zh' ? '页面导航：首页' : 'Page navigation: Intro'}" aria-expanded="false" aria-controls="main-navigation">
            <span class="menu-icon" aria-hidden="true"></span>
            <span class="menu-current">${copy.nav[0][1]}</span>
          </button>
          <nav class="site-nav segmented" id="main-navigation" aria-label="${lang === 'zh' ? '页面导航' : 'Page navigation'}">
            ${copy.nav.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}
          </nav>
          <div class="header-actions">
            <a class="header-github glass-button" href="${githubProfile}" target="_blank" rel="noopener noreferrer" aria-label="GitHub · Bruce-778">${icon(githubIcon)}</a>
            <button class="lang-toggle glass-button" type="button" aria-label="${copy.toggle} · ${copy.ariaToggle}" title="${copy.ariaToggle}">
              ${icon(translateIcon)}${copy.toggle}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabindex="-1">
        <section id="intro">
          <div class="hero section-pad">
            <div class="hero-copy">
              <h1><span>${copy.hero.title}</span> <small>${copy.hero.alias}</small></h1>
              <p class="hero-motto" lang="en">${copy.hero.motto}</p>
              <ul class="hero-education" aria-label="${copy.journey.title}">
                ${copy.hero.education.map(([id, school, degree, distinction]) => `
                  <li>
                    <a href="#school-${id}">
                      <strong>${school}</strong>
                      <span class="hero-qualification">
                        <span>${degree}</span>
                        ${distinction ? `<span class="hero-distinction">${distinction}</span>` : ''}
                      </span>
                    </a>
                  </li>`).join('')}
              </ul>
              <div class="hero-actions">
                <a class="content-link glass-button" href="#work">${icon(projectsIcon)}${copy.hero.primary}</a>
                <a class="content-link glass-button" href="${resumePath}" target="_blank" rel="noopener noreferrer" type="application/pdf" aria-label="${resumeLabel}">${icon(resumeIcon)}${copy.hero.secondary}</a>
              </div>
            </div>
            <figure class="portrait">
              <div class="portrait-crop">
                <img src="./assets/profile.jpg" alt="${copy.hero.portraitAlt}" width="1066" height="1600" fetchpriority="high" />
              </div>
              <figcaption>${icon(locationIcon)}${copy.hero.location}</figcaption>
            </figure>
          </div>
        </section>

        <section class="section-pad bt-profile-section" id="about">
          <div class="bt-profile-layout">
            <div class="bt-profile-story">
              <div class="section-heading"><h2>${copy.about.title}</h2></div>
              <p>${copy.about.body}</p>
              <p>${copy.about.body2}</p>
              <div class="project-highlights">
                <h3><a href="#project-travel">Xiooh Travel</a></h3>
                <dl class="bt-profile-metrics">
                  ${copy.about.metrics.map(({label, value, suffix}) => `
                    <div class="bt-profile-metric">
                      <dt>${label}</dt>
                      <dd>${value.toLocaleString('en-US')}${suffix}</dd>
                    </div>`).join('')}
                </dl>
              </div>
            </div>
            <div class="interest-gallery" role="region" aria-roledescription="${lang === 'zh' ? '图片轮播' : 'carousel'}" aria-label="${copy.about.galleryLabel}">
              <div class="gallery-stage">
                ${copy.about.gallery.map((slide, index) => `
                  <figure class="gallery-slide gallery-${slide.kind}${index === galleryIndex ? ' is-current' : ''}" aria-hidden="${index !== galleryIndex}" ${index !== galleryIndex ? 'inert' : ''}>
                    <div class="gallery-media">
                      <img src="./assets/${slide.image}" alt="${slide.alt}" ${index === galleryIndex ? 'loading="eager"' : 'loading="lazy" fetchpriority="low"'} draggable="false" />
                    </div>
                    <figcaption class="gallery-caption">
                      <div>
                        <h3>${slide.title}</h3>
                        <p>${slide.detail}</p>
                      </div>
                      <a class="text-link" href="${slide.url}" ${slide.url.startsWith('https:') ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="${slide.link}: ${slide.title}">${slide.link}</a>
                    </figcaption>
                  </figure>`).join('')}
              </div>
              <div class="gallery-selectors segmented" role="group" aria-label="${lang === 'zh' ? '选择图片' : 'Choose an image'}">
                ${copy.about.gallery.map((slide, index) => `
                  <button type="button" data-gallery-select="${index}" aria-pressed="${index === galleryIndex}">${slide.label}</button>
                `).join('')}
              </div>
              <span class="gallery-status sr-only" role="status" aria-live="polite" aria-atomic="true"></span>
            </div>
          </div>
        </section>

        <section class="section-pad experience-section" id="experience">
          <div class="section-heading"><h2>${copy.experience.title}</h2></div>
          <div class="experience-list">
            ${copy.experience.items.slice().reverse().map(([id, type, date, place, role, detail, result]) => `
              <article class="experience-item" data-reading-anchor="experience-${id}">
                <div class="experience-meta">
                  <span class="experience-type">${type}</span>
                  <span class="experience-date">${date}</span>
                </div>
                <div class="institution-identity experience-identity">
                  ${universityMark(id)}
                  <div class="experience-content">
                    <h3>${place}</h3>
                    <strong>${role}</strong>
                  </div>
                </div>
                <p class="experience-detail">${detail}</p>
                <ul class="experience-result">${result.map(item => `<li>${item}</li>`).join('')}</ul>
              </article>`).join('')}
          </div>
        </section>

        <section class="work-section" id="work">
          <div class="section-pad work-inner">
            <div class="section-heading"><h2>${copy.work.title}</h2></div>
            <div class="project-grid">
              ${copy.work.cards.map(card => `
                <article class="project-card" id="project-${card.id}" data-reading-anchor="work-${card.id}">
                  <div class="project-image-wrap">
                    <a class="project-image-link" href="${card.url}" target="_blank" rel="noreferrer" aria-label="${copy.work.visit}: ${card.title}">
                      <img src="${card.image}" alt="${card.alt}" loading="lazy" />
                    </a>
                  </div>
                  <div class="project-body">
                    <div class="project-title-row">
                      <div>
                        <h3>${card.title}</h3>
                        <span>${card.subtitle}</span>
                      </div>
                      <a class="content-link glass-button" href="${card.url}" target="_blank" rel="noopener noreferrer" aria-label="${copy.work.visit}: ${card.title}">${copy.work.visit}</a>
                    </div>
                    <p>${card.body}</p>
                    <div class="project-meta">
                      <div class="project-results">${card.metric.map(item => `<span>${item}</span>`).join('')}</div>
                      <span class="project-stack">${card.stack}</span>
                    </div>
                  </div>
                </article>`).join('')}
            </div>
            <div class="lab-grid">
              <h3 class="lab-label">${copy.work.moreLabel}</h3>
              ${copy.work.more.map(([title, text]) => `
                <div class="lab-item">
                  <h4>${title}</h4>
                  <p>${text}</p>
                </div>`).join('')}
            </div>
          </div>
        </section>

        <section class="section-pad journey-section" id="education">
          <div class="section-heading"><h2>${copy.journey.title}</h2></div>
          <div class="education-grid">${copy.journey.items.map(school => `
            <article class="education-card" id="school-${school.id}" data-reading-anchor="education-${school.id}">
              <div class="education-image"><img src="${school.image}" alt="${school.imageAlt}" loading="lazy" /></div>
              <div class="education-copy">
                <div class="education-meta">
                  <div class="institution-identity education-identity">
                    ${universityMark(school.id)}
                    <h3>${phrases(school.name)}</h3>
                  </div>
                  <span class="education-date">${school.date}</span>
                </div>
                <div class="degree-meta">
                  <span>${school.degree}</span>
                  <span>${school.faculty}</span>
                  ${school.status ? `<span class="study-status">${school.status}</span>` : ''}
                </div>
                <p class="education-program">${phrases(school.program)}</p>
                ${school.programEn ? `<p class="education-program-en" lang="en">${phrases(school.programEn)}</p>` : ''}
                ${school.focus ? `
                  <ul class="education-focus">${school.focus.map(item => `<li>${item}</li>`).join('')}</ul>
                  <p class="education-advisor">${school.advisor}</p>
                  <div class="education-achievements">${school.achievements.map(item => `<span>${item}</span>`).join('')}</div>
                ` : ''}
              </div>
            </article>`).join('')}</div>
          <div class="recognition-row">
            <h3>${icon(medalIcon)}${lang === 'zh' ? '荣誉与成果' : 'Honors & awards'}</h3>
            <ul class="award-list">${copy.journey.awards.map(award => `<li>${award}</li>`).join('')}</ul>
          </div>
        </section>

        <section class="section-pad publications-section" id="research">
          <div class="section-heading"><h2>${lang === 'zh' ? '论文发表' : 'Publications'}</h2></div>
          <div class="preprint-list">
            ${preprints.map(paper => `
              <article class="preprint-item" data-reading-anchor="preprint-${paper.id}">
                <div class="publication-copy">
                  <p class="publication-venue">
                    <strong>arXiv</strong>
                    <span>${lang === 'zh' ? '预印本 · 共同作者' : 'Preprint · Co-author'}</span>
                    <time datetime="${paper.date}">${paper.date.replaceAll('-', '.')}</time>
                  </p>
                  <h3 lang="en"><a href="${paper.url}" target="_blank" rel="noopener noreferrer">${paper.title}</a></h3>
                </div>
                <div class="publication-links">
                  <a class="content-link glass-button" href="${paper.pdf}" target="_blank" rel="noopener noreferrer" type="application/pdf">${lang === 'zh' ? '阅读论文' : 'Read paper'}</a>
                  <a class="text-link" href="${paper.url}" target="_blank" rel="noopener noreferrer">${lang === 'zh' ? 'arXiv 摘要' : 'arXiv abstract'}</a>
                </div>
              </article>`).join('')}
          </div>
          <div class="publication-list">
            ${publications.map((paper, index) => {
              const title = publicationTitle(paper);
              return `
                <article class="publication-item" id="paper-${paper.id}" data-reading-anchor="paper-${paper.id}">
                  <button class="publication-image" type="button" data-cover-index="${index}" aria-haspopup="dialog" aria-label="${lang === 'zh' ? '查看会议封面' : 'View conference cover'}: ${paper.venue}">
                    <img src="./assets/conferences/${paper.image}" alt="${paper.alt[lang]}" loading="lazy" />
                    ${icon(zoomIcon)}
                  </button>
                  <div class="publication-copy">
                    <p class="publication-venue"><strong>${paper.venue}</strong><span>${authorship[paper.role][lang]}</span></p>
                    <h3 lang="${/\p{Script=Han}/u.test(title) ? 'zh-CN' : 'en'}"><a href="${paper.url}" target="_blank" rel="noopener noreferrer">${title}</a></h3>
                    ${paper.award ? `<p class="publication-award" lang="en">${icon(medalIcon)}${paper.award}</p>` : ''}
                  </div>
                  <div class="publication-links">
                    <a class="content-link glass-button" href="${paper.url}" target="_blank" rel="noopener noreferrer">${lang === 'zh' ? '阅读论文' : 'Read paper'}<span class="sr-only"> · ${paper.venue}</span></a>
                    <a class="text-link" href="${paper.source}" target="_blank" rel="noopener noreferrer">${lang === 'zh' ? '会议资料' : 'Conference'}<span class="sr-only"> · ${paper.venue}</span></a>
                  </div>
                </article>`;
            }).join('')}
          </div>
          <p class="publication-credits"><a href="https://github.com/Bruce-778/Bruce-778.github.io/blob/main/ASSET_SOURCES.md" target="_blank" rel="noopener noreferrer">${lang === 'zh' ? '图片来源与署名' : 'Image sources & credits'}</a></p>
        </section>

        <section class="section-pad contact-section" id="contact">
          <div class="contact-heading">
            <div class="section-heading"><h2>${copy.contact.title}</h2></div>
            <p class="contact-location">${icon(locationIcon)}<span class="sr-only">${copy.contact.basedLabel}: </span>${copy.contact.location}</p>
          </div>
          <div class="contact-emails">
            ${[[copy.contact.emailLabel, 'tubinghao11103@163.com'], [copy.contact.emailAltLabel, copy.contact.emailAlt]].map(([label, email]) => `
              <div class="contact-email">
                <span class="contact-email-label">${icon(envelopeIcon)}${label}</span>
                <a class="contact-email-address" href="mailto:${email}">${email}</a>
              </div>`).join('')}
          </div>
          <div class="contact-utilities">
            <div class="contact-github">
              <span>${icon(githubIcon)}GitHub</span>
              <a href="${githubProfile}" target="_blank" rel="noopener noreferrer">github.com/Bruce-778</a>
            </div>
            <div class="resume-links" role="group" aria-label="${copy.contact.resumeLabel}">
              <a class="content-link glass-button" href="${resumePath}" target="_blank" rel="noopener noreferrer" type="application/pdf" aria-label="${resumeLabel}">
                ${icon(resumeIcon)}${copy.hero.secondary}
              </a>
              <a class="text-link" href="${resumePath}" download="Binghao-Tu-Resume.pdf">
                ${icon(downloadIcon)}${lang === 'zh' ? '下载 PDF' : 'Download PDF'}
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer class="site-footer"><span>${copy.footer}</span><a href="#intro">${lang === 'zh' ? '回到顶部' : 'Back to top'}</a></footer>
    </div>
    <dialog class="cover-dialog" aria-labelledby="cover-title" aria-describedby="cover-description">
      <div class="cover-panel">
        <div class="cover-heading">
          <h2 id="cover-title"></h2>
          <span class="cover-count" role="status"></span>
          <form method="dialog">
            <button class="cover-close glass-button" aria-label="${lang === 'zh' ? '关闭封面预览' : 'Close cover preview'}">${icon(closeIcon)}</button>
          </form>
        </div>
        <div class="cover-art"><img alt="" draggable="false" /></div>
        <p class="cover-description" id="cover-description"></p>
        <div class="cover-bottom">
          <div class="cover-links">
            <a class="text-link" data-cover-paper target="_blank" rel="noopener noreferrer">${lang === 'zh' ? '阅读论文' : 'Read paper'}</a>
            <a class="text-link" data-cover-source target="_blank" rel="noopener noreferrer">${lang === 'zh' ? '官方来源' : 'Source'}</a>
          </div>
          <div class="cover-controls">
            <button class="glass-button" type="button" data-cover-step="-1" aria-label="${lang === 'zh' ? '上一张封面' : 'Previous cover'}">${icon(previousIcon)}</button>
            <button class="glass-button" type="button" data-cover-step="1" aria-label="${lang === 'zh' ? '下一张封面' : 'Next cover'}">${icon(nextIcon)}</button>
          </div>
        </div>
      </div>
    </dialog>
  `;

  protectLineEndings();
  setupMenu();
  setupGallery(copy.about);
  setupCoverPreview();
  setupActiveNavigation();
  setupGlassHighlights();
  document.querySelector('.lang-toggle').addEventListener('click', switchLanguage);
}

function switchLanguage() {
  // Preserve the reading landmark while the new language reflows.
  const landmarks = [...document.querySelectorAll('main section[id], [data-reading-anchor]')];
  const readingLine = Math.max(100, Math.min(window.innerHeight * .3, 240));
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  const current = landmarks.filter(element => {
    const rect = element.getBoundingClientRect();
    return rect.top <= readingLine && rect.bottom > readingLine;
  }).at(-1) || landmarks[0];
  const key = current.dataset.readingAnchor;
  const previousTop = current.getBoundingClientRect().top;
  const id = current.id;
  lang = lang === 'zh' ? 'en' : 'zh';
  try { localStorage.setItem('bruce-lang', lang); } catch { /* The language switch also works without storage. */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
  // Native scroll anchoring must not compete with the reading-position restore.
  document.documentElement.classList.add('is-switching-language');
  render();
  const replacement = key ? document.querySelector(`[data-reading-anchor="${key}"]`) : document.getElementById(id);
  const restorePosition = () => {
    if (!replacement.isConnected) return;
    const top = atBottom ? document.documentElement.scrollHeight : window.scrollY + replacement.getBoundingClientRect().top - previousTop;
    window.scrollTo({ top, behavior: 'instant' });
  };
  restorePosition();
  requestAnimationFrame(() => {
    restorePosition();
    requestAnimationFrame(() => {
      restorePosition();
      document.documentElement.classList.remove('is-switching-language');
    });
  });
  document.querySelector('.lang-toggle').focus({ preventScroll: true });
}

function setupMenu() {
  const menu = document.querySelector('.menu-toggle');
  const header = document.querySelector('.site-header');
  const setMenu = (open) => {
    menu.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-menu-open', open);
  };
  menu.addEventListener('click', () => {
    menu.focus({ preventScroll: true });
    setMenu(menu.getAttribute('aria-expanded') !== 'true');
  });
  header.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => {
    if (menu.getAttribute('aria-expanded') === 'true') {
      const target = document.querySelector(link.getAttribute('href'));
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
    setMenu(false);
  }));
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
  });
  const closeMenu = event => {
    if (!event.target.closest('.menu-toggle, .site-nav')) setMenu(false);
  };
  const breakpoint = window.matchMedia('(max-width: 820px)');
  const resetMenu = () => setMenu(false);
  breakpoint.addEventListener('change', resetMenu);
  document.addEventListener('click', closeMenu);
  document.addEventListener('focusin', closeMenu);
  cleanupView.push(() => {
    breakpoint.removeEventListener('change', resetMenu);
    document.removeEventListener('click', closeMenu);
    document.removeEventListener('focusin', closeMenu);
  });
}

render();
