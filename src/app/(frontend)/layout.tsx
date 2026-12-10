import type { Metadata } from 'next'
import Link from 'next/link'
import { ProjectsNavDropdown } from '@/components/ProjectsNavDropdown'
import './globals.css'

export const metadata: Metadata = {
  title: 'OptumRx Experience Dashboard',
  description: 'Program hub for Benefit Central, Optum Assistant, NextGen UI, and Operations Portal.',
}

const NAV_BEFORE = [{ href: '/', label: 'Overview' }]
const NAV_AFTER = [
  { href: '/files', label: 'Files & Skills' },
  { href: '/docs', label: 'Documentation' },
  { href: '/comms', label: 'Comms' },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <header className="mb-8 flex items-center justify-between border-b border-[var(--panel-border)] pb-4">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              OptumRx Experience Dashboard
            </Link>
            <nav className="flex items-center gap-6 text-sm text-[var(--text-dim)]">
              {NAV_BEFORE.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-[var(--text)]">
                  {item.label}
                </Link>
              ))}
              <ProjectsNavDropdown />
              {NAV_AFTER.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-[var(--text)]">
                  {item.label}
                </Link>
              ))}
              <a href="/admin" className="hover:text-[var(--text)]">
                Admin
              </a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
