'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const ICONS = {
  home: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 12l9-8 9 8M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10"
    />
  ),
  search: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  ),
  calendar: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  ),
  messages: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  ),
  user: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  ),
}

const NAV_ITEMS = [
  { href: '/', label: 'Accueil', icon: 'home' },
  { href: '/decouvrir', label: 'Découvrir', icon: 'search' },
  { href: '/rdv', label: 'Rendez-vous', icon: 'calendar' },
  { href: '/messages', label: 'Messages', icon: 'messages' },
  { href: '/profil', label: 'Profil', icon: 'user' },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md border-t border-white/70 bg-white/92 backdrop-blur-2xl shadow-[0_-18px_60px_rgba(60,40,35,0.10)]"
      style={{ zIndex: 5000 }}
    >
      <div className="grid grid-cols-5 h-[72px] px-2 pb-2 pt-2">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href)

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1 active:scale-95 transition-all"
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  active
                    ? 'bg-primary text-white shadow-[0_10px_22px_rgba(139,58,82,0.25)]'
                    : 'text-muted'
                }`}
              >
                <svg
                  className="w-4.5 h-4.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {ICONS[item.icon]}
                </svg>
              </div>

              <span
                className={`text-[10px] leading-none ${
                  active ? 'text-primary font-black' : 'text-muted font-medium'
                }`}
              >
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}