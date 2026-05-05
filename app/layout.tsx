import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Failed Payment Recovery Optimizer',
  description: 'Recover more failed payments with smart retry logic. Analyze Stripe failed payment patterns and get optimal retry timing for SaaS founders.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c89922ce-7d0b-4b17-acaa-8cfed0be9f7e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
