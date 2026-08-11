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
  code: `<path d="M4.7 3.3L0 8L4.7 12.7L6.1 11.3L2.8 8L6.1 4.7L4.7 3.3ZM11.3 3.3L9.9 4.7L13.2 8L9.9 11.3L11.3 12.7L16 8L11.3 3.3Z"/>`
};

function parseParams(paramObj) {
  if (typeof paramObj === 'string') {
    return { style: paramObj.toLowerCase(), theme: 'default' };
  }
  const opts = paramObj || {};
  const style = String(opts.style || opts.layout || 'classic').toLowerCase();
  const themeKey = String(opts.theme || 'default').toLowerCase();
  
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

  return { style, palette, hideBorder, borderRadius };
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

function wrapper(width, height, body, palette, hideBorder = false, borderRadius = 14) {
  const bgStops = palette.bg.length > 1
    ? `<stop offset="0%" stop-color="${palette.bg[0]}" />
       <stop offset="100%" stop-color="${palette.bg[1]}" />`
    : `<stop offset="0%" stop-color="${palette.bg[0]}" />
       <stop offset="100%" stop-color="${palette.bg[0]}" />`;

  const borderAttr = hideBorder ? 'stroke="none"' : `stroke="${palette.border}" stroke-width="1.5"`;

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
  const { style, palette, hideBorder, borderRadius } = parseParams(params);
  const width = 500;
  const height = 76 + repos.length * 42;

  const header = `<g>
    ${renderIcon('repo', 28, 22, palette.title, 1.1)}
    <text x="52" y="36" class="title">Top Repositories</text>
  </g>`;

  const items = repos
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

  return wrapper(width, height, `${header}${items}`, palette, hideBorder, borderRadius);
}

export default { statsCard, topLangsCard, streakCard, pinCard, topReposCard, errorCard, THEMES };
