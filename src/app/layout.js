import './globals.css'

export const metadata = {
  title: 'Ništa Kontra Splita — David Wigemark',
  description: 'A founder, operator, and all-rounder looking for a long-term home in Split. Swedish-American dual citizen, practical Bosnian, ready to build.',
  openGraph: {
    title: 'Ništa Kontra Splita — David Wigemark',
    description: 'A founder who failed, adjusted, and chose Split.',
    url: 'https://nistakontrasplita.com',
    siteName: 'Ništa Kontra Splita',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
