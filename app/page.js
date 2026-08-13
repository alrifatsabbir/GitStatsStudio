'use client';

import { useState, useEffect } from 'react';

const CARD_TYPES = [
  { id: 'stats', label: 'Profile Stats', path: '/api/stats' },
  { id: 'top-langs', label: 'Top Languages', path: '/api/top-langs' },
  { id: 'streak', label: 'Streak Stats', path: '/api/streak' },
  { id: 'contributions', label: 'Contributions Graph', path: '/api/contributions' },
  { id: 'achievements', label: 'Achievements', path: '/api/achievements' },
  { id: 'tech-stack', label: 'Tech Stack', path: '/api/tech-stack' },
  { id: 'pin', label: 'Pinned Repo', path: '/api/pin' },
  { id: 'top-repos', label: 'Top Repos', path: '/api/top-repos' },
];

const THEMES = [
  { id: 'default', label: 'Default Slate', colors: ['#38bdf8', '#071017'] },
  { id: 'dracula', label: 'Dracula', colors: ['#ff79c6', '#282a36'] },
  { id: 'nord', label: 'Nord', colors: ['#88c0d0', '#2e3440'] },
  { id: 'cyberpunk', label: 'Cyberpunk', colors: ['#ffe600', '#1a0b2e'] },
  { id: 'synthwave', label: 'Synthwave', colors: ['#f72585', '#1a0933'] },
  { id: 'emerald', label: 'Emerald', colors: ['#34d399', '#041c14'] },
  { id: 'sunset', label: 'Sunset Rose', colors: ['#fb7185', '#1f0a17'] },
  { id: 'tokyonight', label: 'Tokyo Night', colors: ['#7aa2f7', '#1a1b26'] },
  { id: 'glass', label: 'Frosted Glass', colors: ['#38bdf8', '#0f172a'] },
  { id: 'light', label: 'Light Clean', colors: ['#2563eb', '#ffffff'] },
];

const STYLES = [
  { id: 'classic', label: 'Classic Grid' },
  { id: 'modern', label: 'Modern Cards' },
  { id: 'sleek', label: 'Sleek Horizontal' },
  { id: 'minimal', label: 'Minimalist' },
  { id: 'cyber', label: 'Cyber HUD' },
  { id: 'compact', label: 'Compact Banner' },
];

const ALL_SKILLS = [
  // Languages
  'c', 'cpp', 'cs', 'js', 'ts', 'py', 'rust', 'java', 'go', 'php', 'ruby',
  'swift', 'kotlin', 'dart', 'r', 'lua', 'perl', 'scala', 'haskell', 'elixir',
  'zig', 'ocaml',

  // Frontend Frameworks & Libraries
  'react', 'nextjs', 'vue', 'nuxtjs', 'angular', 'svelte', 'solidjs', 'astro',
  'gatsby', 'remix', 'redux', 'pinia', 'threejs', 'jquery',

  // Styling & UI
  'html', 'css', 'sass', 'less', 'tailwind', 'bootstrap', 'materialui',
  'styledcomponents',

  // Backend & Runtime
  'nodejs', 'express', 'nestjs', 'deno', 'bun', 'fastapi', 'django', 'flask',
  'spring', 'laravel', 'symfony', 'rails', 'graphql', 'apollo',

  // Mobile & Desktop
  'flutter', 'apple', 'electron', 'tauri',

  // Databases & ORMs
  'mongodb', 'postgres', 'mysql', 'sqlite', 'redis', 'firebase', 'supabase',
  'prisma', 'sequelize', 'elasticsearch', 'cassandra',

  // DevOps & Cloud & Infrastructure
  'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'vercel', 'netlify',
  'cloudflare', 'heroku', 'terraform', 'ansible', 'nginx', 'linux', 'ubuntu',
  'debian', 'arch',

  // Tools & Design & AI
  'git', 'github', 'gitlab', 'bitbucket', 'vscode', 'webstorm', 'clion',
  'neovim', 'vim', 'postman', 'vite', 'webpack', 'babel', 'npm', 'pnpm',
  'yarn', 'jest', 'vitest', 'cypress', 'selenium', 'tensorflow', 'pytorch',
  'opencv', 'sklearn', 'figma', 'ps', 'ai', 'pr', 'blender', 'unity', 'unreal',
  'latex', 'svg', 'md', 'powershell', 'bash',
];

const GALLERY_ITEMS = [
  { type: 'achievements', theme: 'dracula', style: 'modern', title: 'Dracula Unlocked Achievements' },
  { type: 'contributions', theme: 'emerald', style: 'modern', title: 'Emerald Contribution Calendar' },
  { type: 'tech-stack', theme: 'cyberpunk', style: 'sleek', title: 'Cyberpunk Tech Stack Generator' },
  { type: 'stats', theme: 'dracula', style: 'modern', title: 'Dracula Profile Stats' },
  { type: 'top-langs', theme: 'cyberpunk', style: 'sleek', title: 'Cyberpunk Sleek Languages' },
  { type: 'streak', theme: 'synthwave', style: 'classic', title: 'Synthwave Flame Streak' },
  { type: 'stats', theme: 'nord', style: 'cyber', title: 'Nord Cyber HUD' },
  { type: 'pin', theme: 'emerald', style: 'modern', repo: 'GitStatsStudio', title: 'Emerald Pinned Repo' },
];

const clampLimit = (value) => Math.min(6, Math.max(1, value));

export default function Home() {
  const [username, setUsername] = useState('alrifatsabbir');
  const [cardType, setCardType] = useState('stats');
  const [theme, setTheme] = useState('dracula');
  const [style, setStyle] = useState('modern');
  const [repo, setRepo] = useState('');
  const [limit, setLimit] = useState(5);
  const [hideBorder, setHideBorder] = useState(false);
  const [animate, setAnimate] = useState(true);
  const [selectedSkills, setSelectedSkills] = useState([
    'c', 'cpp', 'js', 'ts', 'py', 'rust', 'react', 'next', 'tailwind', 'nodejs', 'git', 'github', 'vscode', 'vercel',
  ]);
  const [codeType, setCodeType] = useState('markdown');
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState('http://localhost:3000');
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
    }
  }, []);

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      if (selectedSkills.length > 1) {
        setSelectedSkills(selectedSkills.filter((s) => s !== skill));
      }
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const buildCardUrl = (
    type = cardType,
    th = theme,
    st = style,
    r = repo,
    lim = limit,
    hb = hideBorder,
    u = username,
    anim = animate,
    skills = selectedSkills,
  ) => {
    const activeType = CARD_TYPES.find((c) => c.id === type) || CARD_TYPES[0];
    const params = new URLSearchParams();
    if (type !== 'tech-stack') {
      params.set('username', u || 'alrifatsabbir');
    }
    if (th && th !== 'default') params.set('theme', th);
    if (st && st !== 'classic') params.set('style', st);
    if (type === 'pin' && r) params.set('repo', r);
    if (type === 'top-repos') params.set('limit', String(clampLimit(lim || 6)));
    if (type === 'tech-stack') {
      params.set('i', skills.join(','));
    }
    if (hb) params.set('hide_border', 'true');
    if (anim) params.set('animate', 'true');
    return `${activeType.path}?${params.toString()}`;
  };

  const currentUrl = buildCardUrl();
  const previewKey = `${cardType}-${theme}-${style}-${limit}-${hideBorder}-${animate}-${selectedSkills.join(',')}-${username}-${repo}`;
  const skillIconsDirectUrl = `https://skillicons.dev/icons?i=${selectedSkills.join(',')}&theme=dark`;

  const getExportCode = () => {
    const baseOrigin = origin || 'http://localhost:3000';
    const fullUrl = `${baseOrigin}${currentUrl}`;

    if (codeType === 'skillicons') {
      return `<a href="https://skillicons.dev"><img src="${skillIconsDirectUrl}" /></a>`;
    }
    if (codeType === 'markdown') {
      return `![GitHub ${cardType}](${fullUrl})`;
    }
    if (codeType === 'html') {
      return `<img src="${fullUrl}" alt="GitHub ${cardType}" />`;
    }
    return fullUrl;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getExportCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const loadPreset = (item) => {
    setCardType(item.type);
    setTheme(item.theme);
    setStyle(item.style);
    if (item.repo) setRepo(item.repo);
    setNavOpen(false);
    const builderEl = document.getElementById('studio-builder');
    if (builderEl) {
      builderEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { href: '#studio-builder', label: '🎨 Studio Builder' },
    { href: '#gallery', label: '✨ Gallery' },
    { href: '#api-docs', label: '📖 API Reference' },
    { href: 'https://alrifatsabbir.me', label: '👤 Portfolio', external: true },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[rgba(6,9,19,0.85)] shadow-[0_4px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-studio items-center justify-between px-4 sm:h-[76px] sm:px-6">
          <a href="#" className="flex items-center gap-3 no-underline">
            <div className="logo-icon-pulse flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-sky-400 to-indigo-400 shadow-[0_0_20px_rgba(59,130,246,0.45)] sm:h-11 sm:w-11">
              <img src="/gitstats.png?v=2" alt="GitStats Studio logo" className="h-full w-full object-cover" />
            </div>
            <span className="bg-gradient-to-r from-white via-sky-400 to-indigo-400 bg-clip-text font-heading text-lg font-extrabold text-transparent sm:text-[22px]">
              GitStats Studio
            </span>
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-xl text-slate-300 md:hidden"
            onClick={() => setNavOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={navOpen}
          >
            {navOpen ? '✕' : '☰'}
          </button>

          <nav className="hidden items-center gap-4 md:flex lg:gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="text-sm font-medium text-slate-400 no-underline transition-colors hover:text-sky-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://github.com/alrifatsabbir/GitStatsStudio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-sky-400 bg-gradient-to-br from-sky-400/15 to-indigo-400/15 px-4 py-2 text-[13px] font-bold text-slate-50 no-underline transition-all hover:-translate-y-px hover:bg-gradient-to-br hover:from-sky-400 hover:to-indigo-400 hover:text-[#040914] hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]"
            >
              ⭐ Star on GitHub
            </a>
          </nav>
        </div>

        {navOpen && (
          <nav className="border-t border-white/[0.08] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="rounded-lg px-2 py-2 text-sm font-medium text-slate-400 no-underline transition-colors hover:bg-white/5 hover:text-sky-400"
                  onClick={() => setNavOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://github.com/alrifatsabbir/GitStatsStudio"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full border border-sky-400 px-4 py-2.5 text-sm font-bold text-slate-50 no-underline"
                onClick={() => setNavOpen(false)}
              >
                ⭐ Star on GitHub
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section className="mx-auto w-full max-w-studio px-4 py-8 text-center sm:px-6 sm:py-12">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-400/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 sm:text-[13px]">
          ✨ Next-Gen GitHub README Cards • Achievements • Heatmap • Tech Stack
        </div>
        <h1 className="mb-4 bg-gradient-to-br from-white via-sky-400 to-indigo-400 bg-clip-text font-heading text-3xl font-extrabold leading-tight text-transparent sm:text-4xl md:text-[42px]">
          Elevate Your GitHub Profile README
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-slate-400 sm:text-base md:text-[17px]">
          Craft vibrant, dynamic stat cards, achievements badges, contribution calendars, skill stacks, custom SVG themes, and instant live SVG card generation.
        </p>
      </section>

      {/* STUDIO */}
      <main id="studio-builder" className="mx-auto mb-12 grid w-full max-w-studio grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-7">
        {/* CONTROLS */}
        <div className="panel">
          <div className="mb-5 border-b border-white/[0.08] pb-3.5">
            <h2 className="panel-title">🎨 Card Studio Builder</h2>
          </div>

          {cardType !== 'tech-stack' && (
            <div className="mb-5">
              <label className="form-label" htmlFor="username-input">GitHub Username</label>
              <input
                id="username-input"
                type="text"
                className="form-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. alrifatsabbir"
              />
            </div>
          )}

          <div className="mb-5">
            <label className="form-label">Card Type</label>
            <div className="flex flex-wrap gap-2">
              {CARD_TYPES.map((t) => (
                <button
                  key={t.id}
                  id={`card-type-${t.id}`}
                  type="button"
                  className={`tab-btn ${cardType === t.id ? 'active' : ''}`}
                  onClick={() => setCardType(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {cardType === 'tech-stack' && (
            <div className="mb-5">
              <label className="form-label">Select Skills / Icons ({selectedSkills.length} selected)</label>
              <div className="flex max-h-[180px] flex-wrap gap-2 overflow-y-auto rounded-md border border-white/[0.08] bg-[rgba(4,7,15,0.6)] p-2">
                {ALL_SKILLS.map((sk) => {
                  const isSel = selectedSkills.includes(sk);
                  return (
                    <button
                      key={sk}
                      type="button"
                      className={`skill-chip ${isSel ? 'selected' : ''}`}
                      onClick={() => toggleSkill(sk)}
                    >
                      {isSel ? '✓' : '+'} {sk}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {cardType === 'pin' && (
            <div className="mb-5">
              <label className="form-label" htmlFor="repo-input">Repository Name</label>
              <input
                id="repo-input"
                type="text"
                className="form-input"
                value={repo}
                onChange={(e) => setRepo(e.target.value)}
                placeholder="e.g. GitStatsStudio"
              />
            </div>
          )}

          {cardType === 'top-repos' && (
            <div className="mb-5">
              <label className="form-label" htmlFor="limit-input">Max Repositories (1–6)</label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="tab-btn px-3 py-2"
                  onClick={() => setLimit((prev) => clampLimit(prev - 1))}
                  aria-label="Decrease repository limit"
                >
                  −
                </button>
                <input
                  id="limit-input"
                  type="number"
                  min="1"
                  max="6"
                  className="form-input text-center"
                  value={limit}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    if (!Number.isNaN(val)) setLimit(clampLimit(val));
                  }}
                />
                <button
                  type="button"
                  className="tab-btn px-3 py-2"
                  onClick={() => setLimit((prev) => clampLimit(prev + 1))}
                  aria-label="Increase repository limit"
                >
                  +
                </button>
              </div>
            </div>
          )}

          <div className="mb-5">
            <label className="form-label">Color Theme</label>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {THEMES.map((th) => (
                <div
                  key={th.id}
                  id={`theme-${th.id}`}
                  role="button"
                  tabIndex={0}
                  className={`theme-card ${theme === th.id ? 'active' : ''}`}
                  onClick={() => setTheme(th.id)}
                  onKeyDown={(e) => e.key === 'Enter' && setTheme(th.id)}
                >
                  <span className="text-[13px] font-semibold capitalize">{th.label}</span>
                  <div className="flex gap-1">
                    <span className="h-3 w-3 rounded-full" style={{ background: th.colors[0] }} />
                    <span className="h-3 w-3 rounded-full" style={{ background: th.colors[1] }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <label className="form-label">Layout Style</label>
            <div className="flex flex-wrap gap-2">
              {STYLES.map((st) => (
                <button
                  key={st.id}
                  id={`style-${st.id}`}
                  type="button"
                  className={`tab-btn ${style === st.id ? 'active' : ''}`}
                  onClick={() => setStyle(st.id)}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                id="hide-border-toggle"
                type="checkbox"
                checked={hideBorder}
                onChange={(e) => setHideBorder(e.target.checked)}
                className="h-4 w-4 cursor-pointer accent-sky-400"
              />
              <span className="text-[13.5px] text-slate-400">Hide Outer Card Border</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                id="animate-toggle"
                type="checkbox"
                checked={animate}
                onChange={(e) => setAnimate(e.target.checked)}
                className="h-4 w-4 cursor-pointer accent-indigo-400"
              />
              <span className="text-[13.5px] text-slate-400">✨ Enable SVG Card Animations</span>
            </label>
          </div>
        </div>

        {/* PREVIEW + EXPORT */}
        <div className="flex flex-col gap-6">
          <div className="panel flex-1">
            <div className="mb-5 flex flex-col gap-2 border-b border-white/[0.08] pb-3.5 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="panel-title">🖼️ Live Card Preview</h2>
              <span className="text-xs font-semibold text-sky-400">
                {theme.toUpperCase()} • {style.toUpperCase()} {animate ? '• ANIMATED' : ''}
              </span>
            </div>

            <div className="relative flex min-h-[220px] items-center justify-center overflow-x-auto overflow-y-hidden rounded-md border border-white/[0.08] bg-[rgba(4,7,15,0.9)] p-4 shadow-[inset_0_0_40px_rgba(0,0,0,0.6)] sm:min-h-[280px] sm:p-8">
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />
              <img
                src={currentUrl}
                alt="GitHub Stat Card Live Preview"
                className="relative z-[2] h-auto max-w-full rounded-xl shadow-[0_16px_36px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:scale-[1.015]"
                key={previewKey}
              />
            </div>
          </div>

          {cardType === 'tech-stack' && (
            <div className="panel">
              <div className="mb-5 border-b border-white/[0.08] pb-3.5">
                <h3 className="panel-title text-[15px]">⚡ SkillIcons Badge Row</h3>
              </div>
              <div className="overflow-x-auto rounded-lg bg-black/50 p-4 text-center">
                <img src={skillIconsDirectUrl} alt="Skill Icons Row" className="mx-auto h-auto max-w-full" />
              </div>
            </div>
          )}

          <div className="panel">
            <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {['markdown', 'html', 'url'].map((type) => (
                  <button
                    key={type}
                    id={`code-type-${type}`}
                    type="button"
                    className={`tab-btn ${codeType === type ? 'active' : ''}`}
                    onClick={() => setCodeType(type)}
                  >
                    {type === 'markdown' ? 'Markdown' : type === 'html' ? 'HTML' : 'Direct SVG URL'}
                  </button>
                ))}
                {cardType === 'tech-stack' && (
                  <button
                    id="code-type-skillicons"
                    type="button"
                    className={`tab-btn ${codeType === 'skillicons' ? 'active' : ''}`}
                    onClick={() => setCodeType('skillicons')}
                  >
                    SkillIcons Tag
                  </button>
                )}
              </div>
              <button id="copy-code-button" type="button" className="copy-btn" onClick={handleCopy}>
                {copied ? '✓ Copied!' : '📋 Copy Code'}
              </button>
            </div>
            <div className="break-all whitespace-pre-wrap rounded-lg border border-white/[0.04] bg-black/40 p-3 font-mono text-[13px] text-sky-400">
              {getExportCode()}
            </div>
          </div>
        </div>
      </main>

      {/* GALLERY */}
      <section id="gallery" className="mx-auto w-full max-w-studio px-4 py-8 sm:px-6 sm:py-12">
        <h2 className="mb-2 font-heading text-2xl font-bold sm:text-[26px]">✨ Design Gallery & Card Types</h2>
        <p className="mb-6 text-sm text-slate-400 sm:text-[15px]">
          Click any preset design below to load it directly into the Card Studio Builder above.
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => {
            const previewUrl = buildCardUrl(item.type, item.theme, item.style, item.repo, 5, false, username, true);
            return (
              <div
                key={idx}
                id={`gallery-item-${idx}`}
                className="gallery-card"
                onClick={() => loadPreset(item)}
                onKeyDown={(e) => e.key === 'Enter' && loadPreset(item)}
                role="button"
                tabIndex={0}
              >
                <img src={previewUrl} alt={item.title} className="block h-auto w-full rounded-lg" />
                <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-slate-50">{item.title}</span>
                  <span className="rounded bg-white/[0.06] px-2 py-0.5 font-semibold capitalize">{item.theme}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* API DOCS */}
      <section id="api-docs" className="mx-auto mb-16 w-full max-w-studio px-4 sm:px-6">
        <div className="panel">
          <h2 className="mb-2 font-heading text-xl font-bold sm:text-[20px]">📖 API Endpoints & Parameters</h2>
          <p className="mb-4 text-sm text-slate-400">
            Integrate SVG card endpoints directly into your GitHub README markdown files.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr>
                  <th className="border-b border-white/[0.08] px-3 py-3 text-left text-xs font-semibold uppercase text-slate-500 sm:px-4">Endpoint</th>
                  <th className="border-b border-white/[0.08] px-3 py-3 text-left text-xs font-semibold uppercase text-slate-500 sm:px-4">Parameter</th>
                  <th className="border-b border-white/[0.08] px-3 py-3 text-left text-xs font-semibold uppercase text-slate-500 sm:px-4">Description / Allowed Values</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="docs-param border-b border-white/[0.08] px-3 py-3 sm:px-4">/api/stats</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">username</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">GitHub username (e.g. <code>alrifatsabbir</code>)</td>
                </tr>
                <tr>
                  <td className="docs-param border-b border-white/[0.08] px-3 py-3 sm:px-4">/api/top-repos</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">limit</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">Number of repos to show (1–6)</td>
                </tr>
                <tr>
                  <td className="docs-param border-b border-white/[0.08] px-3 py-3 sm:px-4">/api/contributions</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">username</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">52-week contribution heatmap graph SVG card</td>
                </tr>
                <tr>
                  <td className="docs-param border-b border-white/[0.08] px-3 py-3 sm:px-4">/api/achievements</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">username</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">GitHub badges (Pull Shark, Quickdraw, Starstruck, etc.)</td>
                </tr>
                <tr>
                  <td className="docs-param border-b border-white/[0.08] px-3 py-3 sm:px-4">/api/tech-stack</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">i</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">Skill icon list (e.g. <code>i=c,cpp,js,ts,py,rust,react,next...</code>)</td>
                </tr>
                <tr>
                  <td className="docs-param border-b border-white/[0.08] px-3 py-3 sm:px-4">All Cards</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">theme</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4"><code>dracula</code>, <code>cyberpunk</code>, <code>nord</code>, <code>emerald</code>, <code>synthwave</code>, <code>sunset</code>, <code>tokyonight</code>, <code>glass</code>, <code>light</code></td>
                </tr>
                <tr>
                  <td className="docs-param border-b border-white/[0.08] px-3 py-3 sm:px-4">All Cards</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">style</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4"><code>modern</code>, <code>sleek</code>, <code>cyber</code>, <code>classic</code>, <code>minimal</code>, <code>compact</code></td>
                </tr>
                <tr>
                  <td className="docs-param border-b border-white/[0.08] px-3 py-3 sm:px-4">All Cards</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">animate</td>
                  <td className="border-b border-white/[0.08] px-3 py-3 sm:px-4">Set to <code>true</code> to enable floating badge & pulse animations inside SVG</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-white/[0.08] bg-[rgba(4,7,15,0.95)] px-4 py-12 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-studio">
          <div className="mb-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            <div className="flex flex-col gap-3.5 sm:col-span-2 lg:col-span-1">
              <a href="#" className="flex items-center gap-3 no-underline">
                <div className="logo-icon-pulse flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-sky-400 to-indigo-400 shadow-[0_0_18px_rgba(59,130,246,0.35)]">
                  <img src="/gitstats.png?v=2" alt="GitStats Studio logo" className="h-full w-full object-cover" />
                </div>
                <span className="bg-gradient-to-r from-white via-sky-400 to-indigo-400 bg-clip-text font-heading text-xl font-extrabold text-transparent">
                  GitStats Studio
                </span>
              </a>
              <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                Design modern GitHub profile README stat cards, achievements, contribution graphs, tech stacks, and custom SVG themes.
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-heading text-sm font-bold uppercase tracking-wide text-slate-50">Card Endpoints</h4>
              <ul className="flex list-none flex-col gap-2.5">
                {['stats', 'contributions', 'achievements', 'tech-stack', 'streak'].map((type) => (
                  <li key={type}>
                    <a href="#studio-builder" onClick={() => setCardType(type)} className="text-sm text-slate-400 no-underline transition-colors hover:text-sky-400">
                      {CARD_TYPES.find((c) => c.id === type)?.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-heading text-sm font-bold uppercase tracking-wide text-slate-50">Themes</h4>
              <ul className="flex list-none flex-col gap-2.5">
                {['dracula', 'cyberpunk', 'nord', 'emerald'].map((th) => (
                  <li key={th}>
                    <a href="#studio-builder" onClick={() => setTheme(th)} className="text-sm capitalize text-slate-400 no-underline transition-colors hover:text-sky-400">
                      {th} Theme
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-heading text-sm font-bold uppercase tracking-wide text-slate-50">Links & Resources</h4>
              <ul className="flex list-none flex-col gap-2.5">
                <li>
                  <a href="https://alrifatsabbir.me" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 no-underline transition-colors hover:text-sky-400">
                    👤 Portfolio (alrifatsabbir.me)
                  </a>
                </li>
                <li>
                  <a href="https://github.com/alrifatsabbir/GitStatsStudio" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 no-underline transition-colors hover:text-sky-400">
                    ⭐ Star on GitHub
                  </a>
                </li>
                <li>
                  <a href="https://github.com/alrifatsabbir/GitStatsStudio/blob/main/USERS.md" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 no-underline transition-colors hover:text-sky-400">
                    📝 Request Access (USERS.md)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-[13px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 GitStats Studio • Empowering GitHub Profile Customization</span>
            <span>
              Designed & Built with ♥ by{' '}
              <a href="https://alrifatsabbir.me" target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-400 no-underline hover:underline">
                Al Rifat Sabbir
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
