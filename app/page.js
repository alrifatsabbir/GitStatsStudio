'use client';

import { useState, useEffect, useMemo } from 'react';

const WIDGET_CATEGORIES = [
  { id: 'all', label: 'All Widgets' },
  { id: 'stats', label: '📊 Stats & Rank' },
  { id: 'code', label: '⚡ Code & Stack' },
  { id: 'activity', label: '📅 Habits & Graph' },
  { id: 'trophy', label: '🏆 Badges & Header' },
];

const CARD_TYPES = [
  { id: 'stats', label: '📊 Profile Stats', category: 'stats', path: '/api/stats', desc: 'Core GitHub activity, commits, PRs, issues, stars' },
  { id: 'rank', label: '🏆 Developer Rank', category: 'stats', path: '/api/rank', desc: 'Weighted S+ to C developer percentile score & ring' },
  { id: 'streak', label: '🔥 Streak Stats', category: 'stats', path: '/api/streak', desc: 'Current streak, longest streak, and milestones' },
  { id: 'top-langs', label: '⚡ Top Languages', category: 'code', path: '/api/top-langs', desc: 'Most used programming languages breakdown' },
  { id: 'tech-stack', label: '🛠️ Tech Stack', category: 'code', path: '/api/tech-stack', desc: 'Categorized icons & skills with badges' },
  { id: 'pin', label: '📌 Pinned Repo', category: 'code', path: '/api/pin', desc: 'Featured single repository card with stars & forks' },
  { id: 'top-repos', label: '⭐ Top Repos', category: 'code', path: '/api/top-repos', desc: 'Ranked list of highest starred repositories' },
  { id: 'habits', label: '☀️ Coding Habits', category: 'activity', path: '/api/habits', desc: 'Diurnal commit hours (Morning to Night Owl)' },
  { id: 'contributions', label: '📅 Contribution Graph', category: 'activity', path: '/api/contributions', desc: '52-week activity heatmap calendar' },
  { id: 'trophies', label: '🥇 Trophy Showcase', category: 'trophy', path: '/api/trophies', desc: 'Tiered milestone trophies for accomplishments' },
  { id: 'achievements', label: '🎖️ Achievements', category: 'trophy', path: '/api/achievements', desc: 'Official GitHub unlocked badge collection' },
  { id: 'typing', label: '⌨️ Typing Banner', category: 'trophy', path: '/api/typing', desc: 'Animated multi-line typewriter header' },
];

const THEME_GROUPS = {
  'Dark & Minimal': [
    { id: 'dracula', label: 'Dracula', colors: ['#ff79c6', '#282a36'] },
    { id: 'tokyonight', label: 'Tokyo Night', colors: ['#7aa2f7', '#1a1b26'] },
    { id: 'nord', label: 'Nord', colors: ['#88c0d0', '#2e3440'] },
    { id: 'one-dark', label: 'One Dark', colors: ['#61afef', '#282c34'] },
    { id: 'rose-pine', label: 'Rosé Pine', colors: ['#ebbcba', '#191724'] },
    { id: 'gruvbox-dark', label: 'Gruvbox', colors: ['#fabd2f', '#282828'] },
    { id: 'moonlight', label: 'Moonlight', colors: ['#c8d3f5', '#191a2a'] },
    { id: 'midnight-blue', label: 'Midnight Blue', colors: ['#60a5fa', '#030712'] },
  ],
  'Cyber & Vibrant': [
    { id: 'cyberpunk', label: 'Cyberpunk', colors: ['#ffe600', '#1a0b2e'] },
    { id: 'synthwave', label: 'Synthwave', colors: ['#f72585', '#1a0933'] },
    { id: 'hyper-neon', label: 'Hyper Neon', colors: ['#4ade80', '#050811'] },
    { id: 'matrix-green', label: 'Matrix', colors: ['#00ff41', '#020b05'] },
    { id: 'aurora', label: 'Aurora Borealis', colors: ['#00f2fe', '#011627'] },
    { id: 'blood-orange', label: 'Blood Orange', colors: ['#fb923c', '#1c0808'] },
    { id: 'cobalt', label: 'Cobalt 2', colors: ['#ffc600', '#002240'] },
    { id: 'monokai', label: 'Monokai Pro', colors: ['#f92672', '#272822'] },
  ],
  'Clean & Light': [
    { id: 'light', label: 'Light Clean', colors: ['#2563eb', '#ffffff'] },
    { id: 'catppuccin-latte', label: 'Catppuccin Latte', colors: ['#8839ef', '#eff1f5'] },
    { id: 'catppuccin-mocha', label: 'Catppuccin Mocha', colors: ['#cba6f7', '#1e1e2e'] },
    { id: 'emerald', label: 'Emerald', colors: ['#34d399', '#041c14'] },
    { id: 'sunset', label: 'Sunset Rose', colors: ['#fb7185', '#1f0a17'] },
    { id: 'glass', label: 'Frosted Glass', colors: ['#38bdf8', '#0f172a'] },
    { id: 'solarized-dark', label: 'Solarized', colors: ['#268bd2', '#002b36'] },
    { id: 'default', label: 'Default Slate', colors: ['#38bdf8', '#071017'] },
  ],
};

const ALL_THEMES = Object.values(THEME_GROUPS).flat();

const STYLES = [
  { id: 'modern', label: 'Modern Cards' },
  { id: 'sleek', label: 'Sleek Horizontal' },
  { id: 'cyber', label: 'Cyber HUD' },
  { id: 'classic', label: 'Classic Grid' },
  { id: 'compact', label: 'Compact Banner' },
];

const FONTS = [
  { id: 'Inter', label: 'Inter Sans' },
  { id: 'JetBrains Mono', label: 'JetBrains Mono' },
  { id: 'Fira Code', label: 'Fira Code' },
  { id: 'Outfit', label: 'Outfit Display' },
];

const SKILL_CATEGORIES = ['All', 'Languages', 'Frontend', 'Backend', 'Database', 'DevOps & Cloud', 'Tools', 'AI & Data'];

const ALL_SKILLS_DATA = [
  { id: 'c', name: 'C', cat: 'Languages' },
  { id: 'cpp', name: 'C++', cat: 'Languages' },
  { id: 'cs', name: 'C#', cat: 'Languages' },
  { id: 'js', name: 'JavaScript', cat: 'Languages' },
  { id: 'ts', name: 'TypeScript', cat: 'Languages' },
  { id: 'py', name: 'Python', cat: 'Languages' },
  { id: 'rust', name: 'Rust', cat: 'Languages' },
  { id: 'go', name: 'Go', cat: 'Languages' },
  { id: 'java', name: 'Java', cat: 'Languages' },
  { id: 'php', name: 'PHP', cat: 'Languages' },
  { id: 'ruby', name: 'Ruby', cat: 'Languages' },
  { id: 'swift', name: 'Swift', cat: 'Languages' },
  { id: 'kotlin', name: 'Kotlin', cat: 'Languages' },
  { id: 'dart', name: 'Dart', cat: 'Languages' },
  { id: 'zig', name: 'Zig', cat: 'Languages' },
  { id: 'react', name: 'React', cat: 'Frontend' },
  { id: 'next', name: 'Next.js', cat: 'Frontend' },
  { id: 'vue', name: 'Vue.js', cat: 'Frontend' },
  { id: 'nuxt', name: 'Nuxt', cat: 'Frontend' },
  { id: 'svelte', name: 'Svelte', cat: 'Frontend' },
  { id: 'tailwind', name: 'Tailwind CSS', cat: 'Frontend' },
  { id: 'html', name: 'HTML5', cat: 'Frontend' },
  { id: 'css', name: 'CSS3', cat: 'Frontend' },
  { id: 'threejs', name: 'Three.js', cat: 'Frontend' },
  { id: 'nodejs', name: 'Node.js', cat: 'Backend' },
  { id: 'express', name: 'Express', cat: 'Backend' },
  { id: 'nestjs', name: 'NestJS', cat: 'Backend' },
  { id: 'fastapi', name: 'FastAPI', cat: 'Backend' },
  { id: 'django', name: 'Django', cat: 'Backend' },
  { id: 'graphql', name: 'GraphQL', cat: 'Backend' },
  { id: 'bun', name: 'Bun', cat: 'Backend' },
  { id: 'postgres', name: 'PostgreSQL', cat: 'Database' },
  { id: 'mongodb', name: 'MongoDB', cat: 'Database' },
  { id: 'mysql', name: 'MySQL', cat: 'Database' },
  { id: 'redis', name: 'Redis', cat: 'Database' },
  { id: 'supabase', name: 'Supabase', cat: 'Database' },
  { id: 'prisma', name: 'Prisma', cat: 'Database' },
  { id: 'docker', name: 'Docker', cat: 'DevOps & Cloud' },
  { id: 'kubernetes', name: 'Kubernetes', cat: 'DevOps & Cloud' },
  { id: 'aws', name: 'AWS', cat: 'DevOps & Cloud' },
  { id: 'gcp', name: 'GCP', cat: 'DevOps & Cloud' },
  { id: 'vercel', name: 'Vercel', cat: 'DevOps & Cloud' },
  { id: 'cloudflare', name: 'Cloudflare', cat: 'DevOps & Cloud' },
  { id: 'linux', name: 'Linux', cat: 'DevOps & Cloud' },
  { id: 'git', name: 'Git', cat: 'Tools' },
  { id: 'github', name: 'GitHub', cat: 'Tools' },
  { id: 'vscode', name: 'VS Code', cat: 'Tools' },
  { id: 'postman', name: 'Postman', cat: 'Tools' },
  { id: 'figma', name: 'Figma', cat: 'Tools' },
  { id: 'pytorch', name: 'PyTorch', cat: 'AI & Data' },
  { id: 'tensorflow', name: 'TensorFlow', cat: 'AI & Data' },
];

const GALLERY_PRESETS = [
  { type: 'rank', theme: 'dracula', style: 'modern', title: 'Dracula Rank Ring' },
  { type: 'habits', theme: 'tokyonight', style: 'modern', title: 'Tokyo Night Diurnal Habits' },
  { type: 'trophies', theme: 'gruvbox-dark', style: 'modern', title: 'Gruvbox Trophy Showcase' },
  { type: 'typing', theme: 'matrix-green', style: 'modern', title: 'Matrix Animated Typing Header' },
  { type: 'stats', theme: 'cyberpunk', style: 'cyber', title: 'Cyberpunk HUD Stats' },
  { type: 'top-langs', theme: 'nord', style: 'sleek', title: 'Nord Sleek Languages' },
  { type: 'contributions', theme: 'emerald', style: 'modern', title: 'Emerald Heatmap Calendar' },
  { type: 'tech-stack', theme: 'catppuccin-mocha', style: 'sleek', title: 'Catppuccin Tech Stack' },
];

const TIMEZONES = [
  { offset: 6, label: 'UTC+6 (Dhaka / Almaty)' },
  { offset: 0, label: 'UTC+0 (London / GMT)' },
  { offset: 1, label: 'UTC+1 (Berlin / Paris)' },
  { offset: 8, label: 'UTC+8 (Singapore / Beijing)' },
  { offset: 9, label: 'UTC+9 (Tokyo / Seoul)' },
  { offset: -5, label: 'UTC-5 (New York / EST)' },
  { offset: -8, label: 'UTC-8 (San Francisco / PST)' },
];

export default function Home() {
  const [studioMode, setStudioMode] = useState('single'); // 'single' | 'composer'
  const [activeWidgetCategory, setActiveWidgetCategory] = useState('all');
  const [username, setUsername] = useState('alrifatsabbir');
  const [cardType, setCardType] = useState('stats');
  const [theme, setTheme] = useState('dracula');
  const [style, setStyle] = useState('modern');
  const [fontFamily, setFontFamily] = useState('Inter');
  const [repo, setRepo] = useState('');
  const [typingLines, setTypingLines] = useState('Building Next-Gen Web Experiences;Full-Stack Engineer & Designer;Open Source Builder');
  const [limit, setLimit] = useState(5);
  const [hideBorder, setHideBorder] = useState(false);
  const [animate, setAnimate] = useState(true);
  const [stageBackdrop, setStageBackdrop] = useState('dark'); // 'dark' | 'light' | 'grid' | 'checker'

  // Sizing & Responsiveness state
  const [customWidth, setCustomWidth] = useState('');
  const [customHeight, setCustomHeight] = useState('');
  const [cardScale, setCardScale] = useState(1);
  const [isResponsive, setIsResponsive] = useState(false);
  const [borderRadius, setBorderRadius] = useState(16);
  const [previewViewport, setPreviewViewport] = useState('full'); // 'full' | 'tablet' | 'mobile'

  // Dedicated Card Options
  // Dedicated Card Options
  const [utcOffset, setUtcOffset] = useState(6);
  const [langLayout, setLangLayout] = useState('compact');
  const [hideLangs, setHideLangs] = useState('');
  const [repoSort, setRepoSort] = useState('stars');
  const [trophyColumns, setTrophyColumns] = useState(6);
  const [techCols, setTechCols] = useState('auto');
  const [achievementsLimit, setAchievementsLimit] = useState(0);
  const [achievementsCols, setAchievementsCols] = useState(4);

  // Tech stack state
  const [selectedSkills, setSelectedSkills] = useState([
    'c', 'cpp', 'js', 'ts', 'py', 'rust', 'react', 'next', 'tailwind', 'nodejs', 'git', 'github', 'vscode', 'vercel',
  ]);
  const [skillSearch, setSkillSearch] = useState('');
  const [skillCategory, setSkillCategory] = useState('All');

  // Custom colors override
  const [useCustomColors, setUseCustomColors] = useState(false);
  const [customBg, setCustomBg] = useState('#0f172a');
  const [customTitle, setCustomTitle] = useState('#38bdf8');
  const [customText, setCustomText] = useState('#f8fafc');
  const [customAccent, setCustomAccent] = useState('#818cf8');

  // Export state
  const [mounted, setMounted] = useState(false);
  const [codeType, setCodeType] = useState('markdown');
  const [copied, setCopied] = useState(false);
  const [cliCopied, setCliCopied] = useState(false);
  const [composerCopied, setComposerCopied] = useState(false);
  const [origin, setOrigin] = useState('https://gitstats-studio.vercel.app');
  const [navOpen, setNavOpen] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(true);

  // Composer state
  const [composerItems, setComposerItems] = useState([
    { id: 'typing', enabled: true },
    { id: 'rank', enabled: true },
    { id: 'stats', enabled: true },
    { id: 'streak', enabled: true },
    { id: 'top-langs', enabled: true },
    { id: 'habits', enabled: true },
    { id: 'tech-stack', enabled: true },
  ]);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
    }
  }, []);

  const filteredWidgets = useMemo(() => {
    if (activeWidgetCategory === 'all') return CARD_TYPES;
    return CARD_TYPES.filter((w) => w.category === activeWidgetCategory);
  }, [activeWidgetCategory]);

  const filteredSkills = useMemo(() => {
    return ALL_SKILLS_DATA.filter((s) => {
      const matchCat = skillCategory === 'All' || s.cat === skillCategory;
      const matchSearch = s.name.toLowerCase().includes(skillSearch.toLowerCase()) || s.id.toLowerCase().includes(skillSearch.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [skillCategory, skillSearch]);

  const toggleSkill = (id) => {
    if (selectedSkills.includes(id)) {
      if (selectedSkills.length > 1) {
        setSelectedSkills(selectedSkills.filter((s) => s !== id));
      }
    } else {
      setSelectedSkills([...selectedSkills, id]);
    }
  };

  // Robust object-based URL builder (completely eliminates positional parameter bugs)
  const buildCardUrl = (overrides = {}) => {
    const opts = {
      type: cardType,
      theme: theme,
      style: style,
      font: fontFamily,
      repo: repo,
      limit: limit,
      hideBorder: hideBorder,
      animate: animate,
      username: username,
      skills: selectedSkills,
      lines: typingLines,
      useCustom: useCustomColors,
      customBg: customBg,
      customTitle: customTitle,
      customText: customText,
      customAccent: customAccent,
      utcOffset: utcOffset,
      langLayout: langLayout,
      hideLangs: hideLangs,
      repoSort: repoSort,
      trophyColumns: trophyColumns,
      customWidth: customWidth,
      customHeight: customHeight,
      cardScale: cardScale,
      isResponsive: isResponsive,
      borderRadius: borderRadius,
      techCols: techCols,
      achievementsLimit: achievementsLimit,
      achievementsCols: achievementsCols,
      ...overrides,
    };

    const activeType = CARD_TYPES.find((c) => c.id === opts.type) || CARD_TYPES[0];
    const params = new URLSearchParams();

    if (opts.type !== 'tech-stack' && opts.type !== 'typing') {
      params.set('username', opts.username || 'alrifatsabbir');
    }
    if (opts.theme && opts.theme !== 'default' && !opts.useCustom) {
      params.set('theme', opts.theme);
    }
    if (opts.style && opts.style !== 'classic') {
      params.set('style', opts.style);
    }
    if (opts.font && opts.font !== 'Inter') {
      params.set('font_family', opts.font);
    }
    if (opts.hideBorder) {
      params.set('hide_border', 'true');
    }
    if (opts.animate) {
      params.set('animate', 'true');
    }

    // Dimension & Responsive options
    if (opts.customWidth) {
      params.set('width', String(opts.customWidth));
    }
    if (opts.customHeight) {
      params.set('height', String(opts.customHeight));
    }
    if (opts.cardScale && Number(opts.cardScale) !== 1) {
      params.set('scale', String(opts.cardScale));
    }
    if (opts.isResponsive) {
      params.set('responsive', 'true');
    }
    if (opts.borderRadius !== undefined && opts.borderRadius !== null && Number(opts.borderRadius) !== 16) {
      params.set('border_radius', String(opts.borderRadius));
    }

    // Context-specific options
    if (opts.type === 'pin' && opts.repo) {
      params.set('repo', opts.repo);
    }
    if (opts.type === 'typing' && opts.lines) {
      params.set('lines', opts.lines);
    }
    if (opts.type === 'top-repos') {
      params.set('limit', String(opts.limit || 5));
      if (opts.repoSort) params.set('sort', opts.repoSort);
    }
    if (opts.type === 'top-langs') {
      params.set('limit', String(opts.limit || 5));
      if (opts.langLayout && opts.langLayout !== 'compact') params.set('layout', opts.langLayout);
      if (opts.hideLangs) params.set('hide', opts.hideLangs);
    }
    if (opts.type === 'habits' && opts.utcOffset !== undefined) {
      params.set('utc_offset', String(opts.utcOffset));
    }
    if (opts.type === 'trophies' && opts.trophyColumns) {
      params.set('column', String(opts.trophyColumns));
    }
    if (opts.type === 'tech-stack') {
      params.set('i', (opts.skills || []).join(','));
      if (opts.techCols && opts.techCols !== 'auto') {
        params.set('per_line', String(opts.techCols));
      }
    }
    if (opts.type === 'achievements') {
      if (opts.achievementsLimit && Number(opts.achievementsLimit) > 0) {
        params.set('limit', String(opts.achievementsLimit));
      }
      if (opts.achievementsCols && Number(opts.achievementsCols) !== 4) {
        params.set('cols', String(opts.achievementsCols));
      }
    }

    if (opts.useCustom) {
      if (opts.customBg) params.set('bg_color', opts.customBg.replace('#', ''));
      if (opts.customTitle) params.set('title_color', opts.customTitle.replace('#', ''));
      if (opts.customText) params.set('text_color', opts.customText.replace('#', ''));
      if (opts.customAccent) params.set('accent_color', opts.customAccent.replace('#', ''));
    }

    return `${activeType.path}?${params.toString()}`;
  };

  const currentUrl = buildCardUrl();
  const previewKey = `${cardType}-${theme}-${style}-${limit}-${hideBorder}-${animate}-${selectedSkills.join(',')}-${username}-${repo}-${fontFamily}-${useCustomColors ? customBg + customTitle + customText + customAccent : ''}-${utcOffset}-${langLayout}-${hideLangs}-${repoSort}-${trophyColumns}-${typingLines}-${customWidth}-${customHeight}-${cardScale}-${isResponsive}-${borderRadius}-${previewViewport}-${techCols}-${achievementsLimit}-${achievementsCols}`;

  const getExportCode = () => {
    const baseOrigin = origin || 'http://localhost:3000';
    const fullUrl = `${baseOrigin}${currentUrl}`;

    if (codeType === 'markdown') {
      return `![${cardType.toUpperCase()} Card](${fullUrl})`;
    }
    if (codeType === 'html') {
      return `<img src="${fullUrl}" alt="GitHub ${cardType}" />`;
    }
    if (codeType === 'next') {
      return `<Image src="${fullUrl}" alt="GitHub ${cardType}" width={540} height={200} unoptimized />`;
    }
    return fullUrl;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getExportCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCliCopy = () => {
    navigator.clipboard.writeText('npx skills add alrifatsabbir/GitStatsStudio');
    setCliCopied(true);
    setTimeout(() => setCliCopied(false), 2500);
  };

  const downloadCard = async (format = 'svg') => {
    const baseOrigin = origin || 'http://localhost:3000';
    const fullUrl = `${baseOrigin}${currentUrl}`;

    try {
      const res = await fetch(fullUrl);
      const svgText = await res.text();

      if (format === 'svg') {
        const blob = new Blob([svgText], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `gitstats-${cardType}-${theme}.svg`;
        a.click();
        URL.revokeObjectURL(url);
      } else {
        const img = new Image();
        const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
        const URLObj = window.URL || window.webkitURL || window;
        const blobURL = URLObj.createObjectURL(svgBlob);

        img.onload = () => {
          const canvas = document.createElement('canvas');
          const scale = 2;
          canvas.width = (img.width || 540) * scale;
          canvas.height = (img.height || 200) * scale;
          const ctx = canvas.getContext('2d');
          ctx.scale(scale, scale);
          ctx.drawImage(img, 0, 0);

          canvas.toBlob((blob) => {
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `gitstats-${cardType}-${theme}@2x.png`;
            a.click();
            URLObj.revokeObjectURL(blobURL);
          }, 'image/png');
        };
        img.src = blobURL;
      }
    } catch (e) {
      console.error('Download error:', e);
    }
  };

  // Fixed Preset Loader (reliably switches mode and scrolls cleanly)
  const loadPreset = (item) => {
    setStudioMode('single');
    setCardType(item.type);
    setTheme(item.theme);
    setStyle(item.style);
    setUseCustomColors(false);
    const builderEl = document.getElementById('studio-builder');
    if (builderEl) {
      const yOffset = -90;
      const y = builderEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const getFullReadmeMarkdown = () => {
    const baseOrigin = origin || 'http://localhost:3000';
    let md = `## 🌟 GitHub Profile Overview\n\n`;

    composerItems.filter((c) => c.enabled).forEach((c) => {
      const cardUrl = `${baseOrigin}${buildCardUrl({ type: c.id })}`;
      md += `[![${c.id}](${cardUrl})](https://github.com/${username})\n\n`;
    });

    return md.trim();
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip text-[#0a0a0a]">
      {/* FLOATING FROSTED NAV */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6 lg:top-5 lg:px-8">
        <nav className="relative mx-auto flex max-w-7xl items-center justify-between gap-3">
          {/* LOGO BADGE */}
          <a
            href="/"
            className="group pointer-events-auto relative inline-flex shrink-0 items-center gap-2.5 overflow-hidden rounded-2xl border border-neutral-200/80 bg-white/85 px-2.5 py-1.5 pr-4 shadow-[0_6px_18px_-6px_rgba(15,15,15,0.14),0_1px_2px_rgba(0,0,0,0.04)] backdrop-blur-md transition-all duration-300 hover:border-neutral-300 hover:bg-white active:scale-[0.98]"
          >
            <div className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg bg-[#0a0a0a] ring-1 ring-black/10 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-6">
              <img src="/gitstats-logo.svg" alt="GitStats Logo" className="h-6 w-6 object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="text-[14px] font-bold tracking-tight text-neutral-900 leading-none">GitStats</span>
              <span className="text-[10px] font-mono font-medium text-[#ff6b00]">Studio</span>
            </div>
          </a>

          {/* STUDIO MODE SWITCHER PILL */}
          <div className="pointer-events-auto hidden items-center gap-1.5 rounded-full border border-neutral-200/80 bg-white/85 p-1.5 shadow-[0_6px_18px_-6px_rgba(15,15,15,0.12)] backdrop-blur-md md:inline-flex">
            <button
              type="button"
              className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold tracking-tight transition-all duration-300 ${
                studioMode === 'single'
                  ? 'bg-[#0a0a0a] text-white shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/80'
              }`}
              onClick={() => setStudioMode('single')}
            >
              <span>🎨 Card Studio</span>
            </button>
            <button
              type="button"
              className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold tracking-tight transition-all duration-300 ${
                studioMode === 'composer'
                  ? 'bg-[#0a0a0a] text-white shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/80'
              }`}
              onClick={() => setStudioMode('composer')}
            >
              <span>✨ README Composer</span>
            </button>
          </div>

          {/* RIGHT ACTIONS & GITHUB PILL */}
          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white/85 p-1.5 shadow-[0_6px_18px_-6px_rgba(15,15,15,0.12)] backdrop-blur-md">
            <a
              href="#gallery"
              className="hidden rounded-full px-3.5 py-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:text-neutral-900 sm:inline-flex"
            >
              Presets
            </a>
            <a
              href="#api-docs"
              className="hidden rounded-full px-3.5 py-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:text-neutral-900 sm:inline-flex"
            >
              API Docs
            </a>
            <a
              href="https://github.com/alrifatsabbir/GitStatsStudio"
              target="_blank"
              rel="noreferrer"
              className="group/gh relative inline-flex h-8 items-center gap-1.5 overflow-hidden rounded-full bg-[#0a0a0a] px-3 text-[12px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-300 hover:bg-[#151515] active:scale-[0.97]"
            >
              <div className="sheen-layer" />
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-.99-.02-1.94-3.2.69-3.88-1.54-3.88-1.54-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.27-5.24-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.17a10.93 10.93 0 0 1 5.74 0c2.19-1.48 3.15-1.17 3.15-1.17.62 1.59.23 2.76.11 3.05.74.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.36-5.25 5.65.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <span>Star</span>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" className="text-amber-300 transition-transform duration-300 group-hover/gh:scale-125 group-hover/gh:rotate-12">
                <path d="M12 2.5l2.95 6.27 6.55.71-4.93 4.45 1.43 6.57L12 17.27l-5.99 3.23 1.43-6.57L2.5 9.48l6.55-.71L12 2.5Z" />
              </svg>
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-neutral-700 hover:bg-neutral-100 md:hidden"
              onClick={() => setNavOpen(!navOpen)}
              aria-label="Toggle navigation"
            >
              {navOpen ? '✕' : '☰'}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {navOpen && (
          <div className="pointer-events-auto mx-auto mt-2 max-w-sm rounded-2xl border border-neutral-200 bg-white/95 p-3 shadow-elevated-card backdrop-blur-md md:hidden">
            <div className="flex flex-col gap-2">
              <button
                type="button"
                className={`rounded-xl px-3 py-2 text-left text-xs font-bold ${studioMode === 'single' ? 'bg-neutral-900 text-white' : 'text-neutral-700'}`}
                onClick={() => { setStudioMode('single'); setNavOpen(false); }}
              >
                🎨 Card Studio
              </button>
              <button
                type="button"
                className={`rounded-xl px-3 py-2 text-left text-xs font-bold ${studioMode === 'composer' ? 'bg-neutral-900 text-white' : 'text-neutral-700'}`}
                onClick={() => { setStudioMode('composer'); setNavOpen(false); }}
              >
                ✨ Full README Composer
              </button>
              <a href="#gallery" onClick={() => setNavOpen(false)} className="rounded-xl px-3 py-2 text-xs font-semibold text-neutral-600 hover:bg-neutral-100">
                Design Presets
              </a>
              <a href="#api-docs" onClick={() => setNavOpen(false)} className="rounded-xl px-3 py-2 text-xs font-semibold text-neutral-600 hover:bg-neutral-100">
                API Reference
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 pt-28 pb-14 text-center sm:px-6 sm:pt-36 sm:pb-20 lg:pt-40">
        <div className="pointer-events-none absolute -top-10 z-0 h-64 w-64 rounded-full bg-[#ff6b00]/[0.08] blur-3xl" />

        {/* Badge */}
        <div className="relative z-10 mb-5 inline-flex items-center gap-2 rounded-full border border-[#ff6b00]/30 bg-[#ff6b00]/[0.08] px-3.5 py-1.5 text-[12px] font-semibold text-[#cc5400] transition-all hover:bg-[#ff6b00]/[0.12] sm:text-[13px]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#ff6b00]/70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff6b00]" />
          </span>
          <span>Next.js 15 & Taste Skill Engine Activated</span>
        </div>

        {/* Headline */}
        <h1 className="relative z-10 text-4xl font-semibold tracking-tight text-[#0a0a0a] sm:text-6xl lg:text-7xl lg:leading-[0.98]">
          GitStats Studio
        </h1>

        {/* Subtitle */}
        <p className="relative z-10 mt-4 max-w-2xl font-display text-xl font-normal tracking-tight text-neutral-800 sm:mt-5 sm:text-3xl">
          Craft High-Agency GitHub Profile & README Stat Cards
        </p>

        {/* Tagline */}
        <p className="relative z-10 mt-2 text-sm font-semibold tracking-tight text-[#ff6b00] sm:text-base">
          Less generic slop, designs that pop.
        </p>

        {/* Copy */}
        <p className="relative z-10 mt-4 max-w-xl text-xs leading-relaxed text-neutral-600 sm:mt-5 sm:text-sm md:text-base">
          Dynamic SVG stat cards, developer rank rings, diurnal coding habits, 52-week activity calendars, categorized tech stack badges, and animated typing headers.
        </p>

        {/* Action Buttons */}
        <div className="relative z-10 mt-8 flex w-full max-w-md flex-col gap-3.5 sm:flex-row">
          <a
            href="#studio-builder"
            className="taste-btn-obsidian flex-1 py-3.5 text-sm font-semibold"
            onClick={() => setStudioMode('single')}
          >
            <div className="sheen-layer" />
            <span>Launch Card Studio</span>
            <span className="text-xs font-bold text-[#ff6b00]">→</span>
          </a>
          <a
            href="#studio-builder"
            className="taste-btn-outline flex-1 py-3.5 text-sm font-semibold"
            onClick={() => setStudioMode('composer')}
          >
            <span>✨ README Composer</span>
          </a>
        </div>
      </section>

      {/* MAIN STUDIO BUILDER */}
      <main id="studio-builder" className="relative z-10 mx-auto mb-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {studioMode === 'single' ? (
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start w-full">
            {/* CONTROLS BENTO COLUMN */}
            <div className="w-full lg:w-[480px] lg:shrink-0 flex flex-col gap-6 min-w-0">
              {/* PRIMARY CONFIGURATION CARD */}
              <div className="taste-card flex flex-col gap-5">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                  <div>
                    <h2 className="text-base font-bold text-neutral-900">Card Studio Controls</h2>
                    <p className="text-xs text-neutral-500">Select widget, configure metrics, and refine aesthetics.</p>
                  </div>
                  <span className="rounded-full bg-[#ff6b00]/10 px-2.5 py-1 text-[11px] font-mono font-bold text-[#cc5400]">
                    v3.0 SVG
                  </span>
                </div>

                {/* USERNAME INPUT */}
                {cardType !== 'tech-stack' && cardType !== 'typing' && (
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500" htmlFor="user-input">
                      GitHub Username
                    </label>
                    <div className="relative">
                      <input
                        id="user-input"
                        type="text"
                        className="taste-input pl-8 font-medium text-sm"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="e.g. alrifatsabbir"
                      />
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-neutral-400">@</span>
                    </div>
                  </div>
                )}

                {/* WIDGET CATEGORIES TABS */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Card Widget ({CARD_TYPES.length})
                    </label>
                  </div>

                  {/* Category Pills */}
                  <div className="mb-2.5 flex gap-1 overflow-x-auto pb-1">
                    {WIDGET_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all ${
                          activeWidgetCategory === cat.id
                            ? 'bg-[#0a0a0a] text-white shadow-sm'
                            : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                        }`}
                        onClick={() => setActiveWidgetCategory(cat.id)}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  {/* Widget Selector Buttons */}
                  <div className="grid grid-cols-2 gap-1.5">
                    {filteredWidgets.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        className={`taste-tab-btn text-left truncate ${cardType === t.id ? 'active' : ''}`}
                        onClick={() => setCardType(t.id)}
                      >
                        <div className="truncate font-semibold">{t.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* DEDICATED CONTEXTUAL CARD CONTROLS */}
                <div className="rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-4">
                  <div className="mb-3 flex items-center gap-2 border-b border-neutral-200/60 pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                      ⚙️ {CARD_TYPES.find((c) => c.id === cardType)?.label} Settings
                    </span>
                  </div>

                  {/* 1. TOP-LANGS CONTROLS */}
                  {cardType === 'top-langs' && (
                    <div className="flex flex-col gap-3">
                      <div>
                        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-neutral-700">
                          <span>Language Limit:</span>
                          <span className="font-mono text-[#ff6b00] font-bold">{limit} languages</span>
                        </div>
                        <div className="flex gap-1.5">
                          {[3, 5, 6, 8, 10].map((num) => (
                            <button
                              key={num}
                              type="button"
                              className={`flex-1 rounded-lg border py-1 text-xs font-bold transition-all ${
                                limit === num ? 'bg-[#0a0a0a] text-white border-black' : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                              }`}
                              onClick={() => setLimit(num)}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold text-neutral-700">
                          Hide Specific Languages (e.g. html,css)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. html,css,scss"
                          className="taste-input py-1.5 text-xs"
                          value={hideLangs}
                          onChange={(e) => setHideLangs(e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {/* 2. HABITS CONTROLS */}
                  {cardType === 'habits' && (
                    <div className="flex flex-col gap-2.5">
                      <label className="text-xs font-semibold text-neutral-700">Timezone Offset (Diurnal Hours):</label>
                      <select
                        className="taste-input cursor-pointer py-2 text-xs font-medium"
                        value={utcOffset}
                        onChange={(e) => setUtcOffset(parseInt(e.target.value, 10))}
                      >
                        {TIMEZONES.map((tz) => (
                          <option key={tz.offset} value={tz.offset}>
                            {tz.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* 3. TROPHIES CONTROLS */}
                  {cardType === 'trophies' && (
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-neutral-700">
                        <span>Trophy Display Columns:</span>
                        <span className="font-mono text-[#ff6b00] font-bold">{trophyColumns} per row</span>
                      </div>
                      <div className="flex gap-1.5">
                        {[3, 4, 6, 8].map((cols) => (
                          <button
                            key={cols}
                            type="button"
                            className={`flex-1 rounded-lg border py-1.5 text-xs font-bold transition-all ${
                              trophyColumns === cols ? 'bg-[#0a0a0a] text-white border-black' : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                            }`}
                            onClick={() => setTrophyColumns(cols)}
                          >
                            {cols} cols
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 4. PINNED REPO CONTROLS */}
                  {cardType === 'pin' && (
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-neutral-700">Repository Name to Feature:</label>
                      <input
                        type="text"
                        className="taste-input text-xs"
                        value={repo}
                        onChange={(e) => setRepo(e.target.value)}
                        placeholder="e.g. GitStatsStudio"
                      />
                      <span className="text-[11px] text-neutral-500">Fetches repo stars, language tags, forks, and live description.</span>
                    </div>
                  )}

                  {/* 5. TOP REPOS CONTROLS */}
                  {cardType === 'top-repos' && (
                    <div className="flex flex-col gap-3">
                      <div>
                        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-neutral-700">
                          <span>Top Repos Count:</span>
                          <span className="font-mono text-[#ff6b00] font-bold">{limit} repos</span>
                        </div>
                        <div className="flex gap-1.5">
                          {[3, 4, 5, 6, 8].map((num) => (
                            <button
                              key={num}
                              type="button"
                              className={`flex-1 rounded-lg border py-1 text-xs font-bold transition-all ${
                                limit === num ? 'bg-[#0a0a0a] text-white border-black' : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                              }`}
                              onClick={() => setLimit(num)}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold text-neutral-700">Sort Metric:</label>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            className={`flex-1 rounded-lg border py-1.5 text-xs font-bold transition-all ${
                              repoSort === 'stars' ? 'bg-[#0a0a0a] text-white border-black' : 'bg-white text-neutral-700 border-neutral-200'
                            }`}
                            onClick={() => setRepoSort('stars')}
                          >
                            ⭐ Most Starred
                          </button>
                          <button
                            type="button"
                            className={`flex-1 rounded-lg border py-1.5 text-xs font-bold transition-all ${
                              repoSort === 'forks' ? 'bg-[#0a0a0a] text-white border-black' : 'bg-white text-neutral-700 border-neutral-200'
                            }`}
                            onClick={() => setRepoSort('forks')}
                          >
                            🍴 Most Forked
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 6. TYPING BANNER CONTROLS */}
                  {cardType === 'typing' && (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-neutral-700">
                          Terminal Phrases (One per line or semicolon-separated):
                        </label>
                        <span className="font-mono text-[11px] font-bold text-[#ff6b00]">
                          {typingLines.split(/[;\n\r]+/).filter(Boolean).length} lines
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        placeholder="Building Next-Gen Web Experiences&#10;Full-Stack Engineer & Designer&#10;Open Source Builder"
                        className="taste-input font-mono text-xs"
                        value={typingLines}
                        onChange={(e) => setTypingLines(e.target.value)}
                      />
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="text-[10px] font-bold text-neutral-400">Quick Presets:</span>
                        <button
                          type="button"
                          className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 border border-neutral-200 hover:bg-neutral-100"
                          onClick={() => setTypingLines('Building Next-Gen Web Experiences;Full-Stack Engineer & Designer;Open Source Builder')}
                        >
                          3-Line Builder
                        </button>
                        <button
                          type="button"
                          className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 border border-neutral-200 hover:bg-neutral-100"
                          onClick={() => setTypingLines('Full-Stack Engineer;TypeScript & React Artisan;Go & Rust Explorer;Open Source Contributor')}
                        >
                          4-Line Polyglot
                        </button>
                        <button
                          type="button"
                          className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 border border-neutral-200 hover:bg-neutral-100"
                          onClick={() => setTypingLines('AI & Data Scientist;PyTorch & Python Researcher;Large Language Models & Agents')}
                        >
                          AI Scientist
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 7. TECH STACK CONTROLS */}
                  {cardType === 'tech-stack' && (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-neutral-800">
                          Active Badges ({selectedSkills.length} selected):
                        </span>
                        <button
                          type="button"
                          className="text-[11px] font-semibold text-[#ff6b00] hover:underline"
                          onClick={() => setSelectedSkills(['c', 'cpp', 'js', 'ts', 'py', 'rust', 'react', 'next', 'tailwind', 'nodejs', 'git', 'github', 'vscode', 'vercel'])}
                        >
                          Reset Defaults
                        </button>
                      </div>

                      {/* Icons per row / Line Wrap Control */}
                      <div>
                        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-neutral-700">
                          <span>Items Per Row (Auto-Wrapping):</span>
                          <span className="font-mono text-[#ff6b00] font-bold">
                            {techCols === 'auto' ? 'Auto Adaptive' : `${techCols} per line`}
                          </span>
                        </div>
                        <div className="flex gap-1.5">
                          {['auto', '4', '5', '6', '7', '8', '10'].map((val) => (
                            <button
                              key={val}
                              type="button"
                              className={`flex-1 rounded-lg border py-1 text-[11px] font-bold transition-all ${
                                techCols === val
                                  ? 'bg-[#0a0a0a] text-white border-black shadow-sm'
                                  : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                              }`}
                              onClick={() => setTechCols(val)}
                            >
                              {val === 'auto' ? 'Auto' : val}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Quick Tech Bundles */}
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Quick Tech Bundles:</span>
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 border border-neutral-200 hover:bg-neutral-100"
                            onClick={() => setSelectedSkills(['js', 'ts', 'react', 'next', 'tailwind', 'nodejs', 'postgres', 'docker', 'git', 'github', 'vscode', 'vercel'])}
                          >
                            ⚡ Full-Stack
                          </button>
                          <button
                            type="button"
                            className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 border border-neutral-200 hover:bg-neutral-100"
                            onClick={() => setSelectedSkills(['html', 'css', 'js', 'ts', 'react', 'next', 'vue', 'tailwind', 'figma', 'vite'])}
                          >
                            🎨 Frontend
                          </button>
                          <button
                            type="button"
                            className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 border border-neutral-200 hover:bg-neutral-100"
                            onClick={() => setSelectedSkills(['nodejs', 'express', 'nestjs', 'python', 'fastapi', 'django', 'go', 'postgres', 'redis', 'docker'])}
                          >
                            🚀 Backend
                          </button>
                          <button
                            type="button"
                            className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 border border-neutral-200 hover:bg-neutral-100"
                            onClick={() => setSelectedSkills(['docker', 'kubernetes', 'aws', 'gcp', 'linux', 'nginx', 'git', 'github', 'cloudflare', 'vercel'])}
                          >
                            ☁️ DevOps
                          </button>
                          <button
                            type="button"
                            className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 border border-neutral-200 hover:bg-neutral-100"
                            onClick={() => setSelectedSkills(['python', 'pytorch', 'tensorflow', 'postgres', 'docker', 'git', 'linux'])}
                          >
                            🤖 AI & ML
                          </button>
                        </div>
                      </div>

                      {/* Filter category pills */}
                      <div className="flex gap-1 overflow-x-auto pb-1">
                        {SKILL_CATEGORIES.map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold transition-all ${
                              skillCategory === cat ? 'bg-[#0a0a0a] text-white' : 'bg-white text-neutral-600 border border-neutral-200'
                            }`}
                            onClick={() => setSkillCategory(cat)}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>

                      <input
                        type="text"
                        placeholder="Search skill badges..."
                        className="taste-input py-1 text-xs"
                        value={skillSearch}
                        onChange={(e) => setSkillSearch(e.target.value)}
                      />

                      <div className="flex max-h-[160px] flex-wrap gap-1.5 overflow-y-auto rounded-xl border border-neutral-200 bg-white p-2">
                        {filteredSkills.map((sk) => {
                          const isSel = selectedSkills.includes(sk.id);
                          return (
                            <button
                              key={sk.id}
                              type="button"
                              className={`taste-chip ${isSel ? 'selected' : ''}`}
                              onClick={() => toggleSkill(sk.id)}
                            >
                              <span>{isSel ? '✓' : '+'}</span>
                              <span>{sk.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 8. ACHIEVEMENTS CONTROLS */}
                  {cardType === 'achievements' && (
                    <div className="flex flex-col gap-3">
                      <div className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-2.5 text-xs text-amber-900 leading-relaxed">
                        <span className="font-bold">🎖️ Real GitHub Multi-Tier Achievements:</span>
                        <div className="mt-1 text-[11px] text-amber-800">
                          Automatically extracts your real GitHub badges with their exact unlocked stage tiers (e.g. <span className="font-bold text-amber-900">Gold x4</span>, <span className="font-bold text-slate-700">Silver x3</span>, <span className="font-bold text-amber-700">Bronze x2</span>, or Base Tier).
                        </div>
                      </div>

                      <div>
                        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-neutral-700">
                          <span>Max Badges Displayed:</span>
                          <span className="font-mono text-[#ff6b00] font-bold">
                            {achievementsLimit === 0 ? 'All Unlocked' : `${achievementsLimit} badges`}
                          </span>
                        </div>
                        <div className="flex gap-1.5">
                          {[
                            { val: 0, label: 'All' },
                            { val: 4, label: '4 (Compact)' },
                            { val: 6, label: '6' },
                            { val: 8, label: '8' },
                            { val: 12, label: '12' },
                          ].map((item) => (
                            <button
                              key={item.val}
                              type="button"
                              className={`flex-1 rounded-lg border py-1 text-xs font-bold transition-all ${
                                achievementsLimit === item.val
                                  ? 'bg-[#0a0a0a] text-white border-black shadow-sm'
                                  : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                              }`}
                              onClick={() => setAchievementsLimit(item.val)}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold text-neutral-700">Grid Columns:</label>
                        <div className="flex gap-2">
                          {[3, 4, 5].map((cols) => (
                            <button
                              key={cols}
                              type="button"
                              className={`flex-1 rounded-lg border py-1.5 text-xs font-bold transition-all ${
                                achievementsCols === cols ? 'bg-[#0a0a0a] text-white border-black' : 'bg-white text-neutral-700 border-neutral-200'
                              }`}
                              onClick={() => setAchievementsCols(cols)}
                            >
                              {cols} Columns
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* DEFAULT STATS/RANK/STREAK/CONTRIBS HELPER */}
                  {['stats', 'rank', 'streak', 'contributions'].includes(cardType) && (
                    <div className="text-xs text-neutral-600 leading-relaxed">
                      💡 Real-time SVG computed directly from GitHub public profile and authenticated commit caches.
                    </div>
                  )}
                </div>

                {/* THEME SELECTION & CUSTOM COLOR */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Color Palette ({ALL_THEMES.length})
                    </label>
                    <label className="flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-[#ff6b00]">
                      <input
                        type="checkbox"
                        checked={useCustomColors}
                        onChange={(e) => setUseCustomColors(e.target.checked)}
                        className="h-3.5 w-3.5 accent-[#ff6b00]"
                      />
                      Custom Palette
                    </label>
                  </div>

                  {!useCustomColors ? (
                    <div className="flex flex-col gap-3">
                      {Object.entries(THEME_GROUPS).map(([groupName, groupThemes]) => (
                        <div key={groupName}>
                          <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                            {groupName}
                          </span>
                          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                            {groupThemes.map((th) => (
                              <button
                                key={th.id}
                                type="button"
                                className={`flex items-center justify-between rounded-xl border p-2 text-left transition-all ${
                                  theme === th.id
                                    ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white shadow-sm ring-1 ring-black'
                                    : 'border-neutral-200/80 bg-white text-neutral-800 hover:border-neutral-300'
                                }`}
                                onClick={() => setTheme(th.id)}
                              >
                                <span className="truncate text-[11px] font-semibold">{th.label}</span>
                                <div className="flex gap-0.5 shrink-0 ml-1">
                                  <span className="h-2 w-2 rounded-full border border-black/10" style={{ background: th.colors[0] }} />
                                  <span className="h-2 w-2 rounded-full border border-black/10" style={{ background: th.colors[1] }} />
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* CUSTOM PALETTE INSPECTOR */
                    <div className="flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-neutral-50/90 p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-neutral-800">Custom Color Overrides</span>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 border border-neutral-200"
                            onClick={() => { setCustomBg('#0a0f1d'); setCustomTitle('#38bdf8'); setCustomText('#f8fafc'); setCustomAccent('#ff6b00'); }}
                          >
                            Cyber Amber
                          </button>
                          <button
                            type="button"
                            className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-neutral-700 border border-neutral-200"
                            onClick={() => { setCustomBg('#171520'); setCustomTitle('#f472b6'); setCustomText('#ffffff'); setCustomAccent('#a855f7'); }}
                          >
                            Rose Dark
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="rounded-xl border border-neutral-200 bg-white p-2">
                          <span className="mb-1 block text-[10px] font-bold text-neutral-500 uppercase">Background</span>
                          <div className="flex items-center gap-2">
                            <input type="color" value={customBg} onChange={(e) => setCustomBg(e.target.value)} className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent" />
                            <input type="text" value={customBg} onChange={(e) => setCustomBg(e.target.value)} className="w-full font-mono text-xs uppercase outline-none font-semibold text-neutral-800" />
                          </div>
                        </div>
                        <div className="rounded-xl border border-neutral-200 bg-white p-2">
                          <span className="mb-1 block text-[10px] font-bold text-neutral-500 uppercase">Title Color</span>
                          <div className="flex items-center gap-2">
                            <input type="color" value={customTitle} onChange={(e) => setCustomTitle(e.target.value)} className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent" />
                            <input type="text" value={customTitle} onChange={(e) => setCustomTitle(e.target.value)} className="w-full font-mono text-xs uppercase outline-none font-semibold text-neutral-800" />
                          </div>
                        </div>
                        <div className="rounded-xl border border-neutral-200 bg-white p-2">
                          <span className="mb-1 block text-[10px] font-bold text-neutral-500 uppercase">Body Text</span>
                          <div className="flex items-center gap-2">
                            <input type="color" value={customText} onChange={(e) => setCustomText(e.target.value)} className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent" />
                            <input type="text" value={customText} onChange={(e) => setCustomText(e.target.value)} className="w-full font-mono text-xs uppercase outline-none font-semibold text-neutral-800" />
                          </div>
                        </div>
                        <div className="rounded-xl border border-neutral-200 bg-white p-2">
                          <span className="mb-1 block text-[10px] font-bold text-neutral-500 uppercase">Accent Line</span>
                          <div className="flex items-center gap-2">
                            <input type="color" value={customAccent} onChange={(e) => setCustomAccent(e.target.value)} className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent" />
                            <input type="text" value={customAccent} onChange={(e) => setCustomAccent(e.target.value)} className="w-full font-mono text-xs uppercase outline-none font-semibold text-neutral-800" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* SIZING, SCALE & RESPONSIVENESS CONTROLS */}
                <div className="rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-4">
                  <div className="mb-3 flex items-center justify-between border-b border-neutral-200/60 pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                      📐 Sizing & Responsiveness
                    </span>
                    <button
                      type="button"
                      className="text-[10px] font-bold text-[#ff6b00] hover:underline"
                      onClick={() => {
                        setCustomWidth('');
                        setCustomHeight('');
                        setCardScale(1);
                        setIsResponsive(false);
                        setBorderRadius(16);
                      }}
                    >
                      Reset Auto
                    </button>
                  </div>

                  <div className="flex flex-col gap-3">
                    {/* Responsive Toggle */}
                    <label className="flex cursor-pointer items-center justify-between rounded-xl border border-neutral-200/80 bg-white p-2.5 transition-colors hover:bg-neutral-50">
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-neutral-800">Fluid 100% Responsive</span>
                        <span className="text-[10px] text-neutral-500">Auto-scales to parent container width</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={isResponsive}
                        onChange={(e) => setIsResponsive(e.target.checked)}
                        className="h-4 w-4 rounded accent-[#ff6b00]"
                      />
                    </label>

                    {/* Scale Multiplier */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-neutral-700">
                        <span>Card Scale Factor:</span>
                        <span className="font-mono text-[#ff6b00] font-bold">{(cardScale * 100).toFixed(0)}% ({cardScale}x)</span>
                      </div>
                      <div className="flex gap-1">
                        {[0.8, 0.9, 1.0, 1.15, 1.25, 1.5].map((s) => (
                          <button
                            key={s}
                            type="button"
                            className={`flex-1 rounded-lg border py-1 text-[11px] font-bold transition-all ${
                              cardScale === s ? 'bg-[#0a0a0a] text-white border-black' : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                            }`}
                            onClick={() => setCardScale(s)}
                          >
                            {s * 100}%
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Custom Width & Height (px) */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-neutral-600">
                          Custom Width (px):
                        </label>
                        <input
                          type="number"
                          placeholder="e.g. 520 (Auto)"
                          className="taste-input py-1.5 text-xs font-mono"
                          value={customWidth}
                          onChange={(e) => setCustomWidth(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-neutral-600">
                          Custom Height (px):
                        </label>
                        <input
                          type="number"
                          placeholder="e.g. 220 (Auto)"
                          className="taste-input py-1.5 text-xs font-mono"
                          value={customHeight}
                          onChange={(e) => setCustomHeight(e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Border Radius */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-neutral-700">
                        <span>Corner Radius:</span>
                        <span className="font-mono text-[#ff6b00] font-bold">{borderRadius}px</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          min="0"
                          max="32"
                          step="2"
                          value={borderRadius}
                          onChange={(e) => setBorderRadius(parseInt(e.target.value, 10))}
                          className="w-full accent-[#ff6b00]"
                        />
                        <div className="flex gap-1">
                          {[0, 8, 16, 24].map((r) => (
                            <button
                              key={r}
                              type="button"
                              className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${borderRadius === r ? 'bg-[#0a0a0a] text-white border-black' : 'bg-white text-neutral-600 border-neutral-200'}`}
                              onClick={() => setBorderRadius(r)}
                            >
                              {r}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* LAYOUT STYLE & FONT */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Layout Style
                    </label>
                    <select
                      className="taste-input cursor-pointer font-medium text-xs"
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                    >
                      {STYLES.map((st) => (
                        <option key={st.id} value={st.id}>
                          {st.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Font Family
                    </label>
                    <select
                      className="taste-input cursor-pointer font-medium text-xs"
                      value={fontFamily}
                      onChange={(e) => setFontFamily(e.target.value)}
                    >
                      {FONTS.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* TOGGLES */}
                <div className="flex flex-col gap-2.5 border-t border-neutral-100 pt-3">
                  <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-neutral-700">
                    <input
                      type="checkbox"
                      checked={hideBorder}
                      onChange={(e) => setHideBorder(e.target.checked)}
                      className="h-4 w-4 rounded accent-[#0a0a0a]"
                    />
                    <span>Hide outer card stroke border</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-neutral-700">
                    <input
                      type="checkbox"
                      checked={animate}
                      onChange={(e) => setAnimate(e.target.checked)}
                      className="h-4 w-4 rounded accent-[#ff6b00]"
                    />
                    <span>Enable SVG floating micro-animations & glow</span>
                  </label>
                </div>
              </div>
            </div>

            {/* PREVIEW & EXPORT COLUMN */}
            <div className="flex-1 min-w-0 w-full flex flex-col gap-6">
              {/* LIVE PREVIEW BOX */}
              <div className="taste-card flex flex-col justify-between gap-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </span>
                    <h3 className="text-sm font-bold text-neutral-900 sm:text-base">Live SVG Card Stage</h3>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Viewport simulation */}
                    <div className="hidden sm:flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-100 p-1">
                      <button
                        type="button"
                        title="Full Stage Viewport"
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition-all ${previewViewport === 'full' ? 'bg-[#0a0a0a] text-white shadow-xs' : 'text-neutral-600 hover:text-neutral-900'}`}
                        onClick={() => setPreviewViewport('full')}
                      >
                        🖥️ Full
                      </button>
                      <button
                        type="button"
                        title="Tablet 600px Viewport"
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition-all ${previewViewport === 'tablet' ? 'bg-[#0a0a0a] text-white shadow-xs' : 'text-neutral-600 hover:text-neutral-900'}`}
                        onClick={() => setPreviewViewport('tablet')}
                      >
                        📱 Tablet
                      </button>
                      <button
                        type="button"
                        title="Mobile 360px Viewport"
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition-all ${previewViewport === 'mobile' ? 'bg-[#0a0a0a] text-white shadow-xs' : 'text-neutral-600 hover:text-neutral-900'}`}
                        onClick={() => setPreviewViewport('mobile')}
                      >
                        📱 Mobile
                      </button>
                    </div>

                    {/* Stage backdrop switcher */}
                    <div className="flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-100 p-1">
                      <button
                        type="button"
                        title="Obsidian Stage"
                        className={`h-5 w-5 rounded-full text-[10px] flex items-center justify-center font-bold ${stageBackdrop === 'dark' ? 'bg-[#0a0a0a] text-white' : 'text-neutral-600'}`}
                        onClick={() => setStageBackdrop('dark')}
                      >
                        🌑
                      </button>
                      <button
                        type="button"
                        title="Light Stage"
                        className={`h-5 w-5 rounded-full text-[10px] flex items-center justify-center font-bold ${stageBackdrop === 'light' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-600'}`}
                        onClick={() => setStageBackdrop('light')}
                      >
                        ☀️
                      </button>
                      <button
                        type="button"
                        title="Grid Stage"
                        className={`h-5 w-5 rounded-full text-[10px] flex items-center justify-center font-bold ${stageBackdrop === 'grid' ? 'bg-[#0a0a0a] text-[#ff6b00]' : 'text-neutral-600'}`}
                        onClick={() => setStageBackdrop('grid')}
                      >
                        ▦
                      </button>
                    </div>
                  </div>
                </div>

                {/* SVG DISPLAY STAGE */}
                <div
                  className={`relative flex min-h-[320px] w-full items-center justify-center overflow-x-auto rounded-2xl border p-6 transition-colors duration-300 ${
                    stageBackdrop === 'dark'
                      ? 'border-neutral-800 bg-[#0a0a0a]'
                      : stageBackdrop === 'light'
                      ? 'border-neutral-200 bg-[#faf9f7]'
                      : 'border-neutral-800 bg-[#050811]'
                  }`}
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      backgroundImage: stageBackdrop === 'grid'
                        ? 'linear-gradient(to right, rgba(255,107,0,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,107,0,0.15) 1px, transparent 1px)'
                        : 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)',
                      backgroundSize: stageBackdrop === 'grid' ? '24px 24px' : '16px 16px',
                    }}
                  />
                  <div
                    className={`transition-all duration-300 flex items-center justify-center ${
                      previewViewport === 'mobile'
                        ? 'w-full max-w-[360px] mx-auto border-x-2 border-dashed border-amber-500/50 py-2'
                        : previewViewport === 'tablet'
                        ? 'w-full max-w-[600px] mx-auto border-x-2 border-dashed border-sky-500/50 py-2'
                        : 'w-full'
                    }`}
                  >
                    <img
                      src={currentUrl}
                      alt="Card Preview"
                      key={previewKey}
                      onLoad={() => setImgLoaded(true)}
                      className="relative z-10 w-auto max-w-full rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.01]"
                    />
                  </div>
                </div>

                {/* DOWNLOAD ACTIONS */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => downloadCard('svg')}
                      className="taste-btn-outline py-2 text-xs font-semibold"
                    >
                      <span>⬇ Vector SVG</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadCard('png')}
                      className="taste-btn-obsidian py-2 text-xs font-semibold"
                    >
                      <div className="sheen-layer" />
                      <span>📸 Retina @2x PNG</span>
                    </button>
                  </div>
                  <span className="text-[11px] font-mono font-medium text-neutral-500">
                    {theme.toUpperCase()} • {style.toUpperCase()} • {isResponsive ? 'RESPONSIVE 100%' : (customWidth ? customWidth + 'W' : 'AUTO') + ' × ' + (customHeight ? customHeight + 'H' : 'AUTO')} ({cardScale}x)
                  </span>
                </div>
              </div>

              {/* CODE EXPORT PANEL */}
              <div className="taste-card flex flex-col gap-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex gap-1.5">
                    {['markdown', 'html', 'next', 'url'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        className={`taste-tab-btn py-1.5 text-xs ${codeType === t ? 'active' : ''}`}
                        onClick={() => setCodeType(t)}
                      >
                        {t === 'markdown' ? 'Markdown' : t === 'html' ? 'HTML' : t === 'next' ? 'Next.js Image' : 'SVG URL'}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="taste-btn-obsidian py-1.5 px-4 text-xs"
                    onClick={handleCopy}
                  >
                    <div className="sheen-layer" />
                    <span>{copied ? '✓ Copied to Clipboard!' : '📋 Copy Snippet'}</span>
                  </button>
                </div>

                <div className="w-full max-w-full overflow-x-auto rounded-xl border border-neutral-800 bg-[#0a0a0a] p-3.5 font-mono text-xs text-neutral-200 selection:bg-[#ff6b00]/30 selection:text-white">
                  <code className="block break-all whitespace-pre-wrap">{getExportCode()}</code>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* FULL README COMPOSER */
          <div className="taste-card flex flex-col gap-6">
            <div className="flex flex-col gap-2 border-b border-neutral-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-neutral-900">✨ Full Profile README Composer</h2>
                <p className="text-xs text-neutral-500">Compose, toggle, and synchronize an entire GitHub README suite in one shot.</p>
              </div>
              <button
                type="button"
                className="taste-btn-obsidian py-2.5 px-5 text-xs self-start sm:self-auto"
                onClick={() => {
                  navigator.clipboard.writeText(getFullReadmeMarkdown());
                  setComposerCopied(true);
                  setTimeout(() => setComposerCopied(false), 2500);
                }}
              >
                <div className="sheen-layer" />
                <span>{composerCopied ? '✓ Entire README Copied!' : '📋 Copy Complete README Markdown'}</span>
              </button>
            </div>

            {/* TOGGLE CARDS GRID */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {composerItems.map((item, idx) => {
                const info = CARD_TYPES.find((c) => c.id === item.id) || { label: item.id };
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      const updated = [...composerItems];
                      updated[idx].enabled = !updated[idx].enabled;
                      setComposerItems(updated);
                    }}
                    className={`cursor-pointer rounded-2xl border p-3.5 transition-all ${
                      item.enabled
                        ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white shadow-sm'
                        : 'border-neutral-200 bg-white text-neutral-400 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <div className="text-xs font-bold truncate">{info.label}</div>
                    <div className="mt-1 text-[11px] font-medium font-mono">{item.enabled ? '✓ Enabled' : 'Excluded'}</div>
                  </div>
                );
              })}
            </div>

            {/* STACKED LIVE PREVIEW */}
            <div className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">Rendered README Suite Preview:</h4>
              <div className="flex flex-col items-center gap-6 rounded-xl bg-[#0a0a0a] p-8 shadow-inner">
                {composerItems.filter((c) => c.enabled).map((c) => {
                  const previewUrl = buildCardUrl({ type: c.id });
                  return (
                    <img
                      key={c.id}
                      src={previewUrl}
                      alt={`Preview ${c.id}`}
                      className="max-w-full rounded-xl shadow-lg"
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* SIGNATURE PRESETS GALLERY */}
      <section id="gallery" className="relative z-10 mx-auto mb-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-1">
          <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            Signature Design Presets
          </h2>
          <p className="text-sm text-neutral-600">
            Click any curated archetype to instantly load its layout and color palette into the studio.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_PRESETS.map((p, idx) => {
            const previewUrl = buildCardUrl({ type: p.type, theme: p.theme, style: p.style, useCustom: false });
            return (
              <div
                key={idx}
                className="taste-card flex cursor-pointer flex-col justify-between gap-3 p-4 transition-all hover:-translate-y-1 hover:border-neutral-400"
                onClick={() => loadPreset(p)}
                role="button"
                tabIndex={0}
              >
                <div className="overflow-hidden rounded-xl bg-[#0a0a0a] p-2 shadow-inner">
                  <img src={previewUrl} alt={p.title} className="h-auto w-full rounded-lg" />
                </div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-neutral-900 truncate">{p.title}</span>
                  <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[10px] font-mono font-bold text-neutral-700 uppercase">
                    {p.theme}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* API REFERENCE DOCS */}
      <section id="api-docs" className="relative z-10 mx-auto mb-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="taste-card flex flex-col gap-6">
          <div className="flex flex-col gap-1 border-b border-neutral-100 pb-4">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#ff6b00]/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#cc5400]">
                12 Endpoints
              </span>
              <h2 className="text-base font-bold text-neutral-900 sm:text-xl">📖 REST & SVG Card API Reference</h2>
            </div>
            <p className="text-xs text-neutral-500">
              Embed these URLs directly in markdown READMEs, portfolios, blog posts, or documentation.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-neutral-200">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-neutral-50">
                <tr className="border-b border-neutral-200 text-neutral-600">
                  <th className="py-3 px-4 font-bold uppercase tracking-wider text-[11px]">Endpoint</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider text-[11px]">Primary Parameters</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider text-[11px]">Output Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-neutral-800 font-sans">
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#ff6b00]">/api/stats</td>
                  <td className="py-3 px-4 font-mono text-xs text-neutral-600">username, theme, style, animate, width, scale, responsive</td>
                  <td className="py-3 px-4">Total stars, commits, pull requests, issues, and followers.</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#ff6b00]">/api/rank</td>
                  <td className="py-3 px-4 font-mono text-xs text-neutral-600">username, theme, style, animate, width, scale, responsive</td>
                  <td className="py-3 px-4">Weighted developer grade ring (S+ to C) with composite score.</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#ff6b00]">/api/habits</td>
                  <td className="py-3 px-4 font-mono text-xs text-neutral-600">username, theme, utc_offset, width, scale, responsive</td>
                  <td className="py-3 px-4">Diurnal commit hours (Morning, Afternoon, Evening, Night Owl) with timezone offset.</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#ff6b00]">/api/streak</td>
                  <td className="py-3 px-4 font-mono text-xs text-neutral-600">username, theme, style, border_radius, responsive</td>
                  <td className="py-3 px-4">Current streak, longest streak, and total contributions over time.</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#ff6b00]">/api/top-langs</td>
                  <td className="py-3 px-4 font-mono text-xs text-neutral-600">username, theme, style, limit, hide, layout</td>
                  <td className="py-3 px-4">Most used languages with percentage progress indicators and exclude filters.</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#ff6b00]">/api/tech-stack</td>
                  <td className="py-3 px-4 font-mono text-xs text-neutral-600">i (comma-separated), per_line, style, theme</td>
                  <td className="py-3 px-4">Auto-wrapping skill badges with high-res vector icons (e.g. <code>i=react,ts,py&per_line=6</code>).</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#ff6b00]">/api/typing</td>
                  <td className="py-3 px-4 font-mono text-xs text-neutral-600">lines (semicolon-separated), theme, font_family</td>
                  <td className="py-3 px-4">macOS Terminal window with animated multi-line typewriter text header.</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#ff6b00]">/api/contributions</td>
                  <td className="py-3 px-4 font-mono text-xs text-neutral-600">username, theme, animate, responsive</td>
                  <td className="py-3 px-4">Full 52-week contribution heatmap calendar card.</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#ff6b00]">/api/trophies</td>
                  <td className="py-3 px-4 font-mono text-xs text-neutral-600">username, theme, column, animate</td>
                  <td className="py-3 px-4">Achievement trophy showcase in Gold, Silver, and Bronze tiers.</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#ff6b00]">/api/pin</td>
                  <td className="py-3 px-4 font-mono text-xs text-neutral-600">username, repo, theme, style, animate</td>
                  <td className="py-3 px-4">Pinned repository card with live stars, forks, and language.</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#ff6b00]">/api/top-repos</td>
                  <td className="py-3 px-4 font-mono text-xs text-neutral-600">username, theme, limit, sort, animate</td>
                  <td className="py-3 px-4">Top starred or most forked repositories list card.</td>
                </tr>
                <tr className="hover:bg-neutral-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-[#ff6b00]">/api/achievements</td>
                  <td className="py-3 px-4 font-mono text-xs text-neutral-600">username, theme, limit, cols, responsive</td>
                  <td className="py-3 px-4">Real GitHub multi-tier badges with unlocked stage tiers (Gold x4, Silver x3, Bronze x2).</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Sizing & Responsiveness Box */}
          <div className="rounded-xl border border-neutral-200/80 bg-neutral-50/60 p-4">
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-neutral-700">📐 Sizing, Scaling & Responsiveness</h3>
            <p className="mb-3 text-xs text-neutral-600">All 12 card endpoints support fluid mobile scaling and exact custom dimensions:</p>
            <div className="grid grid-cols-1 gap-2 text-xs font-mono text-neutral-700 sm:grid-cols-2 md:grid-cols-3">
              <div className="rounded-lg border border-neutral-200 bg-white p-2.5">
                <span className="font-bold text-[#ff6b00]">responsive=true</span>
                <span className="block text-[11px] font-sans text-neutral-500">Fluid 100% width auto-scaling for mobile viewports</span>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-white p-2.5">
                <span className="font-bold text-[#ff6b00]">width=600 / height=240</span>
                <span className="block text-[11px] font-sans text-neutral-500">Custom SVG width & height in pixels</span>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-white p-2.5">
                <span className="font-bold text-[#ff6b00]">scale=1.25</span>
                <span className="block text-[11px] font-sans text-neutral-500">Uniform multiplier scale factor (0.5 to 2.5)</span>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-white p-2.5">
                <span className="font-bold text-[#ff6b00]">border_radius=20</span>
                <span className="block text-[11px] font-sans text-neutral-500">Corner radius in pixels (0 for sharp, 32 for pill)</span>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-white p-2.5">
                <span className="font-bold text-[#ff6b00]">per_line=6</span>
                <span className="block text-[11px] font-sans text-neutral-500">Items per row with auto-wrapping for tech stack</span>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-white p-2.5">
                <span className="font-bold text-[#ff6b00]">cols=4 / limit=8</span>
                <span className="block text-[11px] font-sans text-neutral-500">Columns and badge limit for achievements</span>
              </div>
            </div>
          </div>

          {/* Global Color Parameters Box */}
          <div className="rounded-xl border border-neutral-200/80 bg-neutral-50/60 p-4">
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-neutral-700">🎨 Global Color & Typography Customization</h3>
            <p className="mb-3 text-xs text-neutral-600">Override theme palettes directly with any HEX colors:</p>
            <div className="grid grid-cols-1 gap-2 text-xs font-mono text-neutral-700 sm:grid-cols-2 md:grid-cols-3">
              <div className="rounded-lg border border-neutral-200 bg-white p-2.5">
                <span className="font-bold text-[#ff6b00]">bg_color=HEX</span>
                <span className="block text-[11px] font-sans text-neutral-500">Custom background or gradient stop (e.g. 0f172a)</span>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-white p-2.5">
                <span className="font-bold text-[#ff6b00]">title_color=HEX</span>
                <span className="block text-[11px] font-sans text-neutral-500">Header title text color (e.g. 38bdf8)</span>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-white p-2.5">
                <span className="font-bold text-[#ff6b00]">text_color=HEX</span>
                <span className="block text-[11px] font-sans text-neutral-500">Body metric text color (e.g. f8fafc)</span>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-white p-2.5">
                <span className="font-bold text-[#ff6b00]">accent_color=HEX</span>
                <span className="block text-[11px] font-sans text-neutral-500">Icons and highlight color (e.g. 818cf8)</span>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-white p-2.5">
                <span className="font-bold text-[#ff6b00]">hide_border=true</span>
                <span className="block text-[11px] font-sans text-neutral-500">Removes outer card border stroke</span>
              </div>
              <div className="rounded-lg border border-neutral-200 bg-white p-2.5">
                <span className="font-bold text-[#ff6b00]">font_family=Inter</span>
                <span className="block text-[11px] font-sans text-neutral-500">Inter, Outfit, Roboto, JetBrains Mono, Fira Code</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MINIMALIST FOOTER */}
      <footer className="relative z-10 border-t border-neutral-200 bg-white px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg bg-[#0a0a0a]">
              <img src="/gitstats-logo.svg" alt="Logo" className="h-5 w-5 object-contain" />
            </div>
            <span className="font-sans text-sm font-bold text-neutral-900">GitStats Studio v3.0</span>
          </div>
          <div className="text-xs text-neutral-500">
            Crafted with ♥ by{' '}
            <a href="https://alrifatsabbir.me" target="_blank" rel="noopener noreferrer" className="font-semibold text-neutral-900 hover:text-[#ff6b00] underline">
              Al Rifat Sabbir
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
