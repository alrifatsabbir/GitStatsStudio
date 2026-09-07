// High-performance, highly customizable SVG Card Generator for GitHub README stats.
// Supports 24+ themes, custom palettes, custom fonts, animations, and 12+ card categories.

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
  dracula: {
    bg: ['#1e1f29', '#282a36'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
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
    cardBg: 'rgba(255, 255, 255, 0.06)',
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
    cardBg: 'rgba(255, 0, 127, 0.08)',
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
    cardBg: 'rgba(255, 255, 255, 0.06)',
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
    cardBg: 'rgba(255, 255, 255, 0.05)',
    border: 'rgba(16, 185, 129, 0.3)',
    title: '#34d399',
    text: '#ecfdf5',
    muted: '#6ee7b7',
    accent: '#10b981',
    icon: '#34d399',
    shadow: 'rgba(16, 185, 129, 0.3)',
  },
  sunset: {
    bg: ['#1f0a17', '#361027'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
    border: 'rgba(251, 113, 133, 0.3)',
    title: '#fb7185',
    text: '#fff1f2',
    muted: '#fda4af',
    accent: '#f97316',
    icon: '#fb7185',
    shadow: 'rgba(251, 113, 133, 0.35)',
  },
  tokyonight: {
    bg: ['#16161e', '#1a1b26'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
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
    border: 'rgba(255, 255, 255, 0.15)',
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
  'catppuccin-mocha': {
    bg: ['#1e1e2e', '#181825'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
    border: '#45475a',
    title: '#cba6f7',
    text: '#cdd6f4',
    muted: '#a6adc8',
    accent: '#89b4fa',
    icon: '#f5c2e7',
    shadow: 'rgba(0, 0, 0, 0.5)',
  },
  'catppuccin-latte': {
    bg: ['#eff1f5', '#e6e9ef'],
    cardBg: '#dce0e8',
    border: '#ccd0da',
    title: '#8839ef',
    text: '#4c4f69',
    muted: '#6c6f85',
    accent: '#1e66f5',
    icon: '#ea76cb',
    shadow: 'rgba(0, 0, 0, 0.08)',
  },
  'one-dark': {
    bg: ['#21252b', '#282c34'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
    border: '#3e4451',
    title: '#61afef',
    text: '#abb2bf',
    muted: '#5c6370',
    accent: '#98c379',
    icon: '#e5c07b',
    shadow: 'rgba(0, 0, 0, 0.5)',
  },
  'rose-pine': {
    bg: ['#191724', '#1f1d2e'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
    border: '#403d52',
    title: '#ebbcba',
    text: '#e0def4',
    muted: '#908caa',
    accent: '#31748f',
    icon: '#9ccfd8',
    shadow: 'rgba(0, 0, 0, 0.5)',
  },
  'gruvbox-dark': {
    bg: ['#282828', '#1d2021'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
    border: '#504945',
    title: '#fabd2f',
    text: '#ebdbb2',
    muted: '#a89984',
    accent: '#fe8019',
    icon: '#8ec07c',
    shadow: 'rgba(0, 0, 0, 0.5)',
  },
  moonlight: {
    bg: ['#191a2a', '#212337'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
    border: '#444a73',
    title: '#c8d3f5',
    text: '#e2e8f0',
    muted: '#828bb8',
    accent: '#86e1fc',
    icon: '#c099ff',
    shadow: 'rgba(0, 0, 0, 0.5)',
  },
  'hyper-neon': {
    bg: ['#050811', '#0b1120'],
    cardBg: 'rgba(34, 197, 94, 0.06)',
    border: '#22c55e',
    title: '#4ade80',
    text: '#f0fdf4',
    muted: '#86efac',
    accent: '#ec4899',
    icon: '#a855f7',
    shadow: 'rgba(34, 197, 94, 0.35)',
  },
  'midnight-blue': {
    bg: ['#030712', '#0a1026'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
    border: '#1d2e68',
    title: '#60a5fa',
    text: '#f8fafc',
    muted: '#93c5fd',
    accent: '#3b82f6',
    icon: '#93c5fd',
    shadow: 'rgba(0, 0, 0, 0.6)',
  },
  aurora: {
    bg: ['#011627', '#022b3a'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
    border: 'rgba(0, 242, 254, 0.3)',
    title: '#4facfe',
    text: '#e0f7fa',
    muted: '#80deea',
    accent: '#00f2fe',
    icon: '#4facfe',
    shadow: 'rgba(0, 242, 254, 0.3)',
  },
  'matrix-green': {
    bg: ['#020b05', '#04180a'],
    cardBg: 'rgba(0, 255, 65, 0.06)',
    border: '#00ff41',
    title: '#00ff41',
    text: '#a3e635',
    muted: '#4ade80',
    accent: '#22c55e',
    icon: '#00ff41',
    shadow: 'rgba(0, 255, 65, 0.35)',
  },
  'blood-orange': {
    bg: ['#1c0808', '#2e0e0e'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
    border: 'rgba(249, 115, 22, 0.35)',
    title: '#fb923c',
    text: '#fff7ed',
    muted: '#fdba74',
    accent: '#ef4444',
    icon: '#fb923c',
    shadow: 'rgba(249, 115, 22, 0.35)',
  },
  cobalt: {
    bg: ['#002240', '#001933'],
    cardBg: 'rgba(255, 255, 255, 0.06)',
    border: '#ffc600',
    title: '#ffc600',
    text: '#ffffff',
    muted: '#99c2ff',
    accent: '#ff9d00',
    icon: '#00ffff',
    shadow: 'rgba(255, 198, 0, 0.25)',
  },
  'solarized-dark': {
    bg: ['#002b36', '#073642'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
    border: '#586e75',
    title: '#268bd2',
    text: '#839496',
    muted: '#657b83',
    accent: '#2aa198',
    icon: '#b58900',
    shadow: 'rgba(0, 0, 0, 0.4)',
  },
  monokai: {
    bg: ['#272822', '#1e1f1c'],
    cardBg: 'rgba(255, 255, 255, 0.05)',
    border: '#49483e',
    title: '#f92672',
    text: '#f8f8f2',
    muted: '#75715e',
    accent: '#a6e22e',
    icon: '#66d9ef',
    shadow: 'rgba(0, 0, 0, 0.5)',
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
  sun: `<path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0v2M8 14v2M0 8h2M14 8h2M2.34 2.34l1.42 1.42M12.24 12.24l1.42 1.42M2.34 13.66l1.42-1.42M12.24 3.76l1.42-1.42"/>`,
  terminal: `<path d="M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2zm4 3.5a.5.5 0 0 0-.8.6L5.4 8.5 3.2 10.9a.5.5 0 1 0 .8.6l2.5-2.7a.5.5 0 0 0 0-.6L4 5.5zm4 6a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1H8z"/>`,
  stack: `<path d="M8 0L0 4L8 8L16 4L8 0ZM0 8L8 12L16 8M0 12L8 16L16 12"/>`,
};

// Clean Vector Glyphs for Tech Stack Icons
const TECH_GLYPHS = {
  js: `<path d="M3 3h18v18H3V3zm13.2 13.5c1.4 0 2.3-.7 2.8-1.7l-1.8-1c-.3.6-.6.9-1 .9-.5 0-.8-.3-.8-.7 0-.5.4-.7 1.3-1.1 1.5-.6 2.3-1.3 2.3-2.6 0-1.4-1.1-2.4-2.7-2.4-1.5 0-2.4.7-2.9 1.7l1.7 1.1c.3-.5.6-.8 1.1-.8.5 0 .8.3.8.7 0 .4-.3.6-1.1 1-1.6.7-2.4 1.3-2.4 2.6 0 1.5 1.1 2.3 2.7 2.3zm-5.7-.1V9.5H8.7v4.7c0 1.1-.5 1.5-1.4 1.5-.4 0-.8-.1-1.1-.3l-.4 1.7c.5.3 1.2.4 1.9.4 1.8 0 2.8-1 2.8-2.9z"/>`,
  ts: `<path d="M3 3h18v18H3V3zm13.3 13.5c1.4 0 2.3-.7 2.8-1.7l-1.8-1c-.3.6-.6.9-1 .9-.5 0-.8-.3-.8-.7 0-.5.4-.7 1.3-1.1 1.5-.6 2.3-1.3 2.3-2.6 0-1.4-1.1-2.4-2.7-2.4-1.5 0-2.4.7-2.9 1.7l1.7 1.1c.3-.5.6-.8 1.1-.8.5 0 .8.3.8.7 0 .4-.3.6-1.1 1-1.6.7-2.4 1.3-2.4 2.6 0 1.5 1.1 2.3 2.7 2.3zm-6.1-7H8.5v8.9H6.4V9.5H4.7V7.8h5.5v1.7z"/>`,
  py: `<path d="M11.9 2c-3.1 0-5 1.3-5 3.8v2.2h5v1H5.4C3 9 1 10.9 1 13.4c0 2.8 2 4.6 4.9 4.6h1.7v-2.3c0-2.2 1.8-3.9 4-3.9h4.3c1.5 0 2.7-1.2 2.7-2.7V5.8c0-2.5-1.9-3.8-5-3.8h-1.7zm-2.2 1.8c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zm2.4 18.2c3.1 0 5-1.3 5-3.8V16h-5v-1h6.5c2.4 0 4.4-1.9 4.4-4.4 0-2.8-2-4.6-4.9-4.6h-1.7v2.3c0 2.2-1.8 3.9-4 3.9h-4.3c-1.5 0-2.7 1.2-2.7 2.7v3.3c0 2.5 1.9 3.8 5 3.8h1.7zm2.2-1.8c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z"/>`,
  react: `<path d="M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm9.6 2.5c-.2-1.6-1.5-3.2-3.4-4.4 1-1.4 1.5-2.8 1.4-3.8-.2-1.3-1.4-2.1-3.2-2.1-1.3 0-2.8.5-4.4 1.5C10.6 2.2 9.2 1.7 8.2 1.7c-1.8 0-3 .8-3.2 2.1-.1 1 .4 2.4 1.4 3.8-1.9 1.2-3.2 2.8-3.4 4.4-.2 1.6.7 3.1 2.3 4.1-1 1.4-1.5 2.8-1.4 3.8.2 1.3 1.4 2.1 3.2 2.1 1.3 0 2.8-.5 4.4-1.5 1.4 1 2.8 1.5 3.8 1.5 1.8 0 3-.8 3.2-2.1.1-1-.4-2.4-1.4-3.8 1.9-1.2 3.2-2.8 3.5-4.1zm-9.6 8.5c-1 0-2.3-.4-3.6-1.3 1.4-1 2.7-2.3 3.6-3.7.9 1.4 2.2 2.7 3.6 3.7-1.3.9-2.6 1.3-3.6 1.3zm-5.7-4.1c-1.2-.8-1.9-1.8-1.7-2.9.2-1.1 1.3-2.3 2.9-3.3.3 1.7.9 3.5 1.8 5-1.2.8-2.2 1.2-3 1.2zm11.4 0c-.8 0-1.8-.4-3-1.2.9-1.5 1.5-3.3 1.8-5 1.6 1 2.7 2.2 2.9 3.3.2 1.1-.5 2.1-1.7 2.9zM12 3.5c1 0 2.3.4 3.6 1.3-1.4 1-2.7 2.3-3.6 3.7-.9-1.4-2.2-2.7-3.6-3.7 1.3-.9 2.6-1.3 3.6-1.3z"/>`,
  next: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.6 14.8l-5.6-7.8v7.8H8V7.2h2.2l5.4 7.5V7.2h2v9.6h-2z"/>`,
  tailwind: `<path d="M12 6c-3.6 0-5.8 1.8-6.6 5.4 1.3-1.8 2.9-2.4 4.7-1.8.8.3 1.4.9 2 1.6 1.1 1.1 2.4 2.4 5.3 2.4 3.6 0 5.8-1.8 6.6-5.4-1.3 1.8-2.9 2.4-4.7 1.8-.8-.3-1.4-.9-2-1.6-1.1-1.1-2.4-2.4-5.3-2.4zm-6.6 6c-3.6 0-5.8 1.8-6.6 5.4 1.3-1.8 2.9-2.4 4.7-1.8.8.3 1.4.9 2 1.6 1.1 1.1 2.4 2.4 5.3 2.4 3.6 0 5.8-1.8 6.6-5.4-1.3 1.8-2.9 2.4-4.7 1.8-.8-.3-1.4-.9-2-1.6-1.1-1.1-2.4-2.4-5.3-2.4z"/>`,
  nodejs: `<path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2zm5.7 13.7l-5.7 3.3-5.7-3.3V8.3L12 5l5.7 3.3v7.4z"/>`,
  git: `<path d="M21.6 10.9L13.1 2.4c-.6-.6-1.5-.6-2.1 0L8.7 4.7l2.8 2.8c.6-.2 1.4 0 1.9.5.5.5.7 1.3.5 1.9l2.7 2.7c.6-.2 1.4 0 1.9.5.8.8.8 2.1 0 2.9-.8.8-2.1.8-2.9 0-.6-.6-.7-1.4-.5-2.1L12.4 10.2v4.6c.2.2.4.5.4.8 0 1.2-1 2.1-2.1 2.1-1.2 0-2.1-1-2.1-2.1 0-.9.6-1.7 1.4-2V8.9L7.3 6.2 2.4 11c-.6.6-.6 1.5 0 2.1l8.5 8.5c.6.6 1.5.6 2.1 0l8.6-8.6c.6-.6.6-1.5 0-2.1z"/>`,
  github: `<path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>`,
  vscode: `<path d="M17.8 2.2L12.5 7 5.6 1.7 2 3.6v16.8l3.6 1.9 6.9-5.3 5.3 4.8 3.7-1.7V3.9l-3.7-1.7zm.7 13.8l-4.5-3.5 4.5-3.5v7zM5.5 14.8l-1.5-.9V10.1l1.5-.9 3.5 2.8-3.5 2.8z"/>`,
  vercel: `<path d="M12 2L2 19.8h20L12 2z"/>`,
  c: `<path d="M14.5 4.5A7.5 7.5 0 0 0 7 12a7.5 7.5 0 0 0 7.5 7.5c3.2 0 5.8-1.8 6.9-4.5h-3.4c-.8 1.4-2.1 2.2-3.5 2.2-2.8 0-5-2.3-5-5.2s2.2-5.2 5-5.2c1.4 0 2.7.8 3.5 2.2h3.4C20.3 6.3 17.7 4.5 14.5 4.5z"/>`,
  cpp: `<path d="M11 4.5A7.5 7.5 0 0 0 3.5 12a7.5 7.5 0 0 0 7.5 7.5c3.2 0 5.8-1.8 6.9-4.5h-3.4c-.8 1.4-2.1 2.2-3.5 2.2-2.8 0-5-2.3-5-5.2s2.2-5.2 5-5.2c1.4 0 2.7.8 3.5 2.2h3.4C16.8 6.3 14.2 4.5 11 4.5zm7 4.5h1.5v2H21v1.5h-1.5v2H18v-2h-2V11h2V9z"/>`,
  rust: `<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.5 13.2h-1.8l-1.7-2.8h-1.5v2.8H9.8V8.8h3.4c2.2 0 3.3 1 3.3 2.6 0 1.2-.6 2-1.7 2.4l1.7 3.4zm-3.5-5H11.5v2.2H13c.9 0 1.5-.4 1.5-1.1 0-.7-.6-1.1-1.5-1.1z"/>`,
  docker: `<path d="M22 11.5c-.4-.3-1.3-.4-2.2-.1-.3-.6-.8-1.2-1.4-1.5l-.6-.4-.3.7c-.4 1-.2 2.1.4 3-1 .6-2.5.6-4.5.6H2.6c-.4 1.7.2 3.5 1.5 4.8 1.8 1.8 4.6 2.4 7.9 2.4 6.2 0 10.7-3.4 11.4-9.3.4 0 .9-.1 1.2-.2l-.6-1-.7 1zm-10-6h-2v2h2v-2zm3 0h-2v2h2v-2zm-6 0H7v2h2v-2zm6 3h-2v2h2v-2zm-3 0h-2v2h2v-2zm-3 0H7v2h2v-2zm-3 0H4v2h2v-2zm9 3h-2v2h2v-2z"/>`,
  postgres: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.8 14.2c-1.2.8-2.6 1.1-3.8 1.1-3.3 0-5.5-2.2-5.5-5.5 0-3.4 2.3-5.5 5.5-5.5 1.3 0 2.6.4 3.7 1.2l-1.2 1.8c-.8-.6-1.6-.9-2.5-.9-2.1 0-3.4 1.4-3.4 3.4 0 2 1.3 3.4 3.4 3.4.9 0 1.8-.3 2.6-.9l1.2 1.9z"/>`,
  mongodb: `<path d="M12 1.5s-6 6.5-6 11.5c0 4.2 3.1 7.5 6 9.5 2.9-2 6-5.3 6-9.5 0-5-6-11.5-6-11.5zm.5 17.5v-6.5h2c-.5 3-2 6.5-2 6.5z"/>`,
  redis: `<path d="M12 2L2 7l10 5 10-5-10-5zM2 12l10 5 10-5M2 17l10 5 10-5"/>`,
  aws: `<path d="M7 14c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm10 0c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm4.5 4.5c-4.2 2.5-9.3 2.5-13.5 0l-.8 1.2c4.7 2.8 10.4 2.8 15.1 0l-.8-1.2z"/>`,
  figma: `<path d="M8 2h4v5H8V2zm0 5h4v5H8V7zm0 5h4v5H8v-5zm0 5h4a2.5 2.5 0 0 1-2.5 2.5A2.5 2.5 0 0 1 8 17zm4-15h4a2.5 2.5 0 0 1 0 5h-4V2zm0 5h4a2.5 2.5 0 0 1 0 5h-4V7z"/>`,
  supabase: `<path d="M11.5 2.5L3 13.5h7.5L9.5 21.5 18 10.5h-7.5l1-8z"/>`,
};

function parseParams(paramObj) {
  if (typeof paramObj === 'string') {
    return {
      style: paramObj.toLowerCase(),
      theme: 'default',
      animate: false,
      fontFamily: 'Inter',
      scale: 1,
      customWidth: null,
      customHeight: null,
      responsive: false,
      borderRadius: 16,
      hideBorder: false,
      palette: THEMES.default,
      dimOpts: {},
    };
  }
  const opts = paramObj || {};
  const style = String(opts.style || opts.layout || 'modern').toLowerCase();
  const themeKey = String(opts.theme || 'default').toLowerCase();
  const animate = opts.animate === 'true' || opts.animations === 'true' || opts.animated === 'true';
  const fontFamily = opts.font_family || opts.font || 'Inter';
  const scale = opts.scale ? Math.min(2.5, Math.max(0.5, parseFloat(opts.scale) || 1)) : 1;
  const customWidth = opts.card_width || opts.width ? parseInt(opts.card_width || opts.width, 10) : null;
  const customHeight = opts.card_height || opts.height ? parseInt(opts.card_height || opts.height, 10) : null;
  const responsive = opts.responsive === 'true' || opts.responsive === '1' || opts.fluid === 'true';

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
  const borderRadius = opts.border_radius !== undefined && opts.border_radius !== null ? parseInt(opts.border_radius, 10) : 16;

  const dimOpts = { customWidth, customHeight, scale, responsive };

  return { style, palette, hideBorder, borderRadius, animate, fontFamily, scale, customWidth, customHeight, responsive, dimOpts };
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

function wrapper(width, height, body, palette, hideBorder = false, borderRadius = 16, animate = false, fontFamily = 'Inter', dimOpts = {}) {
  const bgStops = palette.bg.length > 1
    ? `<stop offset="0%" stop-color="${palette.bg[0]}" />
       <stop offset="100%" stop-color="${palette.bg[1]}" />`
    : `<stop offset="0%" stop-color="${palette.bg[0]}" />
       <stop offset="100%" stop-color="${palette.bg[0]}" />`;

  const borderAttr = hideBorder ? 'stroke="none"' : `stroke="${palette.border}" stroke-width="1"`;

  const scale = typeof dimOpts === 'object' && dimOpts.scale ? dimOpts.scale : 1;
  const customWidth = typeof dimOpts === 'object' && dimOpts.customWidth ? dimOpts.customWidth : (typeof dimOpts === 'object' && dimOpts.width ? dimOpts.width : null);
  const customHeight = typeof dimOpts === 'object' && dimOpts.customHeight ? dimOpts.customHeight : (typeof dimOpts === 'object' && dimOpts.height ? dimOpts.height : null);
  const isResponsive = typeof dimOpts === 'object' && (dimOpts.responsive === true || dimOpts.responsive === 'true' || dimOpts.responsive === '1');

  let outputWidth = width;
  let outputHeight = height;

  if (isResponsive) {
    outputWidth = '100%';
    outputHeight = '100%';
  } else if (customWidth && customHeight) {
    outputWidth = parseInt(customWidth, 10);
    outputHeight = parseInt(customHeight, 10);
  } else if (customWidth) {
    outputWidth = parseInt(customWidth, 10);
    outputHeight = Math.round(height * (outputWidth / width));
  } else if (customHeight) {
    outputHeight = parseInt(customHeight, 10);
    outputWidth = Math.round(width * (outputHeight / height));
  } else if (scale && scale !== 1) {
    outputWidth = Math.round(width * scale);
    outputHeight = Math.round(height * scale);
  }

  const animCss = animate ? `
    @keyframes pulseGlow {
      0%, 100% { opacity: 0.85; filter: drop-shadow(0 0 2px ${palette.accent}); }
      50% { opacity: 1; filter: drop-shadow(0 0 8px ${palette.title}); }
    }
    @keyframes floatBadge {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-2.5px); }
    }
    @keyframes typingCursor {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
    .animated-pulse { animation: pulseGlow 3s ease-in-out infinite; }
    .animated-float { animation: floatBadge 3.5s ease-in-out infinite; transform-origin: center; }
    .typing-cursor { animation: typingCursor 0.8s infinite; }
  ` : '';

  return `<svg width="${outputWidth}" height="${outputHeight}" viewBox="0 0 ${width} ${height}" fill="none" preserveAspectRatio="xMidYMid meet" style="max-width: 100%; height: auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      ${bgStops}
    </linearGradient>
    <filter id="dropShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="8" stdDeviation="14" flood-color="${palette.shadow}" />
    </filter>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${palette.accent}" />
      <stop offset="100%" stop-color="${palette.title}" />
    </linearGradient>
  </defs>
  <style>
    .title { font: 700 16px '${fontFamily}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Ubuntu, sans-serif; fill: ${palette.title}; }
    .label { font: 500 12px '${fontFamily}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Ubuntu, sans-serif; fill: ${palette.muted}; }
    .value { font: 700 15px '${fontFamily}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Ubuntu, sans-serif; fill: ${palette.text}; }
    .bold-val { font: 800 22px '${fontFamily}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Ubuntu, sans-serif; fill: ${palette.accent}; }
    .muted { font: 400 11px '${fontFamily}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Ubuntu, sans-serif; fill: ${palette.muted}; }
    .card-box { fill: ${palette.cardBg}; stroke: ${palette.border}; stroke-width: 1px; }
    ${animCss}
  </style>
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="${borderRadius}" fill="url(#bgGrad)" ${borderAttr} filter="url(#dropShadow)" />
  ${body}
</svg>`;
}

// ---------------- Error SVG Card ----------------
function errorCard(message, title = "Card Generation Error", params = {}) {
  const { palette, borderRadius, fontFamily, dimOpts } = parseParams(params);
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
      <text x="38" y="119" class="muted" style="fill:${palette.muted}">Tip: Check parameters (username / repository name / whitelist)</text>
    </g>`,
    palette,
    false,
    borderRadius,
    false,
    fontFamily,
    dimOpts
  );
}

// ---------------- 1. Profile Stats Card ----------------
function statsCard(stats, params) {
  const { style, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts } = parseParams(params);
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
      <rect x="16" y="16" width="${leftW - 24}" height="${height - 32}" rx="12" class="card-box" />
      <text x="${leftW / 2 + 4}" y="52" class="title" text-anchor="middle" style="font-size:15px">${escapeXml(stats.name)}</text>
      <rect x="${leftW / 2 - 20}" y="62" width="48" height="3" rx="1.5" fill="${palette.accent}" />
      <text x="${leftW / 2 + 4}" y="104" class="bold-val" text-anchor="middle">${stats.repos}</text>
      <text x="${leftW / 2 + 4}" y="124" class="label" text-anchor="middle">Repositories</text>
    </g>`;

    return wrapper(width, height, `${header}${rowsSvg}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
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
          <rect x="${x}" y="${y}" width="134" height="54" rx="12" class="card-box" />
          <circle cx="${x + 22}" cy="${y + 27}" r="12" fill="${palette.accent}15" />
          ${renderIcon(item.icon, x + 14, y + 19, palette.icon, 1)}
          <text x="${x + 42}" y="${y + 25}" class="value">${item.val}</text>
          <text x="${x + 14}" y="${y + 45}" class="muted" style="font-size:10px">${escapeXml(item.label)}</text>
        </g>`;
      })
      .join('\n');

    const hdr = `<g>
      ${renderIcon('contrib', 24, 24, palette.accent, 1.2)}
      <text x="52" y="38" class="title">${escapeXml(stats.name)}'s Overview</text>
      <text x="${width - 24}" y="38" class="muted" text-anchor="end">${stats.repos} Repositories</text>
    </g>`;

    return wrapper(width, height, `${hdr}${gridSvg}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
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
          <rect x="${x}" y="${y}" width="134" height="56" fill="${palette.cardBg}" stroke="${palette.accent}" stroke-width="1" stroke-dasharray="100, 4" rx="6" />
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

    return wrapper(width, height, `${hdr}${cyberGrid}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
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
    <rect x="28" y="52" width="140" height="3" rx="1.5" fill="url(#accentGrad)" />
    <text x="${width - 28}" y="42" class="muted" text-anchor="end">Repos: ${stats.repos} • Stars: ${stats.stars}</text>
  </g>`;

  return wrapper(width, height, `${header}${rowsSvg}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
}

// ---------------- 2. Developer Rank & Grade Card ----------------
function rankCard(stats, params) {
  const { style, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts } = parseParams(params);
  const width = 500;
  const height = 190;
  const rank = stats.rank || { level: 'A+', title: 'Senior Architect', percentile: 94.2, score: 2450, color: '#a855f7' };

  const strokeDash = 2 * Math.PI * 46;
  const dashOffset = strokeDash - (strokeDash * (rank.percentile / 100));
  const animRing = animate ? `style="transition: stroke-dashoffset 1.5s ease-in-out;"` : '';

  const header = `<g>
    ${renderIcon('trophy', 28, 22, palette.title, 1.1)}
    <text x="52" y="36" class="title">${escapeXml(stats.name)}'s Developer Rank</text>
    <text x="${width - 28}" y="36" class="muted" text-anchor="end">Top ${((100 - rank.percentile) || 1).toFixed(1)}% Worldwide</text>
  </g>`;

  const ringSvg = `<g transform="translate(85, 115)">
    <circle cx="0" cy="0" r="46" fill="none" stroke="${palette.cardBg}" stroke-width="8" />
    <circle cx="0" cy="0" r="46" fill="none" stroke="${rank.color}" stroke-width="8"
      stroke-dasharray="${strokeDash}" stroke-dashoffset="${dashOffset}" stroke-linecap="round"
      transform="rotate(-90)" ${animRing} />
    <text x="0" y="11" text-anchor="middle" style="font-size:32px;font-weight:900;fill:${rank.color}">${rank.level}</text>
  </g>`;

  const statsBreakdown = `<g transform="translate(170, 72)">
    <rect x="0" y="0" width="${width - 198}" height="92" rx="12" class="card-box" />
    <text x="16" y="26" class="title" style="font-size:15px;fill:${rank.color}">${rank.title}</text>
    <text x="16" y="46" class="muted">Composite Developer Score: <tspan class="value">${rank.score.toLocaleString()}</tspan></text>
    <line x1="16" y1="56" x2="${width - 230}" y2="56" stroke="${palette.border}" stroke-width="1"/>
    <text x="16" y="75" class="label" style="font-size:11.5px">★ ${stats.stars} Stars  •  ⑂ ${stats.commits} Commits  •  ⚡ ${stats.prs} PRs</text>
  </g>`;

  return wrapper(width, height, `${header}${ringSvg}${statsBreakdown}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
}

// ---------------- 3. Coding Habits & Diurnal Commit Hours Card ----------------
function habitsCard(habits, params) {
  const { style, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts } = parseParams(params);
  const width = 540;
  const height = 210;

  const header = `<g>
    ${renderIcon('sun', 28, 22, palette.title, 1.1)}
    <text x="52" y="36" class="title">${escapeXml(habits.name)}'s Coding Habits</text>
    <text x="${width - 28}" y="36" class="muted" text-anchor="end">Peak: ${habits.mostActiveDay}s</text>
  </g>`;

  const periods = [
    { key: 'morning', label: 'Morning (06–12)', val: habits.diurnal?.morning?.percent || 25, color: '#f59e0b' },
    { key: 'afternoon', label: 'Afternoon (12–18)', val: habits.diurnal?.afternoon?.percent || 40, color: '#38bdf8' },
    { key: 'evening', label: 'Evening (18–00)', val: habits.diurnal?.evening?.percent || 25, color: '#818cf8' },
    { key: 'night', label: 'Night Owl (00–06)', val: habits.diurnal?.night?.percent || 10, color: '#ec4899' },
  ];

  const maxBarWidth = 260;
  const rowsSvg = periods.map((p, i) => {
    const y = 74 + i * 28;
    const barW = Math.max(8, (p.val / 100) * maxBarWidth);
    return `<g>
      <text x="28" y="${y}" class="label" style="font-size:11.5px">${p.label}</text>
      <rect x="180" y="${y - 11}" width="${maxBarWidth}" height="10" rx="5" fill="${palette.cardBg}" />
      <rect x="180" y="${y - 11}" width="${barW}" height="10" rx="5" fill="${p.color}" />
      <text x="${180 + maxBarWidth + 14}" y="${y}" class="value" style="font-size:12px">${p.val}%</text>
    </g>`;
  }).join('\n');

  const footer = `<g transform="translate(28, 188)">
    <rect x="0" y="0" width="${width - 56}" height="1" fill="${palette.border}" />
  </g>`;

  return wrapper(width, height, `${header}${rowsSvg}${footer}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
}

// ---------------- 4. Profile Trophies Showcase Card ----------------
function trophiesCard(data, params) {
  const { style, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts } = parseParams(params);
  const width = 560;
  const height = 200;
  const trophies = (data.trophies || []).slice(0, 6);

  const header = `<g>
    ${renderIcon('trophy', 28, 22, palette.title, 1.1)}
    <text x="52" y="36" class="title">${escapeXml(data.name)}'s GitHub Trophies</text>
    <text x="${width - 28}" y="36" class="muted" text-anchor="end">${trophies.length} Trophies Earned</text>
  </g>`;

  const gridSvg = trophies.map((t, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 28 + col * 172;
    const y = 62 + row * 62;
    const animFloat = animate ? 'class="animated-float"' : '';

    return `<g ${animFloat}>
      <rect x="${x}" y="${y}" width="160" height="54" rx="12" class="card-box" />
      <circle cx="${x + 22}" cy="${y + 27}" r="14" fill="${t.color}22" stroke="${t.color}" stroke-width="1.2" />
      ${renderIcon(t.icon, x + 14, y + 19, t.color, 1)}
      <text x="${x + 44}" y="${y + 22}" class="value" style="font-size:11.5px;font-weight:700">${escapeXml(t.category)}</text>
      <text x="${x + 44}" y="${y + 38}" class="muted" style="font-size:10px;fill:${t.color};font-weight:600">${escapeXml(t.tier)} (${t.val})</text>
    </g>`;
  }).join('\n');

  return wrapper(width, height, `${header}${gridSvg}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
}

// ---------------- 5. Dynamic Animated Typing Banner Card (PRO MULTI-LINE UPGRADE) ----------------
function typingCard(lines = [], params) {
  const { style, palette, hideBorder, borderRadius, fontFamily, animate, dimOpts } = parseParams(params);
  
  let rawLinesList = lines;
  if (typeof rawLinesList === 'string') {
    rawLinesList = rawLinesList.split(/[;\n\r]+/).map((s) => s.trim()).filter(Boolean);
  } else if (Array.isArray(rawLinesList)) {
    rawLinesList = rawLinesList.flatMap((item) => String(item).split(/[;\n\r]+/)).map((s) => s.trim()).filter(Boolean);
  }
  
  const displayLines = rawLinesList.length > 0
    ? rawLinesList
    : ["Building Next-Gen Web Experiences", "Full-Stack Engineer & Designer", "Open Source Builder"];

  const charWidth = 9.0;
  const maxChars = Math.max(...displayLines.map((l) => l.length), 20);
  const minWidth = 540;
  const calculatedWidth = Math.max(minWidth, Math.min(960, Math.round(maxChars * charWidth + 110)));
  
  const lineHeight = 28;
  const startY = 72;
  const height = startY + (displayLines.length - 1) * lineHeight + 24;

  const headerBar = `<g>
    <circle cx="28" cy="24" r="5" fill="#ff5f56" />
    <circle cx="44" cy="24" r="5" fill="#ffbd2e" />
    <circle cx="60" cy="24" r="5" fill="#27c93f" />
    <text x="${calculatedWidth / 2}" y="28" class="muted" text-anchor="middle" style="font-size:11px;font-family:monospace;letter-spacing:1px;opacity:0.75">zsh — ${displayLines.length} lines</text>
    <line x1="16" y1="40" x2="${calculatedWidth - 16}" y2="40" stroke="${palette.border}" stroke-width="1" />
  </g>`;

  const promptSymbols = ['~ $', '➜', '⚡', '❯', '◆', '▶'];

  const rows = displayLines.map((line, i) => {
    const y = startY + i * lineHeight;
    const isLast = i === displayLines.length - 1;
    const prompt = style === 'cyber'
      ? `[0${i + 1}] ~ $`
      : promptSymbols[i % promptSymbols.length];
    
    const promptWidth = style === 'cyber' ? 68 : 36;
    const textX = 26 + promptWidth;
    const lineCursorX = Math.round(textX + line.length * charWidth + 4);
    const lineCursor = isLast
      ? `<rect x="${lineCursorX}" y="${y - 12}" width="7" height="16" fill="${palette.accent}" class="typing-cursor" />`
      : '';

    const animStyle = animate ? `style="animation: pulseGlow 3s ease-in-out infinite; animation-delay: ${i * 0.2}s"` : '';

    return `<g ${animStyle}>
      <text x="26" y="${y}" style="font-family:'JetBrains Mono', monospace;font-size:13.5px;font-weight:700;fill:${palette.accent}">${escapeXml(prompt)}</text>
      <text x="${textX}" y="${y}" class="title" style="font-family:'JetBrains Mono', monospace;font-size:13.5px;font-weight:600;letter-spacing:0.2px;fill:${palette.title}">
        ${escapeXml(line)}
      </text>
      ${lineCursor}
    </g>`;
  }).join('\n');

  return wrapper(calculatedWidth, height, `${headerBar}${rows}`, palette, hideBorder, borderRadius, true, fontFamily, dimOpts);
}

// ---------------- 6. Top Languages Card ----------------
function topLangsCard(rawLangs, params) {
  const { style, palette, hideBorder, borderRadius, fontFamily, animate, dimOpts } = parseParams(params);
  const width = 440;

  // 1. Process hide filter (e.g. "html,css" or "HTML, CSS")
  const hideParam = params?.hide || params?.hide_langs || params?.hide_languages || '';
  const hideList = hideParam
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  let filtered = (Array.isArray(rawLangs) ? rawLangs : []).filter((l) => {
    if (!l || !l.name) return false;
    const nameLower = l.name.toLowerCase();
    return !hideList.includes(nameLower);
  });

  // 2. Recalculate percentages among remaining languages
  const totalWeight = filtered.reduce((acc, l) => acc + (typeof l.size === 'number' && l.size > 0 ? l.size : (l.percent || 0)), 0) || 1;
  filtered = filtered.map((l) => {
    const weight = typeof l.size === 'number' && l.size > 0 ? l.size : (l.percent || 0);
    return {
      ...l,
      percent: (weight / totalWeight) * 100,
    };
  });

  // 3. Limit slice
  const limitParam = parseInt(params?.limit || params?.langs_count || '5', 10);
  const limit = Math.max(1, Math.min(20, isNaN(limitParam) ? 5 : limitParam));
  const langs = filtered.slice(0, limit);

  // Empty state if all languages hidden or none available
  if (langs.length === 0) {
    const height = 120;
    const header = `<g>
      ${renderIcon('code', 28, 24, palette.accent, 1.1)}
      <text x="52" y="38" class="title">Most Used Languages</text>
    </g>`;
    const emptyBody = `<text x="${width / 2}" y="76" class="muted" text-anchor="middle">No languages found or all excluded</text>`;
    return wrapper(width, height, `${header}${emptyBody}`, palette, hideBorder, borderRadius, false, fontFamily, dimOpts);
  }

  const barWidth = width - 56;
  const header = `<g>
    ${renderIcon('code', 28, 24, palette.accent, 1.1)}
    <text x="52" y="38" class="title">Most Used Languages</text>
  </g>`;

  // STYLE: Modern Progress Bars (Default)
  if (style === 'modern') {
    const height = 64 + langs.length * 32 + 14;
    const bars = langs
      .map((l, i) => {
        const y = 72 + i * 32;
        const w = Math.max(8, (l.percent / 100) * (barWidth - 110));
        const animClass = animate ? 'class="animated-pulse"' : '';
        return `<g ${animClass}>
          <circle cx="34" cy="${y - 4}" r="4.5" fill="${l.color}" />
          <text x="46" y="${y}" class="label" style="font-weight:600;fill:${palette.text}">${escapeXml(l.name)}</text>
          <rect x="150" y="${y - 10}" width="${barWidth - 120}" height="10" rx="5" fill="${palette.cardBg}" stroke="${palette.border}" stroke-width="0.5" />
          <rect x="150" y="${y - 10}" width="${w}" height="10" rx="5" fill="${l.color}" />
          <text x="${width - 28}" y="${y}" class="value" text-anchor="end" style="font-size:13px">${l.percent.toFixed(2)}%</text>
        </g>`;
      })
      .join('\n');
    return wrapper(width, height, `${header}${bars}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
  }

  // STYLE: Sleek Pill List
  if (style === 'sleek') {
    const height = 60 + langs.length * 36 + 14;
    const pills = langs
      .map((l, i) => {
        const y = 68 + i * 36;
        const animClass = animate ? 'class="animated-float"' : '';
        return `<g ${animClass}>
          <rect x="28" y="${y - 14}" width="${width - 56}" height="28" rx="14" class="card-box" />
          <circle cx="44" cy="${y}" r="5.5" fill="${l.color}" />
          <text x="58" y="${y + 4}" class="value" style="font-size:13px">${escapeXml(l.name)}</text>
          <text x="${width - 44}" y="${y + 4}" class="muted" text-anchor="end" style="font-weight:700;fill:${palette.accent}">${l.percent.toFixed(2)}%</text>
        </g>`;
      })
      .join('\n');
    return wrapper(width, height, `${header}${pills}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
  }

  // STYLE: Compact 2-Column Grid
  if (style === 'compact') {
    const cols = 2;
    const colWidth = (width - 56 - 12) / 2;
    const rows = Math.ceil(langs.length / cols);
    const height = 64 + rows * 32 + 14;
    const items = langs
      .map((l, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = 28 + col * (colWidth + 12);
        const y = 70 + row * 32;
        return `<g>
          <circle cx="${x + 6}" cy="${y - 4}" r="5" fill="${l.color}" />
          <text x="${x + 18}" y="${y}" class="label" style="font-weight:600;fill:${palette.text}">${escapeXml(l.name.length > 12 ? l.name.slice(0, 11) + '…' : l.name)}</text>
          <text x="${x + colWidth}" y="${y}" class="muted" text-anchor="end" style="font-weight:700;fill:${palette.accent}">${l.percent.toFixed(1)}%</text>
        </g>`;
      })
      .join('\n');
    return wrapper(width, height, `${header}${items}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
  }

  // STYLE: Cyber HUD
  if (style === 'cyber') {
    const height = 66 + langs.length * 32 + 14;
    const items = langs
      .map((l, i) => {
        const y = 72 + i * 32;
        const barLen = 14;
        const filledBars = Math.max(1, Math.round((l.percent / 100) * barLen));
        const hudBar = '█'.repeat(filledBars) + '░'.repeat(barLen - filledBars);
        return `<g>
          <text x="28" y="${y}" class="label" style="font-family:monospace;font-weight:700;fill:${palette.text}">[${escapeXml(l.name.slice(0, 10))}]</text>
          <text x="160" y="${y}" style="font-family:monospace;font-size:12px;fill:${l.color};letter-spacing:1px">${hudBar}</text>
          <text x="${width - 28}" y="${y}" class="value" text-anchor="end" style="font-family:monospace;font-size:12px">${l.percent.toFixed(1)}%</text>
        </g>`;
      })
      .join('\n');
    return wrapper(width, height, `${header}${items}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
  }

  // DEFAULT / CLASSIC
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
        <text x="${width - 28}" y="${y}" class="value" text-anchor="end">${l.percent.toFixed(2)}%</text>
      </g>`;
    })
    .join('\n');

  const height = barY + 36 + langs.length * 26 + 14;

  return wrapper(
    width,
    height,
    `${header}<rect x="28" y="${barY}" width="${barWidth}" height="10" rx="5" fill="${palette.cardBg}" />${segments}${rows}`,
    palette,
    hideBorder,
    borderRadius,
    animate,
    fontFamily,
    dimOpts
  );
}

// ---------------- 7. Streak Card (REDESIGNED PREMIUM AESTHETICS) ----------------
function streakCard(streak, username, params) {
  const { style, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts } = parseParams(params);
  const width = 540;
  const height = 186;
  const colX = [112, 270, 428];
  const fmt = (d) => (d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "-");

  const blocks = [
    {
      label: "Total Contributions",
      val: streak.totalContributions || 0,
      sub: `${fmt(streak.currentStreakStart) === "-" ? username + "'s history" : `Since ${streak.firstContributionYear || 2023}`}`,
      icon: "contrib",
      accent: palette.title,
    },
    {
      label: "Current Streak",
      val: streak.currentStreak || 0,
      sub: streak.currentStreak ? `${fmt(streak.currentStreakStart)} - ${fmt(streak.currentStreakEnd)}` : "No active streak",
      icon: "flame",
      accent: "#ff6b00",
      highlight: true,
    },
    {
      label: "Longest Streak",
      val: streak.longestStreak || 0,
      sub: streak.longestStreakRange ? `${fmt(streak.longestStreakRange.start)} - ${fmt(streak.longestStreakRange.end)}` : "-",
      icon: "trophy",
      accent: palette.accent,
    },
  ];

  const header = `<g>
    ${renderIcon('flame', 28, 22, '#ff6b00', 1.2)}
    <text x="52" y="36" class="title">${escapeXml(username)}'s GitHub Streak</text>
    <rect x="${width - 128}" y="20" width="100" height="22" rx="11" fill="${palette.accent}18" stroke="${palette.accent}44" stroke-width="1" />
    <text x="${width - 78}" y="35" class="muted" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:${palette.accent}">LIVE STREAK</text>
  </g>`;

  const cardsSvg = blocks
    .map((b, i) => {
      const x = colX[i];
      const animFloat = (animate && b.highlight) ? 'class="animated-float"' : '';
      const borderStroke = b.highlight ? `stroke="${b.accent}66"` : `stroke="${palette.border}"`;

      return `<g text-anchor="middle" ${animFloat}>
        <rect x="${x - 74}" y="56" width="148" height="108" rx="14" fill="${palette.cardBg}" ${borderStroke} stroke-width="1" />
        <circle cx="${x}" cy="80" r="15" fill="${b.accent}18" stroke="${b.accent}44" stroke-width="1" />
        ${renderIcon(b.icon, x - 8, 72, b.accent, 1)}
        <text x="${x}" y="118" class="bold-val" style="font-size:24px;font-weight:800;fill:${b.accent}">${b.val}</text>
        <text x="${x}" y="136" class="label" style="font-size:11.5px;font-weight:600;fill:${palette.text}">${escapeXml(b.label)}</text>
        <text x="${x}" y="152" class="muted" style="font-size:10px;fill:${palette.muted}">${escapeXml(b.sub)}</text>
      </g>`;
    })
    .join('\n');

  return wrapper(width, height, `${header}${cardsSvg}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
}

// ---------------- 8. Pin Repo Card ----------------
function pinCard(repo, params) {
  const { style, palette, hideBorder, borderRadius, fontFamily, dimOpts } = parseParams(params);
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

  return wrapper(
    width,
    height,
    `${header}
    <g>
      ${repo.primaryLanguage ? `<circle cx="32" cy="126" r="5" fill="${langColor}" /><text x="44" y="130" class="label">${escapeXml(lang)}</text>` : ``}
      ${renderIcon('star', 200, 118, palette.icon, 1)}
      <text x="222" y="130" class="label">${repo.stargazerCount} Stars</text>
      ${renderIcon('fork', 320, 118, palette.icon, 1)}
      <text x="342" y="130" class="label">${repo.forkCount} Forks</text>
    </g>`,
    palette,
    hideBorder,
    borderRadius,
    false,
    fontFamily,
    dimOpts
  );
}

// ---------------- 9. Top Repos Card ----------------
function topReposCard(repos, params) {
  const { style, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts } = parseParams(params);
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
        <rect x="28" y="${y - 14}" width="${width - 56}" height="36" rx="10" class="card-box" />
        <text x="40" y="${y + 2}" class="value" style="font-size:13.5px">${escapeXml(r.name)}</text>
        <text x="40" y="${y + 16}" class="muted" style="font-size:10.5px">${escapeXml(desc)}</text>
        ${renderIcon('star', width - 85, y - 4, palette.icon, 0.9)}
        <text x="${width - 42}" y="${y + 8}" class="value" text-anchor="end">${r.stars}</text>
      </g>`;
    })
    .join('\n');

  return wrapper(width, height, `${header}${items}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
}

// ---------------- 10. Achievements Card ----------------
function achievementsCard(data, params) {
  const { style, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts } = parseParams(params);
  const achievements = data.achievements || [];
  const limitParam = parseInt(params.limit || params.max || (style === 'compact' ? 4 : 0), 10);
  const items = limitParam > 0 ? achievements.slice(0, limitParam) : achievements;

  const cols = parseInt(params.cols || params.per_line || (style === 'compact' ? 4 : 4), 10) || 4;
  const itemW = 120;
  const itemH = 88;
  const gapX = 10;
  const gapY = 10;
  const paddingX = 24;

  const rows = Math.max(1, Math.ceil(items.length / cols));
  const width = dimOpts.customWidth || (paddingX * 2 + cols * itemW + (cols - 1) * gapX);
  const height = dimOpts.customHeight || (66 + rows * (itemH + gapY) + 12);

  const header = `<g>
    ${renderIcon('shark', paddingX, 22, palette.title, 1.1)}
    <text x="${paddingX + 28}" y="36" class="title">${escapeXml(params.title || `${data.name || data.username}'s Achievements`)}</text>
    <text x="${width - paddingX}" y="36" class="muted" text-anchor="end">${achievements.length} Badges Unlocked</text>
  </g>`;

  const gridSvg = items.map((item, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = paddingX + col * (itemW + gapX);
    const y = 56 + row * (itemH + gapY);
    const badgeAnim = animate ? 'class="animated-float"' : '';
    const nameStr = item.name || 'Badge';
    const fontSize = nameStr.length > 14 ? 9.5 : 10.5;

    // Stage / Tier visual styling
    const tier = (item.tier || '').toLowerCase();
    const isGold = tier === 'gold' || (item.level && item.level.toLowerCase().includes('gold'));
    const isSilver = tier === 'silver' || (item.level && item.level.toLowerCase().includes('silver'));
    const isBronze = tier === 'bronze' || (item.level && item.level.toLowerCase().includes('bronze'));

    let tierBadgeBg = palette.cardBg;
    let tierBadgeBorder = palette.border;
    let tierBadgeText = palette.muted;

    if (isGold) {
      tierBadgeBg = '#eab30818';
      tierBadgeBorder = '#eab30888';
      tierBadgeText = '#facc15';
    } else if (isSilver) {
      tierBadgeBg = '#94a3b818';
      tierBadgeBorder = '#94a3b888';
      tierBadgeText = '#cbd5e1';
    } else if (isBronze) {
      tierBadgeBg = '#f59e0b18';
      tierBadgeBorder = '#f59e0b88';
      tierBadgeText = '#fbbf24';
    }

    const levelText = item.level || (item.multiplier ? `Tier ${item.multiplier}` : 'Tier 1');

    return `<g ${badgeAnim}>
      <rect x="${x}" y="${y}" width="${itemW}" height="${itemH}" rx="14" class="card-box" fill="${palette.cardBg}" stroke="${palette.border}" stroke-width="1" />
      <circle cx="${x + itemW / 2}" cy="${y + 26}" r="18" fill="${item.color}18" stroke="${item.color}" stroke-width="1.5" />
      ${item.imgUrl ? `<image href="${item.imgUrl}" x="${x + itemW / 2 - 16}" y="${y + 10}" width="32" height="32" />` : renderIcon(item.icon, x + itemW / 2 - 9, y + 17, item.color, 1.1)}
      <text x="${x + itemW / 2}" y="${y + 57}" class="value" text-anchor="middle" style="font-size:${fontSize}px;font-weight:600;fill:${palette.text}">${escapeXml(nameStr)}</text>
      
      <!-- Stage / Tier Pill -->
      <rect x="${x + itemW / 2 - 38}" y="${y + 64}" width="76" height="16" rx="8" fill="${tierBadgeBg}" stroke="${tierBadgeBorder}" stroke-width="0.8" />
      <text x="${x + itemW / 2}" y="${y + 75.5}" text-anchor="middle" style="font-size:8.5px;font-weight:700;fill:${tierBadgeText};letter-spacing:0.3px">${escapeXml(levelText)}</text>
    </g>`;
  }).join('\n');

  return wrapper(width, height, `${header}${gridSvg}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
}

// ---------------- 11. Contributions Calendar Graph Card ----------------
function contributionsCard(data, params) {
  const { palette, hideBorder, borderRadius, animate, fontFamily, dimOpts } = parseParams(params);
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
    animate,
    fontFamily,
    dimOpts
  );
}

// ---------------- 12. Tech Stack / Skills Card (REDESIGNED TASTE SKILL AESTHETIC) ----------------
const TECH_ICONS = {
  // Languages
  js: { color: '#f7df1e', label: 'JavaScript', bg: '#f7df1e22', cat: 'Languages' },
  javascript: { color: '#f7df1e', label: 'JavaScript', bg: '#f7df1e22', cat: 'Languages' },
  ts: { color: '#3178c6', label: 'TypeScript', bg: '#3178c622', cat: 'Languages' },
  typescript: { color: '#3178c6', label: 'TypeScript', bg: '#3178c622', cat: 'Languages' },
  py: { color: '#38bdf8', label: 'Python', bg: '#38bdf822', cat: 'Languages' },
  python: { color: '#38bdf8', label: 'Python', bg: '#38bdf822', cat: 'Languages' },
  c: { color: '#90a4ae', label: 'C', bg: '#90a4ae22', cat: 'Languages' },
  cpp: { color: '#00599c', label: 'C++', bg: '#00599c22', cat: 'Languages' },
  cs: { color: '#239120', label: 'C#', bg: '#23912022', cat: 'Languages' },
  csharp: { color: '#239120', label: 'C#', bg: '#23912022', cat: 'Languages' },
  rust: { color: '#dea584', label: 'Rust', bg: '#dea58422', cat: 'Languages' },
  java: { color: '#ed8b00', label: 'Java', bg: '#ed8b0022', cat: 'Languages' },
  go: { color: '#00add8', label: 'Go', bg: '#00add822', cat: 'Languages' },
  golang: { color: '#00add8', label: 'Go', bg: '#00add822', cat: 'Languages' },
  php: { color: '#777bb4', label: 'PHP', bg: '#777bb422', cat: 'Languages' },
  ruby: { color: '#cc342d', label: 'Ruby', bg: '#cc342d22', cat: 'Languages' },
  swift: { color: '#f05138', label: 'Swift', bg: '#f0513822', cat: 'Languages' },
  kotlin: { color: '#7f52ff', label: 'Kotlin', bg: '#7f52ff22', cat: 'Languages' },
  dart: { color: '#0175c2', label: 'Dart', bg: '#0175c222', cat: 'Languages' },
  zig: { color: '#f7a41d', label: 'Zig', bg: '#f7a41d22', cat: 'Languages' },
  lua: { color: '#000080', label: 'Lua', bg: '#00008022', cat: 'Languages' },
  elixir: { color: '#4e2a8e', label: 'Elixir', bg: '#4e2a8e22', cat: 'Languages' },
  haskell: { color: '#5e5086', label: 'Haskell', bg: '#5e508622', cat: 'Languages' },
  scala: { color: '#dc322f', label: 'Scala', bg: '#dc322f22', cat: 'Languages' },

  // Frontend
  react: { color: '#61dafb', label: 'React', bg: '#61dafb22', cat: 'Frontend' },
  next: { color: '#ffffff', label: 'Next.js', bg: '#ffffff22', cat: 'Frontend' },
  nextjs: { color: '#ffffff', label: 'Next.js', bg: '#ffffff22', cat: 'Frontend' },
  vue: { color: '#4fc08d', label: 'Vue.js', bg: '#4fc08d22', cat: 'Frontend' },
  vuejs: { color: '#4fc08d', label: 'Vue.js', bg: '#4fc08d22', cat: 'Frontend' },
  nuxt: { color: '#00dc82', label: 'Nuxt', bg: '#00dc8222', cat: 'Frontend' },
  angular: { color: '#dd0031', label: 'Angular', bg: '#dd003122', cat: 'Frontend' },
  svelte: { color: '#ff3e00', label: 'Svelte', bg: '#ff3e0022', cat: 'Frontend' },
  solidjs: { color: '#446b9e', label: 'SolidJS', bg: '#446b9e22', cat: 'Frontend' },
  astro: { color: '#ff5d01', label: 'Astro', bg: '#ff5d0122', cat: 'Frontend' },
  tailwind: { color: '#06b6d4', label: 'Tailwind', bg: '#06b6d422', cat: 'Frontend' },
  sass: { color: '#cc6699', label: 'Sass', bg: '#cc669922', cat: 'Frontend' },
  html: { color: '#e34f26', label: 'HTML5', bg: '#e34f2622', cat: 'Frontend' },
  css: { color: '#1572b6', label: 'CSS3', bg: '#1572b622', cat: 'Frontend' },
  redux: { color: '#764abc', label: 'Redux', bg: '#764abc22', cat: 'Frontend' },
  threejs: { color: '#ffffff', label: 'Three.js', bg: '#ffffff22', cat: 'Frontend' },

  // Backend
  nodejs: { color: '#539e43', label: 'Node.js', bg: '#539e4322', cat: 'Backend' },
  node: { color: '#539e43', label: 'Node.js', bg: '#539e4322', cat: 'Backend' },
  express: { color: '#ffffff', label: 'Express', bg: '#ffffff22', cat: 'Backend' },
  nestjs: { color: '#ea2845', label: 'NestJS', bg: '#ea284522', cat: 'Backend' },
  fastapi: { color: '#009688', label: 'FastAPI', bg: '#00968822', cat: 'Backend' },
  django: { color: '#092e20', label: 'Django', bg: '#092e2022', cat: 'Backend' },
  flask: { color: '#ffffff', label: 'Flask', bg: '#ffffff22', cat: 'Backend' },
  spring: { color: '#6db33f', label: 'Spring', bg: '#6db33f22', cat: 'Backend' },
  laravel: { color: '#ff2d20', label: 'Laravel', bg: '#ff2d2022', cat: 'Backend' },
  graphql: { color: '#e10098', label: 'GraphQL', bg: '#e1009822', cat: 'Backend' },
  bun: { color: '#fbf0df', label: 'Bun', bg: '#fbf0df22', cat: 'Backend' },
  deno: { color: '#ffffff', label: 'Deno', bg: '#ffffff22', cat: 'Backend' },

  // Database
  postgres: { color: '#4169e1', label: 'PostgreSQL', bg: '#4169e122', cat: 'Database' },
  postgresql: { color: '#4169e1', label: 'PostgreSQL', bg: '#4169e122', cat: 'Database' },
  mongodb: { color: '#47a248', label: 'MongoDB', bg: '#47a24822', cat: 'Database' },
  mysql: { color: '#4479a1', label: 'MySQL', bg: '#4479a122', cat: 'Database' },
  redis: { color: '#dc382d', label: 'Redis', bg: '#dc382d22', cat: 'Database' },
  supabase: { color: '#3ecf8e', label: 'Supabase', bg: '#3ecf8e22', cat: 'Database' },
  firebase: { color: '#ffca28', label: 'Firebase', bg: '#ffca2822', cat: 'Database' },
  prisma: { color: '#5a67d8', label: 'Prisma', bg: '#5a67d822', cat: 'Database' },
  sqlite: { color: '#003b57', label: 'SQLite', bg: '#003b5722', cat: 'Database' },

  // DevOps & Cloud
  docker: { color: '#2496ed', label: 'Docker', bg: '#2496ed22', cat: 'DevOps & Cloud' },
  kubernetes: { color: '#326ce5', label: 'Kubernetes', bg: '#326ce522', cat: 'DevOps & Cloud' },
  k8s: { color: '#326ce5', label: 'K8s', bg: '#326ce522', cat: 'DevOps & Cloud' },
  aws: { color: '#ff9900', label: 'AWS', bg: '#ff990022', cat: 'DevOps & Cloud' },
  gcp: { color: '#4285f4', label: 'GCP', bg: '#4285f422', cat: 'DevOps & Cloud' },
  azure: { color: '#0089d6', label: 'Azure', bg: '#0089d622', cat: 'DevOps & Cloud' },
  vercel: { color: '#ffffff', label: 'Vercel', bg: '#ffffff22', cat: 'DevOps & Cloud' },
  cloudflare: { color: '#f38020', label: 'Cloudflare', bg: '#f3802022', cat: 'DevOps & Cloud' },
  linux: { color: '#fcc624', label: 'Linux', bg: '#fcc62422', cat: 'DevOps & Cloud' },
  nginx: { color: '#009639', label: 'NGINX', bg: '#00963922', cat: 'DevOps & Cloud' },

  // AI & Tools
  git: { color: '#f05032', label: 'Git', bg: '#f0503222', cat: 'Tools' },
  github: { color: '#ffffff', label: 'GitHub', bg: '#ffffff22', cat: 'Tools' },
  vscode: { color: '#007acc', label: 'VS Code', bg: '#007acc22', cat: 'Tools' },
  neovim: { color: '#57a143', label: 'Neovim', bg: '#57a14322', cat: 'Tools' },
  postman: { color: '#ff6c37', label: 'Postman', bg: '#ff6c3722', cat: 'Tools' },
  figma: { color: '#f24e1e', label: 'Figma', bg: '#f24e1e22', cat: 'Tools' },
  pytorch: { color: '#ee4c2c', label: 'PyTorch', bg: '#ee4c2c22', cat: 'AI & Data' },
  tensorflow: { color: '#ff6f00', label: 'TensorFlow', bg: '#ff6f0022', cat: 'AI & Data' },
  flutter: { color: '#02569b', label: 'Flutter', bg: '#02569b22', cat: 'Frontend' },
  electron: { color: '#47848f', label: 'Electron', bg: '#47848f22', cat: 'Frontend' },
};

function techStackCard(skillsList, params) {
  const { style, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts } = parseParams(params);
  const skills = Array.isArray(skillsList) && skillsList.length > 0
    ? skillsList
    : ['c', 'cpp', 'js', 'ts', 'py', 'rust', 'react', 'next', 'tailwind', 'nodejs', 'git', 'github', 'vscode', 'vercel'];

  const getMeta = (item) => {
    const skillKey = typeof item === 'object' ? item.name : String(item);
    const iconUri = typeof item === 'object' ? item.iconUri : null;
    const key = skillKey.toLowerCase();
    const meta = TECH_ICONS[key] || { color: palette.accent, label: skillKey, bg: palette.accent + '22', cat: 'General' };
    const glyph = TECH_GLYPHS[key] || null;
    return { skillKey, iconUri, key, meta, glyph };
  };

  const userCols = parseInt(params.per_line || params.cols || params.perline || params.items_per_row || '0', 10);
  const paddingX = 24;

  // STYLE: Sleek Chips (Compact Icon Only with Multi-Row Wrapping)
  if (style === 'sleek') {
    const iconSize = 44;
    const gap = 10;
    
    let cols = userCols;
    if (!cols) {
      if (dimOpts.customWidth) {
        cols = Math.max(3, Math.floor((dimOpts.customWidth - paddingX * 2 + gap) / (iconSize + gap)));
      } else {
        cols = Math.min(skills.length, 8); // Auto-wrap cleanly after 8 items per row
      }
    }
    cols = Math.max(1, cols);

    const rows = Math.ceil(skills.length / cols);
    const width = dimOpts.customWidth || (paddingX * 2 + cols * iconSize + (cols - 1) * gap);
    const height = dimOpts.customHeight || (58 + rows * (iconSize + gap) + 14);

    const header = `<g>
      ${renderIcon('stack', paddingX, 22, palette.title, 1.1)}
      <text x="${paddingX + 28}" y="36" class="title">${escapeXml(params.title || 'Tech Stack')}</text>
      <text x="${width - paddingX}" y="36" class="muted" text-anchor="end">${skills.length} Technologies</text>
    </g>`;

    const rowSvg = skills.map((item, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = paddingX + col * (iconSize + gap);
      const y = 56 + row * (iconSize + gap);
      const { iconUri, meta, glyph } = getMeta(item);
      const badgeAnim = animate ? 'class="animated-float"' : '';

      return `<g ${badgeAnim}>
        <rect x="${x}" y="${y}" width="${iconSize}" height="${iconSize}" rx="12" fill="${palette.cardBg}" stroke="${palette.border}" stroke-width="1" />
        <circle cx="${x + iconSize / 2}" cy="${y + iconSize / 2}" r="14" fill="${meta.color}15" />
        ${iconUri
          ? `<image href="${iconUri}" x="${x + 10}" y="${y + 10}" width="24" height="24" />`
          : glyph
          ? `<g transform="translate(${x + 10}, ${y + 10}) scale(0.92)"><svg width="24" height="24" viewBox="0 0 24 24" fill="${meta.color}">${glyph}</svg></g>`
          : `<text x="${x + iconSize / 2}" y="${y + iconSize / 2 + 4}" text-anchor="middle" style="font-size:10px;font-weight:800;fill:${meta.color}">${meta.label.slice(0, 3)}</text>`
        }
      </g>`;
    }).join('\n');

    return wrapper(width, height, `${header}${rowSvg}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
  }

  // DEFAULT / BENTO STYLE: Icon + Label Cards with Auto-Wrapping
  const itemW = 78;
  const itemH = 64;
  const gapX = 8;
  const gapY = 8;

  let cols = userCols;
  if (!cols) {
    if (dimOpts.customWidth) {
      cols = Math.max(2, Math.floor((dimOpts.customWidth - paddingX * 2 + gapX) / (itemW + gapX)));
    } else {
      cols = 6; // Default 6 per line
    }
  }
  cols = Math.max(1, cols);

  const rows = Math.ceil(skills.length / cols);
  const width = dimOpts.customWidth || (paddingX * 2 + cols * itemW + (cols - 1) * gapX);
  const height = dimOpts.customHeight || (58 + rows * (itemH + gapY) + 14);

  const header = `<g>
    ${renderIcon('stack', paddingX, 22, palette.title, 1.1)}
    <text x="${paddingX + 28}" y="36" class="title">${escapeXml(params.title || 'Professional Tech Stack')}</text>
    <text x="${width - paddingX}" y="36" class="muted" text-anchor="end">${skills.length} Technologies</text>
  </g>`;

  const gridSvg = skills.map((item, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = paddingX + col * (itemW + gapX);
    const y = 56 + row * (itemH + gapY);
    const { iconUri, meta, glyph } = getMeta(item);
    const badgeAnim = animate ? 'class="animated-float"' : '';

    return `<g ${badgeAnim}>
      <rect x="${x}" y="${y}" width="${itemW}" height="${itemH}" rx="12" fill="${palette.cardBg}" stroke="${palette.border}" stroke-width="1" />
      <circle cx="${x + itemW / 2}" cy="${y + 22}" r="14" fill="${meta.color}15" />
      ${iconUri
        ? `<image href="${iconUri}" x="${x + 27}" y="${y + 10}" width="24" height="24" />`
        : glyph
        ? `<g transform="translate(${x + 28}, ${y + 11}) scale(0.9)"><svg width="24" height="24" viewBox="0 0 24 24" fill="${meta.color}">${glyph}</svg></g>`
        : `<text x="${x + itemW / 2}" y="${y + 26}" text-anchor="middle" style="font-size:10px;font-weight:800;fill:${meta.color}">${meta.label.slice(0, 3)}</text>`
      }
      <text x="${x + itemW / 2}" y="${y + 51}" class="value" text-anchor="middle" style="font-size:10.5px;font-weight:600;fill:${palette.text}">${escapeXml(meta.label.length > 9 ? meta.label.slice(0, 8) + '…' : meta.label)}</text>
    </g>`;
  }).join('\n');

  return wrapper(width, height, `${header}${gridSvg}`, palette, hideBorder, borderRadius, animate, fontFamily, dimOpts);
}

export default {
  statsCard,
  rankCard,
  habitsCard,
  trophiesCard,
  typingCard,
  topLangsCard,
  streakCard,
  pinCard,
  topReposCard,
  achievementsCard,
  contributionsCard,
  techStackCard,
  errorCard,
  THEMES,
  TECH_ICONS,
};
