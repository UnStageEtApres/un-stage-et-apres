import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Un Stage Et Après',
  description: "Jouer le jeu de l'orientation",
  keywords: ['Orientation', 'Mon stage de troisième', "Stage d'observation", 'Cadran Scolaire',],
  authors: [{ name: 'Un Stage Et Après' }],
  creator: 'Un Stage Et Après',
  publisher: 'Un Stage Et Après',
}

const RootLayout =({
  children,
}: {
  children: React.ReactNode
}) => {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
export default RootLayout