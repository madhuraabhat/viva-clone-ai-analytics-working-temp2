import type { Metadata } from 'next'
import './globals.css'
import { ChatButton } from '@/components/chat-button'

export const metadata: Metadata = {
  title: 'Viva Insights - AI Analytics',
  description: 'AI-powered workplace analytics and insights',
  generator: 'v0.dev',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <ChatButton />
      </body>
    </html>
  )
}
