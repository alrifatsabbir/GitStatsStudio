import '../styles/global.css';

export const metadata = {
  title: 'GitStats Studio — The Anti-Slop GitHub Profile & README Card Studio',
  description: 'Craft high-agency, dynamic GitHub profile README stat cards, developer ranks, contribution graphs, tech stacks, and animated typing banners.',
  icons: {
    icon: '/gitstats-logo.svg',
    shortcut: '/gitstats-logo.svg',
    apple: '/gitstats-logo.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body suppressHydrationWarning className="min-h-dvh bg-[#f5f4f2] text-[#0a0a0a] antialiased selection:bg-[#ff6b00]/20 selection:text-[#0a0a0a]">
        <div className="taste-noise-bg" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
