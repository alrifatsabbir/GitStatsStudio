'use client';

import { useState, useEffect } from 'react';

const CARD_TYPES = [
  { id: 'stats', label: 'Profile Stats', path: '/api/stats' },
  { id: 'top-langs', label: 'Top Languages', path: '/api/top-langs' },
  { id: 'streak', label: 'Streak Stats', path: '/api/streak' },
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

const GALLERY_ITEMS = [
  { type: 'stats', theme: 'dracula', style: 'modern', title: 'Dracula Modern Stats' },
  { type: 'top-langs', theme: 'cyberpunk', style: 'sleek', title: 'Cyberpunk Sleek Languages' },
  { type: 'streak', theme: 'synthwave', style: 'classic', title: 'Synthwave Flame Streak' },
  { type: 'stats', theme: 'nord', style: 'cyber', title: 'Nord Cyber HUD' },
  { type: 'pin', theme: 'emerald', style: 'modern', repo: 'notecreep', title: 'Emerald Pinned Repo' },
  { type: 'top-repos', theme: 'sunset', style: 'classic', title: 'Sunset Top Repositories' },
  { type: 'top-langs', theme: 'glass', style: 'modern', title: 'Frosted Glass Languages' },
  { type: 'stats', theme: 'light', style: 'minimal', title: 'Minimalist Light Theme' },
];

export default function Home() {
  const [username, setUsername] = useState('alrifatsabbir');
  const [cardType, setCardType] = useState('stats');
  const [theme, setTheme] = useState('dracula');
  const [style, setStyle] = useState('modern');
  const [repo, setRepo] = useState('notecreep');
  const [limit, setLimit] = useState(5);
  const [hideBorder, setHideBorder] = useState(false);
  const [codeType, setCodeType] = useState('markdown');
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState('http://localhost:3000');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
    }
  }, []);

  // Generate live card URL
  const buildCardUrl = (type = cardType, th = theme, st = style, r = repo, lim = limit, hb = hideBorder, u = username) => {
    const activeType = CARD_TYPES.find((c) => c.id === type) || CARD_TYPES[0];
    const params = new URLSearchParams();
    params.set('username', u || 'alrifatsabbir');
    if (th && th !== 'default') params.set('theme', th);
    if (st && st !== 'classic') params.set('style', st);
    if (type === 'pin' && r) params.set('repo', r);
    if (type === 'top-repos' && lim) params.set('limit', String(lim));
    if (hb) params.set('hide_border', 'true');
    return `${activeType.path}?${params.toString()}`;
  };

  const currentUrl = buildCardUrl();
  
  const getExportCode = () => {
    const baseOrigin = origin || 'http://localhost:3000';
    const fullUrl = `${baseOrigin}${currentUrl}`;
    if (codeType === 'markdown') {
      return `![GitHub ${cardType}](${fullUrl})`;
    } else if (codeType === 'html') {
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
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  return (
    <div className="app-wrapper">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="container nav-content">
          <a href="#" className="logo-brand">
            <span className="brand-text">GitStats Studio</span>
          </a>
          <span className="nav-badge">v2.0 • 10+ Themes & Layouts</span>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero container">
        <div className="hero-pill">
          ✨ Next-Generation GitHub README Stat Cards
        </div>
        <h1 className="hero-title">
          Elevate Your GitHub Profile README
        </h1>
        <p className="hero-desc">
          Craft vibrant, dynamic stat cards with rich theme palettes, customizable SVG layout styles, vector icons, and instant live previews.
        </p>
      </section>

      {/* MAIN STUDIO GRID */}
      <main className="container studio-grid">
        {/* LEFT CONTROLS PANEL */}
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              🎨 Card Studio Builder
            </h2>
          </div>

          {/* Username Input */}
          <div className="form-group">
            <label className="form-label" htmlFor="username-input">GitHub Username</label>
            <input
              id="username-input"
              type="text"
              className="form-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. octocat"
            />
          </div>

          {/* Card Type Tabs */}
          <div className="form-group">
            <label className="form-label">Card Type</label>
            <div className="tab-group">
              {CARD_TYPES.map((t) => (
                <button
                  key={t.id}
                  id={`card-type-${t.id}`}
                  className={`tab-btn ${cardType === t.id ? 'active' : ''}`}
                  onClick={() => setCardType(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Repo Name input (if Pin card) */}
          {cardType === 'pin' && (
            <div className="form-group">
              <label className="form-label" htmlFor="repo-input">Repository Name</label>
              <input
                id="repo-input"
                type="text"
                className="form-input"
                value={repo}
                onChange={(e) => setRepo(e.target.value)}
                placeholder="e.g. GitStats"
              />
            </div>
          )}

          {/* Limit input (if Top Repos card) */}
          {cardType === 'top-repos' && (
            <div className="form-group">
              <label className="form-label" htmlFor="limit-input">Max Repositories (1-6)</label>
              <input
                id="limit-input"
                type="number"
                min="1"
                max="6"
                className="form-input"
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
              />
            </div>
          )}

          {/* Theme Palette Selection */}
          <div className="form-group">
            <label className="form-label">Color Theme</label>
            <div className="theme-grid">
              {THEMES.map((th) => (
                <div
                  key={th.id}
                  id={`theme-${th.id}`}
                  className={`theme-card ${theme === th.id ? 'active' : ''}`}
                  onClick={() => setTheme(th.id)}
                >
                  <span className="theme-name">{th.label}</span>
                  <div className="theme-swatches">
                    <span className="swatch" style={{ background: th.colors[0] }} />
                    <span className="swatch" style={{ background: th.colors[1] }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Layout Style Selection */}
          <div className="form-group">
            <label className="form-label">Layout Style</label>
            <div className="tab-group">
              {STYLES.map((st) => (
                <button
                  key={st.id}
                  id={`style-${st.id}`}
                  className={`tab-btn ${style === st.id ? 'active' : ''}`}
                  onClick={() => setStyle(st.id)}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Toggles */}
          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input
              id="hide-border-toggle"
              type="checkbox"
              checked={hideBorder}
              onChange={(e) => setHideBorder(e.target.checked)}
              style={{ width: '16px', height: '16px', accentColor: '#38bdf8', cursor: 'pointer' }}
            />
            <label htmlFor="hide-border-toggle" style={{ fontSize: '13.5px', color: 'var(--text-secondary)', cursor: 'pointer' }}>
              Hide Outer Card Border
            </label>
          </div>
        </div>

        {/* RIGHT PREVIEW & CODE EXPORTER */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Live Preview Container */}
          <div className="panel" style={{ flex: 1 }}>
            <div className="panel-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 className="panel-title">
                🖼️ Live Card Preview
              </h2>
              <span style={{ fontSize: '12px', color: 'var(--accent-cyan)', fontWeight: 600 }}>
                {theme.toUpperCase()} • {style.toUpperCase()}
              </span>
            </div>

            <div className="preview-canvas">
              <img
                src={currentUrl}
                alt="GitHub Stat Card Live Preview"
                className="preview-img"
                key={`${currentUrl}`}
              />
            </div>
          </div>

          {/* Code Exporter Box */}
          <div className="panel">
            <div className="code-header">
              <div className="tab-group">
                <button
                  id="code-type-markdown"
                  className={`tab-btn ${codeType === 'markdown' ? 'active' : ''}`}
                  onClick={() => setCodeType('markdown')}
                >
                  Markdown
                </button>
                <button
                  id="code-type-html"
                  className={`tab-btn ${codeType === 'html' ? 'active' : ''}`}
                  onClick={() => setCodeType('html')}
                >
                  HTML
                </button>
                <button
                  id="code-type-url"
                  className={`tab-btn ${codeType === 'url' ? 'active' : ''}`}
                  onClick={() => setCodeType('url')}
                >
                  Direct SVG URL
                </button>
              </div>

              <button id="copy-code-button" className="copy-btn" onClick={handleCopy}>
                {copied ? '✓ Copied!' : '📋 Copy Code'}
              </button>
            </div>

            <div className="code-text">{getExportCode()}</div>
          </div>
        </div>
      </main>

      {/* SHOWCASE GALLERY SECTION */}
      <section className="showcase-section container">
        <h2 className="section-title">✨ Design Gallery & Themes</h2>
        <p className="section-subtitle">Click any preset design below to load it straight into the Studio builder above.</p>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => {
            const previewUrl = buildCardUrl(item.type, item.theme, item.style, item.repo, 5, false, username);
            return (
              <div
                key={idx}
                id={`gallery-item-${idx}`}
                className="gallery-card"
                onClick={() => loadPreset(item)}
              >
                <img src={previewUrl} alt={item.title} className="gallery-img" />
                <div className="gallery-meta">
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.title}</span>
                  <span className="tag-pill">{item.theme}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* API REFERENCE DOCS SECTION */}
      <section className="container" style={{ marginBottom: '64px' }}>
        <div className="panel">
          <h2 className="section-title" style={{ fontSize: '20px' }}>📖 API Reference & Parameters</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '16px' }}>
            Integrate SVG endpoints directly into your GitHub README markdown files.
          </p>

          <table className="docs-table">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Type</th>
                <th>Description / Allowed Values</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="docs-param">username</td>
                <td>Required</td>
                <td>Your GitHub username (e.g. <code>alrifatsabbir</code>)</td>
              </tr>
              <tr>
                <td className="docs-param">theme</td>
                <td>Optional</td>
                <td>
                  <code>default</code>, <code>dracula</code>, <code>nord</code>, <code>cyberpunk</code>, <code>synthwave</code>, <code>emerald</code>, <code>sunset</code>, <code>tokyonight</code>, <code>glass</code>, <code>light</code>, <code>dark</code>
                </td>
              </tr>
              <tr>
                <td className="docs-param">style</td>
                <td>Optional</td>
                <td>
                  <code>classic</code>, <code>modern</code>, <code>sleek</code>, <code>minimal</code>, <code>cyber</code>, <code>compact</code>
                </td>
              </tr>
              <tr>
                <td className="docs-param">hide_border</td>
                <td>Optional</td>
                <td>Set to <code>true</code> or <code>1</code> to remove outer card border line</td>
              </tr>
              <tr>
                <td className="docs-param">bg_color / accent_color</td>
                <td>Optional</td>
                <td>Custom Hex color code overrides (e.g. <code>bg_color=0d1117</code>)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer container">
        <p>GitStats Studio • Self-hosted GitHub README Stat Cards • Built with Next.js</p>
      </footer>
    </div>
  );
}
