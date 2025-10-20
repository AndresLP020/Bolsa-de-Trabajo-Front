import React from 'react'
import './globals.css'

export const metadata = {
  title: 'Neon Rain Animation',
  description: 'Animated neon rain effect with Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}