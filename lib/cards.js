// High-performance, highly customizable SVG Card Generator for GitHub README stats.
// Supports themes, custom colors, layout styles, and inline vector icons.

const THEMES = {
  default: {
    bg: ['#04202a', '#071017'],
    cardBg: 'rgba(255, 255, 255, 0.04)',
    border: 'rgba(255, 255, 255, 0.1)',
    title: '#38bdf8',
    text: '#e6eef6',
    muted: '#9fb3c9',
    accent: '#0ea5e9',
    icon: '#38bdf8',
    shadow: 'rgba(0, 0, 0, 0.5)',
  },
  dark: {
    bg: ['#0d1117', '#161b22'],
    cardBg: '#21262d',
    border: '#30363d',
    title: '#58a6ff',
    text: '#c9d1d9',
    muted: '#8b949e',
    accent: '#1f6feb',
    icon: '#58a6ff',
    shadow: 'rgba(0, 0, 0, 0.6)',
  },
  dracula: {
    bg: ['#1e1f29', '#282a36'],
    cardBg: '#343746',
    border: '#44475a',
    title: '#ff79c6',
    text: '#f8f8f2',
    muted: '#6272a4',
    accent: '#bd93f9',
    icon: '#8be9fd',
    shadow: 'rgba(0, 0, 0, 0.6)',
  },
  nord: {
    bg: ['#2e3440', '#3b4252'],
    cardBg: '#434c5e',
    border: '#4c566a',
    title: '#88c0d0',
    text: '#eceff4',
    muted: '#d8dee9',
    accent: '#81a1c1',
    icon: '#8fbcbb',
    shadow: 'rgba(0, 0, 0, 0.4)',
  },
  cyberpunk: {
    bg: ['#0c051a', '#1a0b2e'],
    cardBg: '#26123e',
    border: '#ff007f',
    title: '#ffe600',
    text: '#ffffff',
    muted: '#ff99dd',
    accent: '#ff007f',
    icon: '#00f0ff',
    shadow: 'rgba(255, 0, 127, 0.3)',
  },
  synthwave: {
    bg: ['#1a0933', '#2a0845'],
    cardBg: '#3b0954',
    border: '#f72585',
    title: '#f72585',
    text: '#ffffff',
    muted: '#b5179e',
    accent: '#4cc9f0',
    icon: '#4cc9f0',
    shadow: 'rgba(114, 9, 183, 0.5)',
  },
  emerald: {
    bg: ['#041c14', '#082f23'],
    cardBg: '#0e4435',
    border: '#10b981',
    title: '#34d399',
    text: '#ecfdf5',
    muted: '#6ee7b7',
    accent: '#10b981',
    icon: '#34d399',
    shadow: 'rgba(16, 185, 129, 0.3)',
  },
  sunset: {
    bg: ['#1f0a17', '#361027'],
    cardBg: '#4f173a',
    border: '#fb7185',
    title: '#fb7185',
    text: '#fff1f2',
    muted: '#fda4af',
    accent: '#f97316',
    icon: '#fb7185',
    shadow: 'rgba(251, 113, 133, 0.35)',
  },
  tokyonight: {
    bg: ['#16161e', '#1a1b26'],
    cardBg: '#24283b',
    border: '#414868',
    title: '#7aa2f7',
    text: '#c0caf5',
    muted: '#9aa5ce',
    accent: '#bb9af7',
    icon: '#7dcfff',
    shadow: 'rgba(0, 0, 0, 0.5)',
  },
  glass: {
    bg: ['#0f172a', '#1e293b'],
    cardBg: 'rgba(255, 255, 255, 0.07)',
    border: 'rgba(255, 255, 255, 0.2)',
    title: '#38bdf8',
    text: '#f8fafc',
    muted: '#94a3b8',
    accent: '#818cf8',
    icon: '#38bdf8',
    shadow: 'rgba(0, 0, 0, 0.4)',
  },
  light: {
    bg: ['#ffffff', '#f8fafc'],
    cardBg: '#f1f5f9',
    border: '#e2e8f0',
    title: '#0f172a',
    text: '#1e293b',
    muted: '#64748b',
    accent: '#2563eb',
    icon: '#0284c7',
    shadow: 'rgba(0, 0, 0, 0.08)',
  },
};

const ICONS = {
  star: `<path d="M8 0L10.35 4.76L15.6 5.52L11.8 9.22L12.7 14.45L8 11.98L3.3 14.45L4.2 9.22L0.4 5.52L5.65 4.76L8 0Z"/>`,
  commit: `<path d="M10.8 7C10.4 4.1 8 2 5 2C2 2 0.4 4.1 0 7H-2V9H0C0.4 11.9 2.8 14 5.8 14C8.8 14 11.2 11.9 11.6 9H13.6V7H10.8ZM5.8 12C3.6 12 1.8 10.2 1.8 8C1.8 5.8 3.6 4 5.8 4C8 4 9.8 5.8 9.8 8C9.8 10.2 8 12 5.8 12Z"/>`,
  pr: `<path d="M11 3C11 1.9 10.1 1 9 1C7.9 1 7 1.9 7 3C7 3.8 7.5 4.5 8.2 4.8V9.2C7.5 9.5 7 10.2 7 11C7 12.1 7.9 13 9 13C10.1 13 11 12.1 11 11C11 10.2 10.5 9.5 9.8 9.2V4.8C10.5 4.5 11 3.8 11 3ZM3 5C4.1 5 5 4.1 5 3C5 1.9 4.1 1 3 1C1.9 1 1 1.9 1 3C1 4.1 1.9 5 3 5ZM3.8 6.2C4.5 6.5 5 7.2 5 8V9C5 10.1 4.1 11 3 11C1.9 11 1 10.1 1 9V8C1 7.2 1.5 6.5 2.2 6.2V6.2C2.2 6.2 3 6.2 3.8 6.2Z"/>`,
  issue: `<path d="M8 1.5C4.4 1.5 1.5 4.4 1.5 8C1.5 11.6 4.4 14.5 8 14.5C11.6 14.5 14.5 11.6 14.5 8C14.5 4.4 11.6 1.5 8 1.5ZM8 13C5.2 13 3 10.8 3 8C3 5.2 5.2 3 8 3C10.8 3 13 5.2 13 8C13 10.8 10.8 13 8 13ZM7.25 4.5H8.75V8.5H7.25V4.5ZM7.25 9.75H8.75V11.25H7.25V9.75Z"/>`,
  contrib: `<path d="M8 0C3.6 0 0 3.6 0 8C0 11.5 2.3 14.5 5.5 15.6C5.9 15.7 6 15.4 6 15.2V13.7C3.8 14.2 3.3 12.7 3.3 12.7C2.9 11.8 2.4 11.5 2.4 11.5C1.7 11 2.4 11 2.4 11C3.2 11.1 3.6 11.8 3.6 11.8C4.3 13 5.5 12.6 6 12.4C6.1 11.9 6.3 11.5 6.5 11.3C4.7 11.1 2.8 10.4 2.8 7.3C2.8 6.4 3.1 5.7 3.6 5.1C3.5 4.9 3.2 4 3.7 2.9C3.7 2.9 4.4 2.7 6 3.8C6.7 3.6 7.4 3.5 8 3.5C8.6 3.5 9.3 3.6 10 3.8C11.6 2.7 12.3 2.9 12.3 2.9C12.8 4 12.5 4.9 12.4 5.1C12.9 5.7 13.2 6.4 13.2 7.3C13.2 10.4 11.3 11.1 9.5 11.3C9.8 11.5 10 12 10 12.7V15.2C10 15.4 10.1 15.7 10.5 15.6C13.7 14.5 16 11.5 16 8C16 3.6 12.4 0 8 0Z"/>`,
  followers: `<path d="M9 4C9 5.66 7.66 7 6 7C4.34 7 3 5.66 3 4C3 2.34 4.34 1 6 1C7.66 1 9 2.34 9 4ZM6 8.5C3.33 8.5 0 9.84 0 12.5V14H12V12.5C12 9.84 8.67 8.5 6 8.5ZM12.2 4C12.2 4.9 11.7 5.7 11 6.2C11.6 7.1 12 8.2 12 9.5V10.5H15V9.5C15 7.8 13.5 6.6 12.2 6.1C12.7 5.5 13 4.8 13 4C13 2.8 12.2 1.8 11.2 1.3C11.8 2 12.2 2.9 12.2 4Z"/>`,
  flame: `<path d="M8 0C6.5 2.5 6 4 6 5.5C6 7.5 7.5 9 9 9C10.5 9 12 7.5 12 6C13.5 7.5 14 9.5 14 11.5C14 14.5 11.5 17 8 17C4.5 17 2 14.5 2 11C2 7.5 5 4.5 8 0ZM8 15C9.7 15 11 13.7 11 12C11 10.8 10.2 9.8 9.5 9.2C9.2 10.5 8.2 11.5 7 11.5C5.8 11.5 5 10.5 5 9.5C4.4 10.4 4 11.4 4 12.5C4 13.9 5.8 15 8 15Z"/>`,
  trophy: `<path d="M12 2H15V4H12V2ZM1 2H4V4H1V2ZM15 0H1C0.4 0 0 0.4 0 1V5C0 6.1 0.9 7 2 7H3.1C3.6 8.4 4.7 9.5 6.2 9.8V12H4V14H12V12H9.8V9.8C11.3 9.5 12.4 8.4 12.9 7H14C15.1 7 16 6.1 16 5V1C16 0.4 15.6 0 15 0ZM2 5V2H3V5.8C2.4 5.6 2 5.3 2 5ZM14 5C14 5.3 13.6 5.6 13 5.8V2H14V5Z"/>`,
  repo: `<path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-1 1v.25c0 .414.336.75.75.75h4a.75.75 0 0 1 0 1.5h-4A2.25 2.25 0 0 1 2 11.25v-8.75z"/>`,
  fork: `<path d="M5 3.25a1.75 1.75 0 1 1 3.5 0 1.75 1.75 0 0 1-3.5 0zm0 9.5a1.75 1.75 0 1 1 3.5 0 1.75 1.75 0 0 1-3.5 0zm-5-4.75a1.75 1.75 0 1 1 3.5 0 1.75 1.75 0 0 1-3.5 0z"/>`,
  code: `<path d="M4.7 3.3L0 8L4.7 12.7L6.1 11.3L2.8 8L6.1 4.7L4.7 3.3ZM11.3 3.3L9.9 4.7L13.2 8L9.9 11.3L11.3 12.7L16 8L11.3 3.3Z"/>`,
  shark: `<path d="M16 8C12 8 9 5 8 0C7 5 4 8 0 8C4 8 7 11 8 16C9 11 12 8 16 8Z"/>`,
  lightning: `<path d="M9 0L1 9H7L5 16L15 6H9L11 0H9Z"/>`,
  people: `<path d="M5 7a3 3 0 100-6 3 3 0 000 6zm7 0a3 3 0 100-6 3 3 0 000 6zm-7 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>`,
  brain: `<path d="M12 3a4 4 0 00-4 4 4 4 0 00-4-4 4 4 0 00-4 4c0 3.31 2.69 6 6 6v3h4v-3c3.31 0 6-2.69 6-6a4 4 0 00-4-4z"/>`,
  rocket: `<path d="M8 0a8 8 0 00-8 8c0 2.5 1.2 4.7 3 6.1V16h10v-1.9c1.8-1.4 3-3.6 3-6.1a8 8 0 00-8-8zm0 10a2 2 0 110-4 2 2 0 010 4z"/>`,
  vault: `<path d="M2 3h12v10H2V3zm2 2v6h8V5H4zm2 1h4v4H6V6z"/>`,
  heart: `<path d="M8 14.5L6.84 13.44C2.72 9.7 0 7.24 0 4.2 0 1.74 1.94 0 4.4 0C5.78 0 7.11 0.64 8 1.64C8.89 0.64 10.22 0 11.6 0C14.06 0 16 1.74 16 4.2C16 7.24 13.28 9.7 9.16 13.45L8 14.5Z"/>`,
  stack: `<path d="M8 0L0 4L8 8L16 4L8 0ZM0 8L8 12L16 8M0 12L8 16L16 12"/>`
};

function parseParams(paramObj) {
  if (typeof paramObj === 'string') {
    return { style: paramObj.toLowerCase(), theme: 'default', animate: false };
  }
  const opts = paramObj || {};
  const style = String(opts.style || opts.layout || 'classic').toLowerCase();
  const themeKey = String(opts.theme || 'default').toLowerCase();
  const animate = opts.animate === 'true' || opts.animations === 'true' || opts.animated === 'true';
  
  const palette = { ...(THEMES[themeKey] || THEMES.default) };

  if (opts.bg_color) {
    const bgs = opts.bg_color.split(',').map((c) => (c.startsWith('#') ? c : `#${c}`));
    palette.bg = bgs.length > 1 ? bgs : [bgs[0], bgs[0]];
  }
  if (opts.title_color) palette.title = opts.title_color.startsWith('#') ? opts.title_color : `#${opts.title_color}`;
  if (opts.text_color) palette.text = opts.text_color.startsWith('#') ? opts.text_color : `#${opts.text_color}`;
  if (opts.muted_color) palette.muted = opts.muted_color.startsWith('#') ? opts.muted_color : `#${opts.muted_color}`;
  if (opts.accent_color) palette.accent = opts.accent_color.startsWith('#') ? opts.accent_color : `#${opts.accent_color}`;
  if (opts.icon_color) palette.icon = opts.icon_color.startsWith('#') ? opts.icon_color : `#${opts.icon_color}`;
  if (opts.border_color) palette.border = opts.border_color.startsWith('#') ? opts.border_color : `#${opts.border_color}`;

  const hideBorder = opts.hide_border === 'true' || opts.hide_border === '1';
  const borderRadius = opts.border_radius ? parseInt(opts.border_radius, 10) : 14;

  return { style, palette, hideBorder, borderRadius, animate };
}

function escapeXml(str = "") {
  return String(str).replace(/[<>&'"]/g, (c) => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;",
  }[c]));
}

function wrapText(str, maxCharsPerLine, maxLines) {
  const words = String(str).split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxCharsPerLine) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
    if (lines.length === maxLines) break;
  }
  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines) {
    const last = lines[maxLines - 1];
    lines[maxLines - 1] = last.length > maxCharsPerLine - 1 ? last.slice(0, maxCharsPerLine - 1) + "\u2026" : last;
  }
  return lines;
}

function renderIcon(name, x, y, color, scale = 1) {
  const path = ICONS[name] || ICONS.star;
  return `<g transform="translate(${x}, ${y}) scale(${scale})">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="${color}">${path}</svg>
  </g>`;
}

function wrapper(width, height, body, palette, hideBorder = false, borderRadius = 14, animate = false) {
  const bgStops = palette.bg.length > 1
    ? `<stop offset="0%" stop-color="${palette.bg[0]}" />
       <stop offset="100%" stop-color="${palette.bg[1]}" />`
    : `<stop offset="0%" stop-color="${palette.bg[0]}" />
       <stop offset="100%" stop-color="${palette.bg[0]}" />`;

  const borderAttr = hideBorder ? 'stroke="none"' : `stroke="${palette.border}" stroke-width="1.5"`;

  const animCss = animate ? `
    @keyframes pulseGlow {
      0%, 100% { opacity: 0.85; filter: drop-shadow(0 0 2px ${palette.accent}); }
      50% { opacity: 1; filter: drop-shadow(0 0 8px ${palette.title}); }
    }
    @keyframes floatBadge {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-3px); }
    }
    .animated-pulse { animation: pulseGlow 3s ease-in-out infinite; }
    .animated-float { animation: floatBadge 3.5s ease-in-out infinite; transform-origin: center; }
  ` : '';

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      ${bgStops}
    </linearGradient>
    <filter id="dropShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="${palette.shadow}" />
    </filter>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${palette.accent}" />
      <stop offset="100%" stop-color="${palette.title}" />
    </linearGradient>
  </defs>
  <style>
    .title { font: 700 17px 'Inter', 'Segoe UI', Ubuntu, sans-serif; fill: ${palette.title}; }
    .label { font: 500 12.5px 'Inter', 'Segoe UI', Ubuntu, sans-serif; fill: ${palette.muted}; }
    .value { font: 700 15.5px 'Inter', 'Segoe UI', Ubuntu, sans-serif; fill: ${palette.text}; }
    .bold-val { font: 800 22px 'Inter', 'Segoe UI', Ubuntu, sans-serif; fill: ${palette.accent}; }
    .muted { font: 400 11px 'Inter', 'Segoe UI', Ubuntu, sans-serif; fill: ${palette.muted}; }
    .card-box { fill: ${palette.cardBg}; stroke: ${palette.border}; stroke-width: 1px; }
    ${animCss}
  </style>
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="${borderRadius}" fill="url(#bgGrad)" ${borderAttr} filter="url(#dropShadow)" />
  ${body}
</svg>`;
}

// ---------------- Error SVG Card ----------------
function errorCard(message, title = "Card Generation Error", params = {}) {
  const { palette, borderRadius } = parseParams(params);
  const width = 460;
  const height = 145;
  const descLines = wrapText(message, 54, 2);
  const descSvg = descLines
    .map((line, i) => `<tspan x="28" dy="${i === 0 ? 0 : 18}">${escapeXml(line)}</tspan>`)
    .join("");

  return wrapper(
    width,
    height,
    `<g>
      ${renderIcon('issue', 28, 22, '#ef4444', 1.2)}
      <text x="54" y="36" class="title" style="fill:#ef4444">${escapeXml(title)}</text>
      <text x="28" y="66" class="label" style="fill:${palette.text}">${descSvg}</text>
      <rect x="28" y="102" width="${width - 56}" height="26" rx="6" fill="${palette.cardBg}" stroke="${palette.border}" stroke-width="1" />
      <text x="38" y="119" class="muted" style="fill:${palette.muted}">Tip: Check parameters (username / repository name)</text>
    </g>`,
    palette,
    false,
    borderRadius
  );
}

// ---------------- 1. Profile Stats Card ----------------
function statsCard(stats, params) {
  const { style, palette, hideBorder, borderRadius } = parseParams(params);
  const width = 480;
  const height = style === 'cyber' ? 240 : style === 'compact' ? 160 : 220;

  const items = [
    { label: 'Total Stars', val: stats.stars, icon: 'star' },
    { label: 'Total Commits', val: stats.commits, icon: 'commit' },
    { label: 'Total PRs', val: stats.prs, icon: 'pr' },
    { label: 'Total Issues', val: stats.issues, icon: 'issue' },
    { label: 'Contributed to', val: stats.contributedTo, icon: 'contrib' },
    { label: 'Followers', val: stats.followers, icon: 'followers' },
  ];

  // STYLE: Sleek Horizontal Split
  if (style === 'sleek') {
    const leftW = 160;
    const rowsSvg = items
      .map((item, i) => {
        const y = 44 + i * 26;
        return `<g>
          ${renderIcon(item.icon, leftW + 20, y - 12, palette.icon, 0.9)}
          <text x="${leftW + 42}" y="${y}" class="label">${escapeXml(item.label)}</text>
          <text x="${width - 24}" y="${y}" class="value" text-anchor="end">${item.val}</text>
        </g>`;
      })
      .join('\n');

    const header = `<g>
      <rect x="16" y="16" width="${leftW - 24}" height="${height - 32}" rx="10" class="card-box" />
      <text x="${leftW / 2 + 4}" y="52" class="title" text-anchor="middle" style="font-size:16px">${escapeXml(stats.name)}</text>
      <rect x="${leftW / 2 - 20}" y="62" width="48" height="3" rx="1.5" fill="${palette.accent}" />
      <text x="${leftW / 2 + 4}" y="104" class="bold-val" text-anchor="middle">${stats.repos}</text>
      <text x="${leftW / 2 + 4}" y="124" class="label" text-anchor="middle">Repositories</text>
    </g>`;

    return wrapper(width, height, `${header}${rowsSvg}`, palette, hideBorder, borderRadius);
  }

  // STYLE: Modern Metric Cards Grid
  if (style === 'modern') {
    const gridSvg = items
      .map((item, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 24 + col * 144;
        const y = 74 + row * 66;
        return `<g>
          <rect x="${x}" y="${y}" width="134" height="54" rx="10" class="card-box" />
          ${renderIcon(item.icon, x + 12, y + 12, palette.icon, 1)}
          <text x="${x + 36}" y="${y + 26}" class="value">${item.val}</text>
          <text x="${x + 12}" y="${y + 44}" class="muted">${escapeXml(item.label)}</text>
        </g>`;
      })
      .join('\n');

    const hdr = `<g>
      ${renderIcon('contrib', 24, 24, palette.accent, 1.2)}
      <text x="52" y="38" class="title">${escapeXml(stats.name)}'s Overview</text>
      <text x="${width - 24}" y="38" class="muted" text-anchor="end">${stats.repos} Repositories</text>
    </g>`;

    return wrapper(width, height, `${hdr}${gridSvg}`, palette, hideBorder, borderRadius);
  }

  // STYLE: Minimal
  if (style === 'minimal') {
    const list = items
      .map((item, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 28 + col * 220;
        const y = 74 + row * 40;
        return `<g>
          ${renderIcon(item.icon, x, y - 12, palette.icon, 0.95)}
          <text x="${x + 22}" y="${y}" class="label">${escapeXml(item.label)}</text>
          <text x="${x + 200}" y="${y}" class="value" text-anchor="end">${item.val}</text>
        </g>`;
      })
      .join('\n');

    const hdr = `<text x="28" y="38" class="title">${escapeXml(stats.name)}</text>
      <line x1="28" y1="48" x2="${width - 28}" y2="48" stroke="${palette.border}" stroke-width="1"/>`;

    return wrapper(width, height, `${hdr}${list}`, palette, hideBorder, borderRadius);
  }

  // STYLE: Cyber (Sci-fi HUD aesthetics)
  if (style === 'cyber') {
    const cyberGrid = items
      .map((item, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 24 + col * 144;
        const y = 84 + row * 68;
        return `<g>
          <rect x="${x}" y="${y}" width="134" height="56" fill="${palette.cardBg}" stroke="${palette.accent}" stroke-width="1" stroke-dasharray="100, 4" />
          <line x1="${x}" y1="${y}" x2="${x + 16}" y2="${y}" stroke="${palette.title}" stroke-width="3" />
          ${renderIcon(item.icon, x + 10, y + 10, palette.icon, 0.9)}
          <text x="${x + 32}" y="${y + 24}" class="value" style="fill:${palette.title}">${item.val}</text>
          <text x="${x + 10}" y="${y + 44}" class="muted" style="font-size:10px">${escapeXml(item.label).toUpperCase()}</text>
        </g>`;
      })
      .join('\n');

    const hdr = `<g>
      <rect x="24" y="20" width="12" height="12" fill="${palette.accent}" />
      <text x="44" y="32" class="title" style="font-family:monospace;letter-spacing:1px">[SYS_STATS] :: ${escapeXml(stats.name).toUpperCase()}</text>
      <line x1="24" y1="46" x2="${width - 24}" y2="46" stroke="${palette.accent}" stroke-width="1.5" />
    </g>`;

    return wrapper(width, height, `${hdr}${cyberGrid}`, palette, hideBorder, borderRadius);
  }

  // STYLE: Compact Banner
  if (style === 'compact') {
    const compactItems = items.slice(0, 4).map((item, i) => {
      const x = 24 + i * 110;
      return `<g text-anchor="middle">
        ${renderIcon(item.icon, x + 42, 60, palette.icon, 1.1)}
        <text x="${x + 50}" y="${102}" class="value">${item.val}</text>
        <text x="${x + 50}" y="${120}" class="muted">${escapeXml(item.label)}</text>
      </g>`;
    }).join('\n');

    const hdr = `<text x="24" y="36" class="title">${escapeXml(stats.name)}'s Stats</text>`;
    return wrapper(width, height, `${hdr}${compactItems}`, palette, hideBorder, borderRadius);
  }

  // DEFAULT: Classic
  const rowsSvg = items
    .map((item, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 28 + col * 146;
      const y = 96 + row * 56;
      return `<g>
        ${renderIcon(item.icon, x, y - 14, palette.icon, 1)}
        <text x="${x + 22}" y="${y - 2}" class="label">${escapeXml(item.label)}</text>
        <text x="${x + 22}" y="${y + 20}" class="value">${item.val}</text>
      </g>`;
    })
    .join('\n');

  const header = `<g>
    <text x="28" y="42" class="title">${escapeXml(stats.name)}'s GitHub Stats</text>
    <rect x="28" y="52" width="140" height="4" rx="2" fill="url(#accentGrad)" />
    <text x="${width - 28}" y="42" class="muted" text-anchor="end">Repos: ${stats.repos} • Stars: ${stats.stars}</text>
  </g>`;

  return wrapper(width, height, `${header}${rowsSvg}`, palette, hideBorder, borderRadius);
}

// ---------------- 2. Top Languages Card ----------------
function topLangsCard(langs, params) {
  const { style, palette, hideBorder, borderRadius } = parseParams(params);
  const width = 420;
  const height = 80 + langs.length * 32;
  const barWidth = width - 56;

  const header = `<g>
    ${renderIcon('code', 28, 24, palette.accent, 1.1)}
    <text x="52" y="38" class="title">Most Used Languages</text>
  </g>`;

  // STYLE: Modern Progress Bars
  if (style === 'modern') {
    const bars = langs
      .map((l, i) => {
        const y = 72 + i * 30;
        const w = Math.max(6, (l.percent / 100) * (barWidth - 110));
        return `<g>
          <text x="28" y="${y}" class="label">${escapeXml(l.name)}</text>
          <rect x="140" y="${y - 11}" width="${barWidth - 110}" height="10" rx="5" fill="${palette.cardBg}" />
          <rect x="140" y="${y - 11}" width="${w}" height="10" rx="5" fill="${l.color}" />
          <text x="${width - 28}" y="${y}" class="value" text-anchor="end">${l.percent.toFixed(1)}%</text>
        </g>`;
      })
      .join('\n');
    return wrapper(width, height, `${header}${bars}`, palette, hideBorder, borderRadius);
  }

  // STYLE: Sleek Pill List
  if (style === 'sleek') {
    const pills = langs
      .map((l, i) => {
        const y = 68 + i * 32;
        return `<g>
          <rect x="28" y="${y - 14}" width="${width - 56}" height="26" rx="13" class="card-box" />
          <circle cx="44" cy="${y - 1}" r="6" fill="${l.color}" />
          <text x="58" y="${y.toString()}" class="value" style="font-size:13px">${escapeXml(l.name)}</text>
          <text x="${width - 44}" y="${y.toString()}" class="muted" text-anchor="end">${l.percent.toFixed(1)}%</text>
        </g>`;
      })
      .join('\n');
    return wrapper(width, height, `${header}${pills}`, palette, hideBorder, borderRadius);
  }

  // STYLE: Minimal List
  if (style === 'minimal') {
    const list = langs
      .map((l, i) => {
        const y = 68 + i * 28;
        return `<g>
          <circle cx="32" cy="${y - 4}" r="5" fill="${l.color}" />
          <text x="46" y="${y}" class="label">${escapeXml(l.name)}</text>
          <text x="${width - 28}" y="${y}" class="value" text-anchor="end">${l.percent.toFixed(1)}%</text>
        </g>`;
      })
      .join('\n');
    return wrapper(width, height, `${header}${list}`, palette, hideBorder, borderRadius);
  }

  // DEFAULT / CLASSIC: Top Segmented Progress Bar + Grid Legend
  let currentX = 28;
  const barY = 56;
  const segments = langs
    .map((l) => {
      const segW = Math.max(3, (l.percent / 100) * barWidth);
      const seg = `<rect x="${currentX}" y="${barY}" width="${segW}" height="10" rx="3" fill="${l.color}" />`;
      currentX += segW;
      return seg;
    })
    .join('\n');

  const rows = langs
    .map((l, i) => {
      const y = barY + 36 + i * 26;
      return `<g>
        <circle cx="34" cy="${y - 5}" r="5" fill="${l.color}" />
        <text x="48" y="${y}" class="label">${escapeXml(l.name)}</text>
        <text x="${width - 28}" y="${y}" class="value" text-anchor="end">${l.percent.toFixed(1)}%</text>
      </g>`;
    })
    .join('\n');

  return wrapper(
    width,
    height,
    `${header}<rect x="28" y="${barY}" width="${barWidth}" height="10" rx="5" fill="${palette.cardBg}" />${segments}${rows}`,
    palette,
    hideBorder,
    borderRadius
  );
}

// ---------------- 3. Streak Card ----------------
function streakCard(streak, username, params) {
  const { style, palette, hideBorder, borderRadius } = parseParams(params);
  const width = 520;
  const height = 175;
  const colX = [105, 260, 415];
  const fmt = (d) => (d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "-");

  const blocks = [
    {
      label: "Total Contributions",
      val: streak.totalContributions,
      sub: `${fmt(streak.currentStreakStart) === "-" ? username + "'s history" : `Since ${streak.firstContributionYear}`}`,
      icon: "contrib"
    },
    {
      label: "Current Streak",
      val: streak.currentStreak,
      sub: streak.currentStreak ? `${fmt(streak.currentStreakStart)} - ${fmt(streak.currentStreakEnd)}` : "No active streak",
      icon: "flame"
    },
    {
      label: "Longest Streak",
      val: streak.longestStreak,
      sub: streak.longestStreakRange ? `${fmt(streak.longestStreakRange.start)} - ${fmt(streak.longestStreakRange.end)}` : "-",
      icon: "trophy"
    },
  ];

  const header = `<g>
    <text x="${width / 2}" y="36" class="title" text-anchor="middle">${escapeXml(username)}'s GitHub Streak</text>
  </g>`;

  // STYLE: Modern Card Containers
  if (style === 'modern') {
    const cardsSvg = blocks
      .map((b, i) => `
        <g text-anchor="middle">
          <rect x="${colX[i] - 70}" y="56" width="140" height="96" rx="10" class="card-box" />
          ${renderIcon(b.icon, colX[i] - 10, 68, palette.icon, 1.2)}
          <text x="${colX[i]}" y="104" class="bold-val">${b.val}</text>
          <text x="${colX[i]}" y="122" class="label" style="font-size:11px">${escapeXml(b.label)}</text>
          <text x="${colX[i]}" y="140" class="muted" style="font-size:10px">${escapeXml(b.sub)}</text>
        </g>`)
      .join('\n');
    return wrapper(width, height, `${header}${cardsSvg}`, palette, hideBorder, borderRadius);
  }

  // STYLE: Sleek Line
  if (style === 'sleek') {
    const cols = blocks
      .map((b, i) => `
        <g text-anchor="middle">
          ${renderIcon(b.icon, colX[i] - 8, 62, palette.accent, 1)}
          <text x="${colX[i]}" y="96" class="bold-val">${b.val}</text>
          <text x="${colX[i]}" y="116" class="label">${escapeXml(b.label)}</text>
          <text x="${colX[i]}" y="134" class="muted">${escapeXml(b.sub)}</text>
        </g>`)
      .join('\n');
    return wrapper(width, height, `${header}${cols}`, palette, hideBorder, borderRadius);
  }

  // DEFAULT / CLASSIC
  const defaultGroups = blocks
    .map((b, i) => `
      <g text-anchor="middle">
        <rect x="${colX[i] - 65}" y="58" width="130" height="88" rx="8" class="card-box" />
        <text x="${colX[i]}" y="92" class="bold-val">${b.val}</text>
        <text x="${colX[i]}" y="112" class="label">${escapeXml(b.label)}</text>
        <text x="${colX[i]}" y="130" class="muted" style="font-size:10px">${escapeXml(b.sub)}</text>
      </g>`)
    .join('\n');

  return wrapper(width, height, `${header}${defaultGroups}`, palette, hideBorder, borderRadius);
}

// ---------------- 4. Pin Repo Card ----------------
function pinCard(repo, params) {
  const { style, palette, hideBorder, borderRadius } = parseParams(params);
  const width = 460;
  const height = style === 'cyber' ? 175 : style === 'compact' ? 120 : 160;
  const descLines = wrapText(repo.description || "No description provided", 54, 2);
  const descSvg = descLines
    .map((line, i) => `<tspan x="28" dy="${i === 0 ? 0 : 18}">${escapeXml(line)}</tspan>`)
    .join("");

  const lang = repo.primaryLanguage ? repo.primaryLanguage.name : "";
  const langColor = repo.primaryLanguage ? repo.primaryLanguage.color || palette.accent : palette.accent;

  const header = `<g>
    ${renderIcon('repo', 28, 22, palette.title, 1.1)}
    <text x="52" y="36" class="title">${escapeXml(repo.name)}</text>
    <text x="28" y="64" class="label">${descSvg}</text>
  </g>`;

  // STYLE: Sleek Horizontal
  if (style === 'sleek') {
    return wrapper(
      width,
      height,
      `<g>
        <rect x="24" y="20" width="${width - 48}" height="42" rx="10" class="card-box" />
        ${renderIcon('repo', 38, 31, palette.accent, 1.1)}
        <text x="64" y="46" class="title" style="font-size:16px">${escapeXml(repo.name)}</text>
        <text x="28" y="86" class="label">${descSvg}</text>
        ${repo.primaryLanguage ? `<circle cx="34" cy="132" r="5" fill="${langColor}" /><text x="46" y="136" class="label">${escapeXml(lang)}</text>` : ``}
        ${renderIcon('star', 220, 124, palette.icon, 1)}
        <text x="242" y="136" class="value">${repo.stargazerCount}</text>
        ${renderIcon('fork', 330, 124, palette.icon, 1)}
        <text x="352" y="136" class="value">${repo.forkCount}</text>
      </g>`,
      palette,
      hideBorder,
      borderRadius
    );
  }

  // STYLE: Cyber HUD
  if (style === 'cyber') {
    return wrapper(
      width,
      height,
      `<g>
        <rect x="24" y="16" width="10" height="10" fill="${palette.accent}" />
        <text x="42" y="26" class="title" style="font-family:monospace">[PINNED_REPO] :: ${escapeXml(repo.name).toUpperCase()}</text>
        <line x1="24" y1="36" x2="${width - 24}" y2="36" stroke="${palette.accent}" stroke-width="1.5" />
        <text x="28" y="64" class="label">${descSvg}</text>
        <rect x="28" y="112" width="${width - 56}" height="38" fill="${palette.cardBg}" stroke="${palette.accent}" stroke-width="1" stroke-dasharray="100, 4" />
        ${repo.primaryLanguage ? `<circle cx="44" cy="131" r="5" fill="${langColor}" /><text x="56" y="135" class="label">${escapeXml(lang)}</text>` : ``}
        ${renderIcon('star', 220, 123, palette.icon, 1)}
        <text x="242" y="135" class="value">${repo.stargazerCount}</text>
        ${renderIcon('fork', 330, 123, palette.icon, 1)}
        <text x="352" y="135" class="value">${repo.forkCount}</text>
      </g>`,
      palette,
      hideBorder,
      borderRadius
    );
  }

  // STYLE: Minimal
  if (style === 'minimal') {
    return wrapper(
      width,
      height,
      `${header}
      <line x1="28" y1="108" x2="${width - 28}" y2="108" stroke="${palette.border}" stroke-width="1" />
      <g>
        ${repo.primaryLanguage ? `<circle cx="32" cy="128" r="5" fill="${langColor}" /><text x="44" y="132" class="label">${escapeXml(lang)}</text>` : ``}
        <text x="${width - 28}" y="132" class="value" text-anchor="end">★ ${repo.stargazerCount}</text>
      </g>`,
      palette,
      hideBorder,
      borderRadius
    );
  }

  // STYLE: Compact Banner
  if (style === 'compact') {
    return wrapper(
      width,
      height,
      `<g>
        ${renderIcon('repo', 28, 22, palette.title, 1.1)}
        <text x="52" y="36" class="title">${escapeXml(repo.name)}</text>
        <text x="28" y="64" class="muted">${escapeXml(wrapText(repo.description || "", 56, 1)[0] || "")}</text>
        ${repo.primaryLanguage ? `<circle cx="32" cy="94" r="5" fill="${langColor}" /><text x="44" y="98" class="label">${escapeXml(lang)}</text>` : ``}
        <text x="${width - 28}" y="98" class="value" text-anchor="end">★ ${repo.stargazerCount} • ⑂ ${repo.forkCount}</text>
      </g>`,
      palette,
      hideBorder,
      borderRadius
    );
  }

  // STYLE: Modern Box
  if (style === 'modern') {
    return wrapper(
      width,
      height,
      `${header}
      <g>
        <rect x="28" y="110" width="${width - 56}" height="32" rx="8" class="card-box" />
        ${repo.primaryLanguage ? `<circle cx="44" cy="126" r="5" fill="${langColor}" /><text x="56" y="130" class="label">${escapeXml(lang)}</text>` : ``}
        ${renderIcon('star', 220, 118, palette.icon, 1)}
        <text x="242" y="130" class="value">${repo.stargazerCount}</text>
        ${renderIcon('fork', 330, 118, palette.icon, 1)}
        <text x="352" y="130" class="value">${repo.forkCount}</text>
      </g>`,
      palette,
      hideBorder,
      borderRadius
    );
  }

  // DEFAULT / CLASSIC
  return wrapper(
    width,
    height,
    `${header}
    <g>
      ${repo.primaryLanguage ? `<circle cx="32" cy="126" r="6" fill="${langColor}" /><text x="46" y="130" class="label">${escapeXml(lang)}</text>` : ``}
      ${renderIcon('star', 200, 118, palette.icon, 1)}
      <text x="222" y="130" class="label">${repo.stargazerCount} Stars</text>
      ${renderIcon('fork', 320, 118, palette.icon, 1)}
      <text x="342" y="130" class="label">${repo.forkCount} Forks</text>
    </g>`,
    palette,
    hideBorder,
    borderRadius
  );
}

// ---------------- 5. Top Repos Card ----------------
function topReposCard(repos, params) {
  const { style, palette, hideBorder, borderRadius, animate } = parseParams(params);
  const limit = Math.min(6, Math.max(1, parseInt(params?.limit || '6', 10) || 6));
  const repoList = (Array.isArray(repos) ? repos : []).slice(0, limit);
  const width = 500;
  const height = 76 + repoList.length * 42;

  const header = `<g>
    ${renderIcon('repo', 28, 22, palette.title, 1.1)}
    <text x="52" y="36" class="title">Top Repositories</text>
  </g>`;

  const items = repoList
    .map((r, i) => {
      const y = 72 + i * 42;
      const desc = wrapText(r.description || "No description", 50, 1)[0] || "";
      return `<g>
        <rect x="28" y="${y - 14}" width="${width - 56}" height="36" rx="8" class="card-box" />
        <text x="40" y="${y + 2}" class="value" style="font-size:14px">${escapeXml(r.name)}</text>
        <text x="40" y="${y + 16}" class="muted" style="font-size:10.5px">${escapeXml(desc)}</text>
        ${renderIcon('star', width - 85, y - 4, palette.icon, 0.9)}
          <text x="${width - 42}" y="${y + 8}" class="value" text-anchor="end">${r.stars}</text>
      </g>`;
    })
    .join('\n');

  return wrapper(width, height, `${header}${items}`, palette, hideBorder, borderRadius, animate);
}

// ---------------- 6. Achievements Card ----------------
function achievementsCard(data, params) {
  const { style, palette, hideBorder, borderRadius, animate } = parseParams(params);
  const achievements = data.achievements || [];
  const items = achievements.slice(0, style === 'compact' ? 4 : 8);

  const cols = 4;
  const rows = Math.ceil(items.length / cols);
  const width = 560;
  const height = style === 'compact' ? 140 : style === 'sleek' ? (64 + items.length * 32 + 20) : (72 + rows * 96);

  const header = `<g>
    ${renderIcon('shark', 28, 22, palette.title, 1.1)}
    <text x="52" y="36" class="title">${escapeXml(data.name || data.username)}'s Achievements</text>
    <text x="${width - 28}" y="36" class="muted" text-anchor="end">${achievements.length} Badges Unlocked</text>
  </g>`;

  // STYLE: Modern Card Grid
  if (style === 'modern' || style === 'classic') {
    const gridSvg = items.map((item, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = 28 + col * 126;
      const y = 64 + row * 92;
      const badgeAnim = animate ? 'class="animated-float"' : '';
      const nameStr = item.name || 'Badge';
      const fontSize = nameStr.length > 15 ? 9.5 : 11;

      return `<g ${badgeAnim}>
        <rect x="${x}" y="${y}" width="118" height="82" rx="12" class="card-box" />
        <circle cx="${x + 59}" cy="${y + 26}" r="18" fill="${item.color}22" stroke="${item.color}" stroke-width="1.5" />
        ${item.imgUrl ? `<image href="${item.imgUrl}" x="${x + 43}" y="${y + 10}" width="32" height="32" />` : renderIcon(item.icon, x + 50, y + 17, item.color, 1.1)}
        <text x="${x + 59}" y="${y + 58}" class="value" text-anchor="middle" style="font-size:${fontSize}px;font-weight:600">${escapeXml(nameStr)}</text>
        <text x="${x + 59}" y="${y + 72}" class="muted" text-anchor="middle" style="font-size:9px">${escapeXml(item.level || 'Unlocked')}</text>
      </g>`;
    }).join('\n');

    return wrapper(width, height, `${header}${gridSvg}`, palette, hideBorder, borderRadius, animate);
  }

  // STYLE: Sleek List
  if (style === 'sleek') {
    const listSvg = items.map((item, i) => {
      const y = 64 + i * 32;
      return `<g>
        <rect x="28" y="${y - 12}" width="${width - 56}" height="28" rx="6" class="card-box" />
        <circle cx="44" cy="${y + 2}" r="7" fill="${item.color}22" stroke="${item.color}" stroke-width="1" />
        ${item.imgUrl ? `<image href="${item.imgUrl}" x="36" y="${y - 6}" width="16" height="16" />` : renderIcon(item.icon, 38, y - 4, item.color, 0.75)}
        <text x="62" y="${y + 6}" class="value" style="font-size:12.5px;font-weight:600">${escapeXml(item.name)}</text>
        <text x="240" y="${y + 6}" class="muted" style="font-size:11px">${escapeXml(item.desc)}</text>
        <text x="${width - 38}" y="${y + 6}" class="label" text-anchor="end" style="fill:${item.color};font-weight:600">${escapeXml(item.level || 'Unlocked')}</text>
      </g>`;
    }).join('\n');

    return wrapper(width, height, `${header}${listSvg}`, palette, hideBorder, borderRadius, animate);
  }

  // STYLE: Cyber
  if (style === 'cyber') {
    const gridSvg = items.map((item, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 28 + col * 164;
      const y = 72 + row * 82;
      const nameStr = item.name || 'Badge';
      const fontSize = nameStr.length > 15 ? 10 : 12;

      return `<g>
        <rect x="${x}" y="${y}" width="154" height="70" fill="${palette.cardBg}" stroke="${item.color}" stroke-width="1" stroke-dasharray="80, 2" rx="4" />
        ${item.imgUrl ? `<image href="${item.imgUrl}" x="${x + 10}" y="${y + 18}" width="32" height="32" />` : renderIcon(item.icon, x + 10, y + 18, item.color, 1.1)}
        <text x="${x + 48}" y="${y + 30}" class="value" style="font-size:${fontSize}px;fill:${palette.title};font-weight:600">${escapeXml(nameStr)}</text>
        <text x="${x + 48}" y="${y + 48}" class="muted" style="font-size:10px">${escapeXml(item.level || 'Unlocked')}</text>
      </g>`;
    }).join('\n');

    const cyberHdr = `<g>
      <text x="28" y="36" class="title" style="font-family:monospace">[ACHIEVEMENTS] :: ${escapeXml(data.name).toUpperCase()}</text>
      <line x1="28" y1="48" x2="${width - 28}" y2="48" stroke="${palette.accent}" stroke-width="1.5" />
    </g>`;

    return wrapper(width, height, `${cyberHdr}${gridSvg}`, palette, hideBorder, borderRadius, animate);
  }

  // DEFAULT / COMPACT
  const compactSvg = items.map((item, i) => {
    const x = 28 + i * 126;
    const nameStr = item.name || 'Badge';
    const fontSize = nameStr.length > 15 ? 9 : 10.5;

    return `<g text-anchor="middle">
      <circle cx="${x + 59}" cy="72" r="20" fill="${item.color}22" stroke="${item.color}" stroke-width="1.5" />
      ${item.imgUrl ? `<image href="${item.imgUrl}" x="${x + 43}" y="56" width="32" height="32" />` : renderIcon(item.icon, x + 50, 63, item.color, 1.1)}
      <text x="${x + 59}" y="112" class="value" text-anchor="middle" style="font-size:${fontSize}px;font-weight:600">${escapeXml(nameStr)}</text>
    </g>`;
  }).join('\n');

  return wrapper(width, height, `${header}${compactSvg}`, palette, hideBorder, borderRadius, animate);
}

// ---------------- 7. Contributions Calendar Graph Card ----------------
function contributionsCard(data, params) {
  const { style, palette, hideBorder, borderRadius, animate } = parseParams(params);
  const width = 680;
  const height = 195;

  const total = data.totalContributions || 0;
  const weeks = data.weeks || [];

  const intensityColors = [
    palette.cardBg,
    palette.border,
    palette.accent + '88',
    palette.accent,
    palette.title
  ];

  const header = `<g>
    ${renderIcon('contrib', 28, 22, palette.title, 1.1)}
    <text x="52" y="36" class="title">${escapeXml(data.name || data.username)}'s Contribution Graph</text>
    <text x="${width - 28}" y="36" class="value" text-anchor="end" style="fill:${palette.accent}">${total.toLocaleString()} Contributions</text>
  </g>`;

  let squaresSvg = '';
  const startX = 40;
  const startY = 64;
  const size = 9;
  const gap = 3;

  weeks.forEach((week, wIdx) => {
    if (wIdx >= 52) return;
    const x = startX + wIdx * (size + gap);
    week.contributionDays.forEach((day, dIdx) => {
      const y = startY + dIdx * (size + gap);
      const count = day.contributionCount || 0;
      let level = 0;
      if (count > 0 && count <= 2) level = 1;
      else if (count > 2 && count <= 5) level = 2;
      else if (count > 5 && count <= 9) level = 3;
      else if (count > 9) level = 4;

      const fill = intensityColors[level];
      squaresSvg += `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="2" fill="${fill}" />\n`;
    });
  });

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let monthLabelsSvg = '';
  for (let m = 0; m < 12; m++) {
    const mx = startX + m * 4.3 * (size + gap);
    monthLabelsSvg += `<text x="${mx}" y="${startY - 6}" class="muted" style="font-size:9.5px">${monthNames[m]}</text>`;
  }

  const dayLabels = `<text x="22" y="${startY + 2 * (size + gap) + 7}" class="muted" style="font-size:9px">Mon</text>
    <text x="22" y="${startY + 4 * (size + gap) + 7}" class="muted" style="font-size:9px">Wed</text>
    <text x="22" y="${startY + 6 * (size + gap) + 7}" class="muted" style="font-size:9px">Fri</text>`;

  const legendY = startY + 7 * (size + gap) + 18;
  let legendSvg = `<text x="${width - 150}" y="${legendY + 8}" class="muted" style="font-size:10px">Less</text>`;
  intensityColors.forEach((col, idx) => {
    const lx = width - 120 + idx * 12;
    legendSvg += `<rect x="${lx}" y="${legendY}" width="9" height="9" rx="2" fill="${col}" />`;
  });
  legendSvg += `<text x="${width - 55}" y="${legendY + 8}" class="muted" style="font-size:10px">More</text>`;

  return wrapper(
    width,
    height,
    `${header}${monthLabelsSvg}${dayLabels}${squaresSvg}${legendSvg}`,
    palette,
    hideBorder,
    borderRadius,
    animate
  );
}

// ---------------- 8. Tech Stack / Skills Card ----------------
const TECH_ICONS = {
  // Languages
  js: { color: '#f7df1e', label: 'JavaScript', bg: '#f7df1e22' },
  javascript: { color: '#f7df1e', label: 'JavaScript', bg: '#f7df1e22' },
  ts: { color: '#3178c6', label: 'TypeScript', bg: '#3178c622' },
  typescript: { color: '#3178c6', label: 'TypeScript', bg: '#3178c622' },
  py: { color: '#38bdf8', label: 'Python', bg: '#38bdf822' },
  python: { color: '#38bdf8', label: 'Python', bg: '#38bdf822' },
  c: { color: '#a8b9cc', label: 'C', bg: '#a8b9cc22' },
  cpp: { color: '#00599c', label: 'C++', bg: '#00599c22' },
  cs: { color: '#239120', label: 'C#', bg: '#23912022' },
  csharp: { color: '#239120', label: 'C#', bg: '#23912022' },
  rust: { color: '#dea584', label: 'Rust', bg: '#dea58422' },
  java: { color: '#ed8b00', label: 'Java', bg: '#ed8b0022' },
  go: { color: '#00add8', label: 'Go', bg: '#00add822' },
  golang: { color: '#00add8', label: 'Go', bg: '#00add822' },
  php: { color: '#777bb4', label: 'PHP', bg: '#777bb422' },
  ruby: { color: '#cc342d', label: 'Ruby', bg: '#cc342d22' },
  swift: { color: '#f05138', label: 'Swift', bg: '#f0513822' },
  kotlin: { color: '#7f52ff', label: 'Kotlin', bg: '#7f52ff22' },
  dart: { color: '#0175c2', label: 'Dart', bg: '#0175c222' },
  r: { color: '#276dc3', label: 'R', bg: '#276dc322' },
  lua: { color: '#000080', label: 'Lua', bg: '#00008022' },
  perl: { color: '#39457e', label: 'Perl', bg: '#39457e22' },
  scala: { color: '#dc322f', label: 'Scala', bg: '#dc322f22' },
  haskell: { color: '#5e5086', label: 'Haskell', bg: '#5e508622' },
  elixir: { color: '#4e2a8e', label: 'Elixir', bg: '#4e2a8e22' },
  zig: { color: '#f7a41d', label: 'Zig', bg: '#f7a41d22' },
  ocaml: { color: '#ec6813', label: 'OCaml', bg: '#ec681322' },
  julia: { color: '#9558b2', label: 'Julia', bg: '#9558b222' },

  // Frontend Frameworks & Libraries
  react: { color: '#61dafb', label: 'React', bg: '#61dafb22' },
  next: { color: '#ffffff', label: 'Next.js', bg: '#ffffff22' },
  nextjs: { color: '#ffffff', label: 'Next.js', bg: '#ffffff22' },
  vue: { color: '#4fc08d', label: 'Vue.js', bg: '#4fc08d22' },
  vuejs: { color: '#4fc08d', label: 'Vue.js', bg: '#4fc08d22' },
  nuxt: { color: '#00dc82', label: 'Nuxt', bg: '#00dc8222' },
  nuxtjs: { color: '#00dc82', label: 'Nuxt', bg: '#00dc8222' },
  angular: { color: '#dd0031', label: 'Angular', bg: '#dd003122' },
  svelte: { color: '#ff3e00', label: 'Svelte', bg: '#ff3e0022' },
  solid: { color: '#446b9e', label: 'Solid', bg: '#446b9e22' },
  solidjs: { color: '#446b9e', label: 'SolidJS', bg: '#446b9e22' },
  astro: { color: '#ff5d01', label: 'Astro', bg: '#ff5d0122' },
  gatsby: { color: '#663399', label: 'Gatsby', bg: '#66339922' },
  remix: { color: '#e8f2ff', label: 'Remix', bg: '#e8f2ff22' },
  redux: { color: '#764abc', label: 'Redux', bg: '#764abc22' },
  pinia: { color: '#ffe56e', label: 'Pinia', bg: '#ffe56e22' },
  threejs: { color: '#ffffff', label: 'Three.js', bg: '#ffffff22' },
  jquery: { color: '#0769ad', label: 'jQuery', bg: '#0769ad22' },

  // Styling & UI
  html: { color: '#e34f26', label: 'HTML5', bg: '#e34f2622' },
  html5: { color: '#e34f26', label: 'HTML5', bg: '#e34f2622' },
  css: { color: '#1572b6', label: 'CSS3', bg: '#1572b622' },
  css3: { color: '#1572b6', label: 'CSS3', bg: '#1572b622' },
  sass: { color: '#cc6699', label: 'Sass', bg: '#cc669922' },
  scss: { color: '#cc6699', label: 'SCSS', bg: '#cc669922' },
  less: { color: '#1d365d', label: 'Less', bg: '#1d365d22' },
  tailwind: { color: '#06b6d4', label: 'Tailwind', bg: '#06b6d422' },
  bootstrap: { color: '#7952b3', label: 'Bootstrap', bg: '#7952b322' },
  materialui: { color: '#007fff', label: 'MUI', bg: '#007fff22' },
  mui: { color: '#007fff', label: 'MUI', bg: '#007fff22' },
  chakra: { color: '#319795', label: 'Chakra UI', bg: '#31979522' },
  styledcomponents: { color: '#db7093', label: 'Styled', bg: '#db709322' },
  postcss: { color: '#dd3a0a', label: 'PostCSS', bg: '#dd3a0a22' },

  // Backend & Runtime
  nodejs: { color: '#539e43', label: 'Node.js', bg: '#539e4322' },
  node: { color: '#539e43', label: 'Node.js', bg: '#539e4322' },
  express: { color: '#ffffff', label: 'Express', bg: '#ffffff22' },
  nestjs: { color: '#ea2845', label: 'NestJS', bg: '#ea284522' },
  deno: { color: '#ffffff', label: 'Deno', bg: '#ffffff22' },
  bun: { color: '#fbf0df', label: 'Bun', bg: '#fbf0df22' },
  fastapi: { color: '#009688', label: 'FastAPI', bg: '#00968822' },
  django: { color: '#092e20', label: 'Django', bg: '#092e2022' },
  flask: { color: '#ffffff', label: 'Flask', bg: '#ffffff22' },
  spring: { color: '#6db33f', label: 'Spring', bg: '#6db33f22' },
  springboot: { color: '#6db33f', label: 'Spring', bg: '#6db33f22' },
  laravel: { color: '#ff2d20', label: 'Laravel', bg: '#ff2d2022' },
  symfony: { color: '#000000', label: 'Symfony', bg: '#ffffff22' },
  rails: { color: '#cc0000', label: 'Rails', bg: '#cc000022' },
  graphql: { color: '#e10098', label: 'GraphQL', bg: '#e1009822' },
  apollo: { color: '#311c87', label: 'Apollo', bg: '#311c8722' },
  grpc: { color: '#244c5a', label: 'gRPC', bg: '#244c5a22' },

  // Mobile & Desktop
  reactnative: { color: '#61dafb', label: 'React Native', bg: '#61dafb22' },
  flutter: { color: '#02569b', label: 'Flutter', bg: '#02569b22' },
  android: { color: '#3ddc84', label: 'Android', bg: '#3ddc8422' },
  apple: { color: '#a2aaad', label: 'iOS', bg: '#a2aaad22' },
  electron: { color: '#47848f', label: 'Electron', bg: '#47848f22' },
  tauri: { color: '#ffc131', label: 'Tauri', bg: '#ffc13122' },

  // Databases & ORMs
  mongodb: { color: '#47a248', label: 'MongoDB', bg: '#47a24822' },
  postgres: { color: '#4169e1', label: 'PostgreSQL', bg: '#4169e122' },
  postgresql: { color: '#4169e1', label: 'PostgreSQL', bg: '#4169e122' },
  mysql: { color: '#4479a1', label: 'MySQL', bg: '#4479a122' },
  sqlite: { color: '#003b57', label: 'SQLite', bg: '#003b5722' },
  redis: { color: '#dc382d', label: 'Redis', bg: '#dc382d22' },
  firebase: { color: '#ffca28', label: 'Firebase', bg: '#ffca2822' },
  supabase: { color: '#3ecf8e', label: 'Supabase', bg: '#3ecf8e22' },
  prisma: { color: '#2d3748', label: 'Prisma', bg: '#2d374822' },
  drizzle: { color: '#c5f74f', label: 'Drizzle', bg: '#c5f74f22' },
  sequelize: { color: '#52b0e7', label: 'Sequelize', bg: '#52b0e722' },
  elasticsearch: { color: '#005571', label: 'Elastic', bg: '#00557122' },
  cassandra: { color: '#1287b1', label: 'Cassandra', bg: '#1287b122' },
  neo4j: { color: '#008cc1', label: 'Neo4j', bg: '#008cc122' },

  // DevOps & Cloud & Infrastructure
  docker: { color: '#2496ed', label: 'Docker', bg: '#2496ed22' },
  kubernetes: { color: '#326ce5', label: 'Kubernetes', bg: '#326ce522' },
  k8s: { color: '#326ce5', label: 'K8s', bg: '#326ce522' },
  aws: { color: '#ff9900', label: 'AWS', bg: '#ff990022' },
  azure: { color: '#0089d6', label: 'Azure', bg: '#0089d622' },
  gcp: { color: '#4285f4', label: 'GCP', bg: '#4285f422' },
  vercel: { color: '#ffffff', label: 'Vercel', bg: '#ffffff22' },
  netlify: { color: '#00c7b7', label: 'Netlify', bg: '#00c7b722' },
  cloudflare: { color: '#f38020', label: 'Cloudflare', bg: '#f3802022' },
  heroku: { color: '#430098', label: 'Heroku', bg: '#43009822' },
  terraform: { color: '#844fba', label: 'Terraform', bg: '#844fba22' },
  ansible: { color: '#ee0000', label: 'Ansible', bg: '#ee000022' },
  nginx: { color: '#009639', label: 'NGINX', bg: '#00963922' },
  apache: { color: '#d22128', label: 'Apache', bg: '#d2212822' },
  linux: { color: '#fcc624', label: 'Linux', bg: '#fcc62422' },
  ubuntu: { color: '#e95420', label: 'Ubuntu', bg: '#e9542022' },
  debian: { color: '#a80030', label: 'Debian', bg: '#a8003022' },
  arch: { color: '#1793d1', label: 'Arch', bg: '#1793d122' },

  // Tools & Design & AI
  git: { color: '#f05032', label: 'Git', bg: '#f0503222' },
  github: { color: '#ffffff', label: 'GitHub', bg: '#ffffff22' },
  gitlab: { color: '#fc6d26', label: 'GitLab', bg: '#fc6d2622' },
  bitbucket: { color: '#0052cc', label: 'Bitbucket', bg: '#0052cc22' },
  vscode: { color: '#007acc', label: 'VS Code', bg: '#007acc22' },
  webstorm: { color: '#000000', label: 'WebStorm', bg: '#00000022' },
  clion: { color: '#000000', label: 'CLion', bg: '#00000022' },
  neovim: { color: '#57a143', label: 'Neovim', bg: '#57a14322' },
  vim: { color: '#019733', label: 'Vim', bg: '#01973322' },
  postman: { color: '#ff6c37', label: 'Postman', bg: '#ff6c3722' },
  vite: { color: '#646cff', label: 'Vite', bg: '#646cff22' },
  webpack: { color: '#8dd6f9', label: 'Webpack', bg: '#8dd6f922' },
  babel: { color: '#f9dc3e', label: 'Babel', bg: '#f9dc3e22' },
  npm: { color: '#cb3837', label: 'NPM', bg: '#cb383722' },
  pnpm: { color: '#f69220', label: 'PNPM', bg: '#f6922022' },
  yarn: { color: '#2c8ebb', label: 'Yarn', bg: '#2c8ebb22' },
  jest: { color: '#c21325', label: 'Jest', bg: '#c2132522' },
  vitest: { color: '#729b1b', label: 'Vitest', bg: '#729b1b22' },
  cypress: { color: '#17202c', label: 'Cypress', bg: '#17202c22' },
  playwright: { color: '#2ead33', label: 'Playwright', bg: '#2ead3322' },
  selenium: { color: '#43b02a', label: 'Selenium', bg: '#43b02a22' },
  tensorflow: { color: '#ff6f00', label: 'TensorFlow', bg: '#ff6f0022' },
  pytorch: { color: '#ee4c2c', label: 'PyTorch', bg: '#ee4c2c22' },
  opencv: { color: '#5c3ee8', label: 'OpenCV', bg: '#5c3ee822' },
  pandas: { color: '#150458', label: 'Pandas', bg: '#15045822' },
  numpy: { color: '#013243', label: 'NumPy', bg: '#01324322' },
  scikitlearn: { color: '#f7931e', label: 'Scikit-Learn', bg: '#f7931e22' },
  figma: { color: '#f24e1e', label: 'Figma', bg: '#f24e1e22' },
  photoshop: { color: '#31a8ff', label: 'Photoshop', bg: '#31a8ff22' },
  ps: { color: '#31a8ff', label: 'Photoshop', bg: '#31a8ff22' },
  illustrator: { color: '#ff9a00', label: 'Illustrator', bg: '#ff9a0022' },
  ai: { color: '#ff9a00', label: 'Illustrator', bg: '#ff9a0022' },
  premiere: { color: '#9999fb', label: 'Premiere', bg: '#9999fb22' },
  pr: { color: '#9999fb', label: 'Premiere', bg: '#9999fb22' },
  blender: { color: '#e87d0d', label: 'Blender', bg: '#e87d0d22' },
  unity: { color: '#ffffff', label: 'Unity', bg: '#ffffff22' },
  unreal: { color: '#0e1128', label: 'Unreal', bg: '#0e112822' },
  latex: { color: '#008080', label: 'LaTeX', bg: '#00808022' },
  svg: { color: '#ffb300', label: 'SVG', bg: '#ffb30022' },
  markdown: { color: '#38bdf8', label: 'Markdown', bg: '#38bdf822' },
  powershell: { color: '#5391fe', label: 'PowerShell', bg: '#5391fe22' },
  bash: { color: '#4eaa25', label: 'Bash', bg: '#4eaa2522' }
};

function techStackCard(skillsList, params) {
  const { style, palette, hideBorder, borderRadius, animate } = parseParams(params);
  const skills = Array.isArray(skillsList) && skillsList.length > 0
    ? skillsList
    : ['c', 'cpp', 'js', 'ts', 'py', 'rust', 'react', 'next', 'tailwind', 'nodejs', 'git', 'github', 'vscode', 'vercel'];

  // Helper to resolve metadata for a skill
  const getMeta = (item) => {
    const skillKey = typeof item === 'object' ? item.name : String(item);
    const iconUri = typeof item === 'object' ? item.iconUri : null;
    const key = skillKey.toLowerCase();
    const meta = TECH_ICONS[key] || { color: palette.accent, label: skillKey, bg: palette.accent + '22' };
    return { skillKey, iconUri, key, meta };
  };

  // ---------------- STYLE 1: SLEEK HORIZONTAL ROW ----------------
  if (style === 'sleek') {
    const iconSize = 44;
    const gap = 8;
    const paddingX = 24;
    const rowY = 54;
    const width = Math.max(420, paddingX * 2 + skills.length * iconSize + Math.max(0, skills.length - 1) * gap);
    const height = 96;

    const header = `<g>
      ${renderIcon('stack', paddingX, 22, palette.title, 1.1)}
      <text x="${paddingX + 28}" y="36" class="title">Tech Stack</text>
      <text x="${width - paddingX}" y="36" class="muted" text-anchor="end">${skills.length} Skills</text>
    </g>`;

    const rowSvg = skills.map((item, i) => {
      const x = paddingX + i * (iconSize + gap);
      const { iconUri, meta } = getMeta(item);
      const badgeAnim = animate ? 'class="animated-float"' : '';

      return `<g ${badgeAnim}>
        <rect x="${x}" y="${rowY}" width="${iconSize}" height="${iconSize}" rx="12" fill="${meta.bg}" stroke="${meta.color}" stroke-width="1.2" stroke-opacity="0.65" />
        ${iconUri
          ? `<image href="${iconUri}" x="${x + 8}" y="${rowY + 8}" width="28" height="28" />`
          : `<circle cx="${x + iconSize / 2}" cy="${rowY + iconSize / 2}" r="13" fill="${meta.color}33" />
             <text x="${x + iconSize / 2}" y="${rowY + iconSize / 2 + 4}" text-anchor="middle" style="font-size:9px;font-weight:800;fill:${meta.color}">${meta.label.slice(0, 2)}</text>`
        }
        <title>${escapeXml(meta.label)}</title>
      </g>`;
    }).join('\n');

    return wrapper(width, height, `${header}${rowSvg}`, palette, hideBorder, borderRadius, animate);
  }

  // ---------------- STYLE 2: CYBER TERMINAL ----------------
  if (style === 'cyber') {
    const width = 580;
    const itemsPerRow = 4;
    const itemW = 126;
    const itemH = 46;
    const gapX = 10;
    const gapY = 10;
    const paddingX = 24;
    const rows = Math.ceil(skills.length / itemsPerRow);
    const height = 72 + rows * (itemH + gapY) + 12;

    const cyberHdr = `<g>
      <text x="${paddingX}" y="36" class="title" style="font-family:monospace">[TECH_STACK] :: DETECTED (${skills.length})</text>
      <line x1="${paddingX}" y1="48" x2="${width - paddingX}" y2="48" stroke="${palette.accent}" stroke-width="1.5" stroke-dasharray="4,2" />
    </g>`;

    const gridSvg = skills.map((item, i) => {
      const col = i % itemsPerRow;
      const row = Math.floor(i / itemsPerRow);
      const x = paddingX + col * (itemW + gapX);
      const y = 60 + row * (itemH + gapY);
      const { iconUri, meta } = getMeta(item);

      return `<g>
        <rect x="${x}" y="${y}" width="${itemW}" height="${itemH}" fill="${palette.cardBg}" stroke="${meta.color}" stroke-width="1.2" stroke-dasharray="6,2" rx="4" />
        ${iconUri
          ? `<image href="${iconUri}" x="${x + 8}" y="${y + 11}" width="24" height="24" />`
          : renderIcon('stack', x + 10, y + 14, meta.color, 0.9)
        }
        <text x="${x + 38}" y="${y + 24}" style="font-family:monospace;font-size:10.5px;font-weight:700;fill:${meta.color}">[${escapeXml(meta.label.slice(0, 8))}]</text>
        <text x="${x + 38}" y="${y + 37}" style="font-family:monospace;font-size:8.5px;fill:${palette.title}">SYS_OK</text>
      </g>`;
    }).join('\n');

    return wrapper(width, height, `${cyberHdr}${gridSvg}`, palette, hideBorder, borderRadius, animate);
  }

  // ---------------- STYLE 3: COMPACT ICON GRID ----------------
  if (style === 'compact') {
    const itemsPerRow = 8;
    const itemW = 54;
    const itemH = 54;
    const gap = 8;
    const paddingX = 24;
    const width = paddingX * 2 + itemsPerRow * (itemW + gap) - gap; // 520
    const rows = Math.ceil(skills.length / itemsPerRow);
    const height = 64 + rows * (itemH + gap) + 8;

    const header = `<g>
      ${renderIcon('stack', paddingX, 22, palette.title, 1)}
      <text x="${paddingX + 26}" y="36" class="title">Tech Stack</text>
      <text x="${width - paddingX}" y="36" class="muted" text-anchor="end">${skills.length} Items</text>
    </g>`;

    const gridSvg = skills.map((item, i) => {
      const col = i % itemsPerRow;
      const row = Math.floor(i / itemsPerRow);
      const x = paddingX + col * (itemW + gap);
      const y = 52 + row * (itemH + gap);
      const { iconUri, meta } = getMeta(item);

      return `<g text-anchor="middle">
        <rect x="${x}" y="${y}" width="${itemW}" height="${itemH}" rx="14" fill="${meta.bg}" stroke="${meta.color}" stroke-width="1.2" />
        ${iconUri
          ? `<image href="${iconUri}" x="${x + 13}" y="${y + 9}" width="28" height="28" />`
          : `<circle cx="${x + 27}" cy="${y + 23}" r="13" fill="${meta.color}33" />
             <text x="${x + 27}" y="${y + 27}" text-anchor="middle" style="font-size:10px;font-weight:800;fill:${meta.color}">${meta.label.slice(0, 3)}</text>`
        }
        <text x="${x + 27}" y="${y + 46}" class="muted" text-anchor="middle" style="font-size:8px;font-weight:600">${escapeXml(meta.label.slice(0, 6))}</text>
      </g>`;
    }).join('\n');

    return wrapper(width, height, `${header}${gridSvg}`, palette, hideBorder, borderRadius, animate);
  }

  // ---------------- STYLE 4: MODERN CARD GRID (DEFAULT) ----------------
  const width = 560;
  const itemsPerRow = 6;
  const itemW = 76;
  const itemH = 62;
  const gapX = 8;
  const gapY = 10;
  const paddingX = 24;
  const rows = Math.ceil(skills.length / itemsPerRow);
  const height = 68 + rows * (itemH + gapY) + 12;

  const header = `<g>
    ${renderIcon('stack', paddingX, 22, palette.title, 1.1)}
    <text x="${paddingX + 28}" y="36" class="title">Professional Tech Stack</text>
    <text x="${width - paddingX}" y="36" class="muted" text-anchor="end">${skills.length} Technologies</text>
  </g>`;

  const gridSvg = skills.map((item, i) => {
    const col = i % itemsPerRow;
    const row = Math.floor(i / itemsPerRow);
    const x = paddingX + col * (itemW + gapX);
    const y = 56 + row * (itemH + gapY);
    const { iconUri, meta } = getMeta(item);
    const badgeAnim = animate ? 'class="animated-float"' : '';

    return `<g ${badgeAnim}>
      <rect x="${x}" y="${y}" width="${itemW}" height="${itemH}" rx="12" fill="${meta.bg}" stroke="${meta.color}" stroke-width="1.2" stroke-opacity="0.7" />
      ${iconUri
        ? `<image href="${iconUri}" x="${x + 24}" y="${y + 8}" width="28" height="28" />`
        : `<circle cx="${x + 38}" cy="${y + 22}" r="13" fill="${meta.color}33" />
           <text x="${x + 38}" y="${y + 26}" text-anchor="middle" style="font-size:10px;font-weight:800;fill:${meta.color}">${meta.label.slice(0, 3)}</text>`
      }
      <text x="${x + 38}" y="${y + 51}" class="muted" text-anchor="middle" style="font-size:8.5px;font-weight:600">${escapeXml(meta.label.length > 10 ? meta.label.slice(0, 8) + '…' : meta.label)}</text>
    </g>`;
  }).join('\n');

  return wrapper(width, height, `${header}${gridSvg}`, palette, hideBorder, borderRadius, animate);
}

export default { statsCard, topLangsCard, streakCard, pinCard, topReposCard, achievementsCard, contributionsCard, techStackCard, errorCard, THEMES };

