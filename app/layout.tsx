import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Yupeng Hu | Data Professional',
  description: 'Data professional specializing in model validation, statistical analysis, and data-driven insights',
  keywords: ['Data Science', 'Model Validation', 'Python', 'R', 'Machine Learning', 'Statistical Analysis'],
  authors: [{ name: 'Yupeng Hu' }],
  openGraph: {
    title: 'Yupeng Hu | Data Professional',
    description: 'Data professional specializing in model validation, statistical analysis, and data-driven insights',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
