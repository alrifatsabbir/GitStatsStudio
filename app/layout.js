import '../styles/global.css'

export const metadata = {
  title: 'GitStats Studio — Beautiful GitHub README Stat Cards & Custom Themes',
  description: 'Design dynamic, highly customizable GitHub profile README stat cards with Dracula, Cyberpunk, Nord, Emerald themes and responsive SVG layouts.',
}

export default function RootLayout({ children }){
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
