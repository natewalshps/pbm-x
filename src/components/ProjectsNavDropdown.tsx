'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { WORKSTREAMS } from '@/lib/workstreams'

export function ProjectsNavDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="hover:text-[var(--text)]"
        aria-haspopup="true"
        aria-expanded={open}
      >
        Projects ▾
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-lg border border-[var(--panel-border)] bg-[var(--panel)] py-1 shadow-lg">
          {WORKSTREAMS.map((w) => (
            <Link
              key={w.slug}
              href={`/projects/${w.slug}`}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 text-sm text-[var(--text-dim)] hover:bg-white/5 hover:text-[var(--text)]"
            >
              {w.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
