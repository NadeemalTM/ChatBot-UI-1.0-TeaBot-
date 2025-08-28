import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sri Lanka Tea Exports Chatbot',
  description: 'AI-powered chatbot for Sri Lanka Tea exports data analysis',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-tea-dark text-tea-text-primary font-sans">
        {children}
      </body>
    </html>
  )
}
