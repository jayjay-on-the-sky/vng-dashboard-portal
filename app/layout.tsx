import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { getMonths } from '@/lib/bie/queries'
import LayoutShell from '@/components/layout/LayoutShell'

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
})
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
})

export const metadata: Metadata = {
  title: 'VNG Dashboard Portal',
  description: 'VNG HR & CBC Department Dashboards',
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const months = await getMonths()

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LayoutShell months={months}>
          {children}
        </LayoutShell>
      </body>
    </html>
  )
}

