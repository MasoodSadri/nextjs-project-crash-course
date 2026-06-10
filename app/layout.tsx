import type { Metadata } from 'next'

import localFont from 'next/font/local'

import { ThemeProvider } from 'next-themes'

import './globals.css'

export const metadata: Metadata = {
  title: 'Shopping',
  description: 'Shopping',
}

const vazirFont = localFont({
  src: '../public/font/Vazirmatn-FD-Regular.woff2',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html dir='rtl' suppressHydrationWarning>
      <body className={`${vazirFont.className} antialiased overflow-x-hidden`}>
        <ThemeProvider
          attribute='class'
          defaultTheme='dark'
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
