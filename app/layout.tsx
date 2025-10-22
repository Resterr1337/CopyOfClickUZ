import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import layoutStyles from '@/styles/Layout.module.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Next.js TypeScript App',
  description: 'A modern Next.js application with TypeScript support',
  icons: {
    icon: '/favicon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body className={layoutStyles.appShell}>
        <Header />
        <main className={layoutStyles.mainContent}>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
