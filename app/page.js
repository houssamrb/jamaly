'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import BottomNav from '@/components/BottomNav'

const REELS = [
  {
    id: '1',
    proId: 'p4',
    proName: 'Studio Nour',
    specialty: 'Maquillage',
    serviceType: 'makeup',
    location: 'Casablanca',
    district: 'Gauthier',
    title: 'Mariée couture',
    subtitle: 'Essai + jour J · longue tenue',
    price: 1500,
    rating: 5.0,
    reviews: 214,
    likes: 5200,
    saves: 892,
    duration: '0:31',
    thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900&h=1400&fit=crop',
    altShot: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&h=1400&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=120',
    available: 'Cette semaine',
    availability: 'week',
    mode: 'studio',
    contexts: ['for-you', 'wedding', 'top-rated'],
    verified: true,
  },
  {
    id: '2',
    proId: 'p1',
    proName: 'Nour Beauty',
    specialty: 'Maquillage',
    serviceType: 'makeup',
    location: 'Casablanca',
    district: 'Maârif',
    title: 'Soft glam lumineux',
    subtitle: 'Peau glowy · liner précis · lèvres nude',
    price: 600,
    rating: 4.9,
    reviews: 127,
    likes: 2400,
    saves: 312,
    duration: '0:24',
    thumbnail: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900&h=1400&fit=crop',
    altShot: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&h=1400&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120',
    available: 'Demain 11:30',
    availability: 'tomorrow',
    mode: 'home',
    contexts: ['for-you', 'home', 'top-rated'],
    verified: true,
  },
  {
    id: '3',
    proId: 'p2',
    proName: 'Lina Nails',
    specialty: 'Onglerie',
    serviceType: 'nails',
    location: 'Casablanca',
    district: 'Racine',
    title: 'Baby boomer naturel',
    subtitle: 'Pose gel · glossy finish · forme amande',
    price: 280,
    rating: 4.8,
    reviews: 86,
    likes: 1800,
    saves: 201,
    duration: '0:19',
    thumbnail: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&h=1400&fit=crop',
    altShot: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&h=1400&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120',
    available: 'Aujourd’hui 16:00',
    availability: 'today',
    mode: 'studio',
    contexts: ['for-you', 'last-minute', 'top-rated'],
    verified: true,
  },
  {
    id: '4',
    proId: 'p3',
    proName: 'Brow & Co',
    specialty: 'Sourcils & Cils',
    serviceType: 'brows',
    location: 'Casablanca',
    district: 'Anfa',
    title: 'Brow lift signature',
    subtitle: 'Regard structuré · effet naturel',
    price: 350,
    rating: 4.9,
    reviews: 112,
    likes: 3100,
    saves: 445,
    duration: '0:18',
    thumbnail: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=900&h=1400&fit=crop',
    altShot: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=900&h=1400&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=120',
    available: 'Vendredi 14:00',
    availability: 'week',
    mode: 'studio',
    contexts: ['for-you', 'top-rated'],
    verified: true,
  },
]

const INTENT_FILTERS = [
  { key: 'for-you', label: 'Pour toi' },
  { key: 'last-minute', label: 'Dispo rapide' },
  { key: 'home', label: 'À domicile' },
  { key: 'wedding', label: 'Mariage' },
  { key: 'top-rated', label: 'Top notées' },
]

const FILTER_GROUPS = [
  {
    key: 'service',
    title: 'Type de soin',
    options: [
      { key: 'all', label: 'Tous les soins' },
      { key: 'makeup', label: 'Maquillage' },
      { key: 'nails', label: 'Ongles' },
      { key: 'brows', label: 'Cils & sourcils' },
      { key: 'skin', label: 'Soin visage' },
      { key: 'hair', label: 'Coiffure' },
    ],
  },
  {
    key: 'zone',
    title: 'Zone',
    options: [
      { key: 'casablanca', label: 'Casablanca' },
      { key: 'nearby', label: 'Autour de moi' },
      { key: 'maarif', label: 'Maârif' },
      { key: 'gauthier', label: 'Gauthier' },
      { key: 'racine', label: 'Racine' },
      { key: 'anfa', label: 'Anfa' },
    ],
  },
  {
    key: 'availability',
    title: 'Disponibilité',
    options: [
      { key: 'all', label: 'Toutes' },
      { key: 'today', label: 'Aujourd’hui' },
      { key: 'tomorrow', label: 'Demain' },
      { key: 'week', label: 'Cette semaine' },
    ],
  },
  {
    key: 'mode',
    title: 'Mode de prestation',
    options: [
      { key: 'all', label: 'Tous' },
      { key: 'studio', label: 'En studio' },
      { key: 'home', label: 'À domicile' },
    ],
  },
  {
    key: 'budget',
    title: 'Budget',
    options: [
      { key: 'all', label: 'Tous budgets' },
      { key: 'low', label: 'Moins de 300 DH' },
      { key: 'mid', label: '300 - 700 DH' },
      { key: 'premium', label: 'Premium' },
    ],
  },
]

const DEFAULT_FILTERS = {
  service: 'all',
  zone: 'casablanca',
  availability: 'all',
  mode: 'all',
  budget: 'all',
}

function formatCount(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n.toString()
}

function getActiveFilterCount(filters) {
  return Object.entries(filters).filter(([key, value]) => {
    if (key === 'zone') return value !== 'casablanca'
    return value !== 'all'
  }).length
}

function Icon({ name, className = 'w-5 h-5', filled = false }) {
  const icons = {
    search: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    ),
    location: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21s7-4.438 7-11a7 7 0 10-14 0c0 6.562 7 11 7 11z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10.5a2 2 0 100-4 2 2 0 000 4z" />
      </>
    ),
    heart: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    ),
    bookmark: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 3H7a2 2 0 00-2 2v16l7-3 7 3V5a2 2 0 00-2-2z" />
    ),
    share: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342A3 3 0 109 12c0 .482-.114.938-.316 1.342zm0 0l6.632 3.316m-6.632-6l6.632-3.316" />
    ),
    sliders: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h10M18 6h2M14 6a2 2 0 104 0 2 2 0 00-4 0zM4 12h2M10 12h10M6 12a2 2 0 104 0 2 2 0 00-4 0zM4 18h10M18 18h2M14 18a2 2 0 104 0 2 2 0 00-4 0z" />
    ),
    close: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    ),
    pause: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M10 7v10" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M14 7v10" />
      </>
    ),
    play: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5v14l11-7-11-7z" />
    ),
  }

  return (
    <svg
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      {icons[name]}
    </svg>
  )
}

function FloatingHeader({ activeIntent, setActiveIntent, filters, onOpenFilters }) {
  const activeCount = getActiveFilterCount(filters)

  return (
    <header className="fixed top-0 left-1/2 -translate-x-1/2 z-40 w-full max-w-md pointer-events-none">
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/78 via-black/34 to-transparent" />

      <div className="relative px-4 pt-3 pointer-events-auto">
        <div className="flex items-center justify-between">
          <Link
            href="/decouvrir"
            className="h-9 px-3 rounded-full bg-black/30 border border-white/15 backdrop-blur-2xl text-white shadow-xl flex items-center gap-2"
          >
            <Icon name="location" className="w-3.5 h-3.5 text-white/85" />
            <span className="text-xs font-black">Casa</span>
          </Link>

          <div className="absolute left-1/2 -translate-x-1/2 text-center">
            <div className="font-display text-white font-black text-xl tracking-tight drop-shadow-md">
              Jamaly
            </div>
            <div className="text-[9px] uppercase tracking-[0.28em] text-white/60 mt-0.5">
              Beauty feed
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenFilters}
              className="relative w-9 h-9 rounded-full bg-white text-dark shadow-xl flex items-center justify-center active:scale-95 transition-all"
            >
              <Icon name="sliders" className="w-4 h-4" />
              {activeCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 rounded-full bg-primary text-white text-[10px] font-black flex items-center justify-center px-1">
                  {activeCount}
                </span>
              )}
            </button>

            <Link
              href="/recherche"
              className="w-9 h-9 rounded-full bg-black/30 border border-white/15 backdrop-blur-2xl text-white shadow-xl flex items-center justify-center active:scale-95 transition-all"
            >
              <Icon name="search" className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div
          className="mt-4 flex items-center gap-6 overflow-x-auto pb-3 border-b border-white/10"
          style={{ scrollbarWidth: 'none' }}
        >
          {INTENT_FILTERS.map((filter) => {
            const active = activeIntent === filter.key

            return (
              <button
                key={filter.key}
                onClick={() => setActiveIntent(filter.key)}
                className={`relative whitespace-nowrap text-sm font-black tracking-tight transition-all active:scale-95 ${
                  active ? 'text-white' : 'text-white/52'
                }`}
              >
                {filter.label}

                {active && (
                  <span className="absolute -bottom-3 left-0 right-0 h-[3px] rounded-full bg-white" />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </header>
  )
}

function CinematicFakeReel({ reel, playing }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <div
        className={`absolute inset-0 bg-cover bg-center ${playing ? 'jr-shot-main' : ''}`}
        style={{ backgroundImage: `url(${reel.thumbnail})` }}
      />

      <div
        className={`absolute inset-0 bg-cover bg-center opacity-0 ${playing ? 'jr-shot-alt' : ''}`}
        style={{ backgroundImage: `url(${reel.altShot || reel.thumbnail})` }}
      />

      <div
        className={`absolute inset-0 bg-cover bg-center opacity-0 ${playing ? 'jr-split-shot' : ''}`}
        style={{ backgroundImage: `url(${reel.thumbnail})` }}
      />

      <div className={`absolute left-6 top-[18%] w-28 h-40 rounded-[28px] overflow-hidden border border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.45)] opacity-0 ${playing ? 'jr-floating-card-a' : ''}`}>
        <img src={reel.altShot || reel.thumbnail} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
        <div className="absolute bottom-2 left-2 text-white text-[10px] font-black">Détail</div>
      </div>

      <div className={`absolute right-5 top-[28%] w-24 h-24 rounded-full overflow-hidden border border-white/25 shadow-[0_20px_70px_rgba(0,0,0,0.45)] opacity-0 ${playing ? 'jr-floating-lens' : ''}`}>
        <img src={reel.thumbnail} alt="" className="w-full h-full object-cover scale-150" />
      </div>

      <div className={`absolute left-4 right-4 top-[42%] h-[1px] bg-white/35 opacity-0 ${playing ? 'jr-scanline' : ''}`} />
      <div className={`absolute inset-0 opacity-0 bg-white ${playing ? 'jr-flash' : ''}`} />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_18%,rgba(255,255,255,0.22),transparent_24%),radial-gradient(circle_at_20%_80%,rgba(139,58,82,0.22),transparent_30%)] mix-blend-screen" />
      <div className={`absolute -left-1/2 top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/18 to-transparent rotate-12 opacity-0 ${playing ? 'jr-light-sweep' : ''}`} />

      <div className={`absolute inset-0 opacity-[0.07] ${playing ? 'jr-grain' : ''}`}>
        <div className="w-full h-full bg-[repeating-linear-gradient(0deg,rgba(255,255,255,.20)_0px,rgba(255,255,255,.20)_1px,transparent_1px,transparent_4px)]" />
      </div>

      <div className="absolute left-4 right-4 top-2 flex gap-1.5">
        <div className="h-1 flex-1 rounded-full bg-white/20 overflow-hidden">
          <div className={`h-full bg-white rounded-full ${playing ? 'jr-progress-a' : ''}`} />
        </div>
        <div className="h-1 flex-1 rounded-full bg-white/20 overflow-hidden">
          <div className={`h-full bg-white rounded-full ${playing ? 'jr-progress-b' : ''}`} />
        </div>
        <div className="h-1 flex-1 rounded-full bg-white/20 overflow-hidden">
          <div className={`h-full bg-white rounded-full ${playing ? 'jr-progress-c' : ''}`} />
        </div>
      </div>

      <div className={`absolute left-4 top-[176px] opacity-0 ${playing ? 'jr-label-a' : ''}`}>
        <div className="rounded-full bg-white/18 border border-white/15 backdrop-blur-xl text-white text-[11px] font-black px-3 py-1.5">
          Plan 01 · Texture
        </div>
      </div>

      <div className={`absolute right-4 top-[220px] opacity-0 ${playing ? 'jr-label-b' : ''}`}>
        <div className="rounded-full bg-primary/90 text-white text-[11px] font-black px-3 py-1.5 shadow-xl">
          Final look
        </div>
      </div>

      <style jsx>{`
        @keyframes shotMain {
          0% { transform: scale(1.05) translate3d(0, 0, 0); filter: saturate(1.04) contrast(1.02); }
          25% { transform: scale(1.13) translate3d(-2%, -1%, 0); filter: saturate(1.08) contrast(1.05); }
          54% { transform: scale(1.08) translate3d(1%, 1.3%, 0); filter: saturate(1.02) contrast(1.03); }
          100% { transform: scale(1.16) translate3d(-1.5%, 0.5%, 0); filter: saturate(1.08) contrast(1.06); }
        }

        @keyframes shotAlt {
          0%, 28% { opacity: 0; transform: scale(1.18) translate3d(3%, 0, 0); }
          34%, 47% { opacity: 0.92; transform: scale(1.10) translate3d(-2%, -1%, 0); }
          54%, 100% { opacity: 0; transform: scale(1.16) translate3d(0, 0, 0); }
        }

        @keyframes splitShot {
          0%, 58% { opacity: 0; clip-path: inset(0 100% 0 0); transform: scale(1.15); }
          64% { opacity: 0.85; clip-path: inset(0 45% 0 0); transform: scale(1.09); }
          78% { opacity: 0.72; clip-path: inset(0 0 0 45%); transform: scale(1.12); }
          86%, 100% { opacity: 0; clip-path: inset(0 0 0 0); transform: scale(1.16); }
        }

        @keyframes floatingCardA {
          0%, 18% { opacity: 0; transform: translate3d(-18px, 22px, 0) scale(.92) rotate(-4deg); }
          26%, 42% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) rotate(-2deg); }
          50%, 100% { opacity: 0; transform: translate3d(-8px, -12px, 0) scale(.96) rotate(-3deg); }
        }

        @keyframes floatingLens {
          0%, 50% { opacity: 0; transform: translate3d(22px, 12px, 0) scale(.85); }
          58%, 76% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
          84%, 100% { opacity: 0; transform: translate3d(12px, -8px, 0) scale(.9); }
        }

        @keyframes scanline {
          0%, 55% { opacity: 0; transform: translateY(-60px); }
          60%, 68% { opacity: .9; transform: translateY(0); }
          76%, 100% { opacity: 0; transform: translateY(80px); }
        }

        @keyframes flash {
          0%, 31% { opacity: 0; }
          32% { opacity: .28; }
          34% { opacity: 0; }
          61% { opacity: 0; }
          62% { opacity: .22; }
          64%, 100% { opacity: 0; }
        }

        @keyframes lightSweep {
          0%, 12% { opacity: 0; transform: translateX(0) rotate(12deg); }
          20% { opacity: .8; }
          42% { opacity: 0; transform: translateX(320%) rotate(12deg); }
          100% { opacity: 0; transform: translateX(320%) rotate(12deg); }
        }

        @keyframes grain {
          0% { transform: translate3d(0, 0, 0); }
          25% { transform: translate3d(-2%, 1%, 0); }
          50% { transform: translate3d(1%, -1%, 0); }
          75% { transform: translate3d(2%, 2%, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }

        @keyframes progressA {
          0% { width: 0%; }
          32% { width: 100%; }
          100% { width: 100%; }
        }

        @keyframes progressB {
          0%, 32% { width: 0%; }
          64% { width: 100%; }
          100% { width: 100%; }
        }

        @keyframes progressC {
          0%, 64% { width: 0%; }
          100% { width: 100%; }
        }

        @keyframes labelA {
          0%, 18% { opacity: 0; transform: translateY(8px); }
          24%, 42% { opacity: 1; transform: translateY(0); }
          50%, 100% { opacity: 0; transform: translateY(-8px); }
        }

        @keyframes labelB {
          0%, 56% { opacity: 0; transform: translateY(8px); }
          62%, 82% { opacity: 1; transform: translateY(0); }
          90%, 100% { opacity: 0; transform: translateY(-8px); }
        }

        .jr-shot-main {
          animation: shotMain 8.5s ease-in-out infinite;
          will-change: transform, filter;
        }

        .jr-shot-alt {
          animation: shotAlt 8.5s ease-in-out infinite;
          will-change: opacity, transform;
        }

        .jr-split-shot {
          animation: splitShot 8.5s ease-in-out infinite;
          will-change: opacity, transform, clip-path;
        }

        .jr-floating-card-a {
          animation: floatingCardA 8.5s ease-in-out infinite;
          will-change: opacity, transform;
        }

        .jr-floating-lens {
          animation: floatingLens 8.5s ease-in-out infinite;
          will-change: opacity, transform;
        }

        .jr-scanline {
          animation: scanline 8.5s ease-in-out infinite;
          will-change: opacity, transform;
        }

        .jr-flash {
          animation: flash 8.5s ease-in-out infinite;
          will-change: opacity;
        }

        .jr-light-sweep {
          animation: lightSweep 8.5s ease-in-out infinite;
          will-change: opacity, transform;
        }

        .jr-grain {
          animation: grain 0.45s steps(2) infinite;
          will-change: transform;
        }

        .jr-progress-a {
          animation: progressA 8.5s linear infinite;
        }

        .jr-progress-b {
          animation: progressB 8.5s linear infinite;
        }

        .jr-progress-c {
          animation: progressC 8.5s linear infinite;
        }

        .jr-label-a {
          animation: labelA 8.5s ease-in-out infinite;
        }

        .jr-label-b {
          animation: labelB 8.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}

function FilterSheet({ open, filters, setFilters, onClose }) {
  if (!open) return null

  function updateFilter(groupKey, value) {
    setFilters((previous) => ({
      ...previous,
      [groupKey]: value,
    }))
  }

  return (
    <div className="fixed inset-0 z-[6000] flex items-end justify-center bg-black/45 backdrop-blur-sm">
      <button aria-label="Fermer" className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-t-[34px] bg-[#fbf7f3] border border-white/70 shadow-[0_-24px_80px_rgba(0,0,0,0.30)] max-h-[82svh] overflow-y-auto">
        <div className="sticky top-0 z-10 bg-[#fbf7f3]/95 backdrop-blur-2xl border-b border-[#eadfd8] px-4 pt-3 pb-4 rounded-t-[34px]">
          <div className="w-12 h-1.5 rounded-full bg-[#d8cbc2] mx-auto mb-4" />

          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-black text-dark tracking-tight">
                Filtres
              </h2>
              <p className="text-xs text-muted mt-1">
                Affine selon le soin, le quartier, la date et le budget.
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white border border-[#eadfd8] text-dark flex items-center justify-center"
            >
              <Icon name="close" className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="px-4 py-5 space-y-6">
          {FILTER_GROUPS.map((group) => (
            <section key={group.key}>
              <h3 className="text-sm font-black text-dark mb-3">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.options.map((option) => {
                  const active = filters[group.key] === option.key

                  return (
                    <button
                      key={option.key}
                      onClick={() => updateFilter(group.key, option.key)}
                      className={`px-4 py-2.5 rounded-full text-xs font-black border transition-all active:scale-95 ${
                        active
                          ? 'bg-primary text-white border-primary shadow-[0_10px_24px_rgba(139,58,82,0.25)]'
                          : 'bg-white text-muted border-[#eadfd8]'
                      }`}
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="sticky bottom-0 bg-[#fbf7f3]/95 backdrop-blur-2xl border-t border-[#eadfd8] p-4 grid grid-cols-2 gap-2">
          <button
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="h-12 rounded-2xl bg-white border border-[#eadfd8] text-dark text-sm font-black"
          >
            Réinitialiser
          </button>

          <button
            onClick={onClose}
            className="h-12 rounded-2xl bg-primary text-white text-sm font-black shadow-[0_12px_30px_rgba(139,58,82,0.30)]"
          >
            Voir les résultats
          </button>
        </div>
      </div>
    </div>
  )
}

function ReelActions({ reel }) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)

  return (
    <div className="absolute right-4 bottom-[205px] z-20 flex flex-col items-center gap-4">
      <button onClick={() => setLiked((v) => !v)} className="flex flex-col items-center gap-1 active:scale-95 transition-all">
        <div className="w-11 h-11 rounded-full bg-black/28 border border-white/15 backdrop-blur-xl flex items-center justify-center shadow-xl">
          <Icon
            name="heart"
            filled={liked}
            className={`w-5 h-5 ${liked ? 'text-red-400' : 'text-white'}`}
          />
        </div>
        <span className="text-white text-[10px] font-black drop-shadow-md">
          {formatCount(reel.likes + (liked ? 1 : 0))}
        </span>
      </button>

      <button onClick={() => setSaved((v) => !v)} className="flex flex-col items-center gap-1 active:scale-95 transition-all">
        <div className="w-11 h-11 rounded-full bg-black/28 border border-white/15 backdrop-blur-xl flex items-center justify-center shadow-xl">
          <Icon name="bookmark" filled={saved} className="w-5 h-5 text-white" />
        </div>
        <span className="text-white text-[10px] font-black drop-shadow-md">
          {formatCount(reel.saves + (saved ? 1 : 0))}
        </span>
      </button>

      <button className="flex flex-col items-center gap-1 active:scale-95 transition-all">
        <div className="w-11 h-11 rounded-full bg-black/28 border border-white/15 backdrop-blur-xl flex items-center justify-center shadow-xl">
          <Icon name="share" className="w-5 h-5 text-white" />
        </div>
        <span className="text-white text-[10px] font-black drop-shadow-md">
          Partager
        </span>
      </button>
    </div>
  )
}

function ProSheet({ reel }) {
  return (
    <div className="absolute left-4 right-4 bottom-[84px] z-20">
      <div className="rounded-[30px] bg-white/94 border border-white/80 backdrop-blur-2xl shadow-[0_22px_80px_rgba(0,0,0,0.28)] overflow-hidden">
        <div className="px-4 pt-4 pb-3">
          <div className="flex items-center gap-3">
            <Link href={`/pro/${reel.proId}`} className="relative shrink-0">
              <img
                src={reel.avatar}
                alt={reel.proName}
                className="w-12 h-12 rounded-2xl object-cover border border-primary/20"
              />
              {reel.verified && (
                <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-primary border-2 border-white flex items-center justify-center">
                  <span className="text-white text-[10px] font-black">✓</span>
                </span>
              )}
            </Link>

            <Link href={`/pro/${reel.proId}`} className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-black text-dark text-sm truncate">{reel.proName}</h3>
                <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                  ★ {reel.rating}
                </span>
              </div>
              <p className="text-xs text-muted mt-0.5 truncate">
                {reel.specialty} · {reel.district}, {reel.location}
              </p>
              <p className="text-[11px] text-muted mt-1">
                {reel.reviews} avis vérifiés
              </p>
            </Link>

            <div className="text-right shrink-0">
              <div className="text-[10px] uppercase tracking-wider text-muted">à partir de</div>
              <div className="text-base font-black text-dark">{reel.price} DH</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 px-3 pb-3">
          <Link
            href={`/pro/${reel.proId}`}
            className="h-12 rounded-2xl border border-border bg-white text-dark text-sm font-black flex items-center justify-center active:scale-[0.98] transition-all"
          >
            Profil
          </Link>

          <Link
            href={`/reservation/${reel.proId}`}
            className="h-12 rounded-2xl bg-primary text-white text-sm font-black flex items-center justify-center shadow-[0_12px_30px_rgba(139,58,82,0.32)] active:scale-[0.98] transition-all"
          >
            Réserver
          </Link>
        </div>
      </div>
    </div>
  )
}

function ReelScreen({ reel }) {
  const [playing, setPlaying] = useState(true)

  return (
    <section className="relative h-[100svh] snap-start overflow-hidden bg-black">
      <CinematicFakeReel reel={reel} playing={playing} />

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,.40) 0%, rgba(0,0,0,.02) 34%, rgba(0,0,0,.12) 56%, rgba(0,0,0,.84) 100%)',
        }}
      />

      <button
        onClick={() => setPlaying((v) => !v)}
        className="absolute left-4 top-[128px] z-20 h-9 px-3 rounded-full bg-black/24 border border-white/15 backdrop-blur-xl text-white text-xs font-black flex items-center gap-1.5 active:scale-95 transition-all"
      >
        <Icon name={playing ? 'pause' : 'play'} className="w-3.5 h-3.5" />
        {playing ? 'Lecture' : 'Pause'}
      </button>

      <div className="absolute left-4 right-20 bottom-[245px] z-20">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/16 border border-white/15 backdrop-blur-xl px-3 py-1.5 text-white text-xs font-black mb-3 shadow-xl">
          <span className="w-1.5 h-1.5 rounded-full bg-green-300" />
          {reel.available}
        </div>

        <h1 className="font-display text-white font-black text-[31px] leading-[0.96] tracking-tight drop-shadow-xl">
          {reel.title}
        </h1>

        <p className="text-white/78 text-sm mt-2 leading-relaxed max-w-[250px] drop-shadow-md">
          {reel.subtitle}
        </p>

        <div className="mt-3 flex items-center gap-2">
          <span className="rounded-full bg-white/15 border border-white/15 backdrop-blur-xl text-white text-[11px] font-black px-3 py-1.5">
            ▶ Reel · {reel.duration}
          </span>
          <span className="rounded-full bg-primary/90 text-white text-[11px] font-black px-3 py-1.5">
            Montage premium
          </span>
        </div>
      </div>

      <ReelActions reel={reel} />
      <ProSheet reel={reel} />
    </section>
  )
}

function matchesBudget(reel, budget) {
  if (budget === 'all') return true
  if (budget === 'low') return reel.price < 300
  if (budget === 'mid') return reel.price >= 300 && reel.price <= 700
  if (budget === 'premium') return reel.price > 700
  return true
}

function matchesZone(reel, zone) {
  if (zone === 'casablanca') return reel.location === 'Casablanca'
  if (zone === 'nearby') return true
  return reel.district.toLowerCase().includes(zone.toLowerCase())
}

export default function HomePage() {
  const [activeIntent, setActiveIntent] = useState('for-you')
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const visibleReels = useMemo(() => {
    let results = REELS.filter((reel) => reel.contexts.includes(activeIntent))

    results = results.filter((reel) => {
      const serviceOk = filters.service === 'all' || reel.serviceType === filters.service
      const zoneOk = matchesZone(reel, filters.zone)
      const availabilityOk = filters.availability === 'all' || reel.availability === filters.availability
      const modeOk = filters.mode === 'all' || reel.mode === filters.mode
      const budgetOk = matchesBudget(reel, filters.budget)

      return serviceOk && zoneOk && availabilityOk && modeOk && budgetOk
    })

    if (results.length > 0) return results

    return REELS
  }, [activeIntent, filters])

  return (
    <div className="relative min-h-screen bg-black">
      <FloatingHeader
        activeIntent={activeIntent}
        setActiveIntent={setActiveIntent}
        filters={filters}
        onOpenFilters={() => setIsFilterOpen(true)}
      />

      <main className="h-[100svh] overflow-y-auto snap-y snap-mandatory">
        {visibleReels.map((reel) => (
          <ReelScreen key={reel.id} reel={reel} />
        ))}
      </main>

      <FilterSheet
        open={isFilterOpen}
        filters={filters}
        setFilters={setFilters}
        onClose={() => setIsFilterOpen(false)}
      />

      <BottomNav />
    </div>
  )
}