'use client'
import { useState } from 'react'
import Link from 'next/link'
import BottomNav from '@/components/BottomNav'

const REELS = [
  {
    id: '1',
    proId: 'p1',
    proName: 'Nour Beauty',
    specialty: 'Maquillage',
    location: 'Casablanca',
    district: 'Maârif',
    title: 'Soft Glam lumineux',
    subtitle: 'Peau glowy · liner précis · lèvres nude',
    price: 600,
    rating: 4.9,
    reviews: 127,
    likes: 2400,
    saves: 312,
    duration: '0:24',
    thumbnail: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900&h=1400&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100',
    available: 'Demain 11:30',
    verified: true,
  },
  {
    id: '2',
    proId: 'p2',
    proName: 'Lina Nails',
    specialty: 'Onglerie',
    location: 'Rabat',
    district: 'Agdal',
    title: 'Baby Boomer naturel',
    subtitle: 'Pose gel · glossy finish · forme amande',
    price: 280,
    rating: 4.8,
    reviews: 86,
    likes: 1800,
    saves: 201,
    duration: '0:19',
    thumbnail: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&h=1400&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
    available: 'Aujourd’hui 16:00',
    verified: true,
  },
  {
    id: '3',
    proId: 'p3',
    proName: 'Brow & Co',
    specialty: 'Sourcils & Cils',
    location: 'Marrakech',
    district: 'Guéliz',
    title: 'Brow Lift signature',
    subtitle: 'Regard structuré · effet naturel',
    price: 350,
    rating: 4.9,
    reviews: 112,
    likes: 3100,
    saves: 445,
    duration: '0:18',
    thumbnail: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=900&h=1400&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=100',
    available: 'Vendredi 14:00',
    verified: true,
  },
  {
    id: '4',
    proId: 'p4',
    proName: 'Studio Nour',
    specialty: 'Maquillage',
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
    avatar: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=100',
    available: 'Cette semaine',
    verified: true,
  },
]

const FILTERS = ['Pour toi', 'Aujourd’hui', 'Makeup', 'Ongles', 'Cils', 'Top notées']

function formatCount(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n.toString()
}

function Icon({ name, className = 'w-5 h-5', filled = false }) {
  const paths = {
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
    calendar: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    ),
  }

  return (
    <svg
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      {paths[name]}
    </svg>
  )
}

function FloatingHeader() {
  return (
    <header className="fixed top-0 left-1/2 -translate-x-1/2 z-40 w-full max-w-md px-4 pt-4 pointer-events-none">
      <div className="flex items-center justify-between pointer-events-auto">
        <Link
          href="/decouvrir"
          className="h-10 px-3 rounded-full bg-black/25 border border-white/15 backdrop-blur-xl text-white shadow-xl flex items-center gap-2"
        >
          <Icon name="location" className="w-3.5 h-3.5 text-white/90" />
          <span className="text-xs font-semibold">Casa</span>
        </Link>

        <div className="absolute left-1/2 -translate-x-1/2 text-center">
          <div className="font-display text-white font-black text-xl tracking-tight drop-shadow-md">
            Jamaly
          </div>
          <div className="text-[9px] uppercase tracking-[0.28em] text-white/65 mt-0.5">
            Beauty feed
          </div>
        </div>

        <button className="w-10 h-10 rounded-full bg-black/25 border border-white/15 backdrop-blur-xl text-white shadow-xl flex items-center justify-center active:scale-95 transition-all">
          <Icon name="search" className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-2 overflow-x-auto pointer-events-auto" style={{ scrollbarWidth: 'none' }}>
        {FILTERS.map((filter, index) => (
          <button
            key={filter}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap backdrop-blur-xl border shadow-lg transition-all active:scale-95 ${
              index === 0
                ? 'bg-white text-dark border-white'
                : 'bg-black/22 text-white border-white/12'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </header>
  )
}

function ReelActions({ reel }) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)

  return (
    <div className="absolute right-4 bottom-[205px] z-20 flex flex-col items-center gap-4">
      <button onClick={() => setLiked((v) => !v)} className="flex flex-col items-center gap-1 active:scale-95 transition-all">
        <div className="w-11 h-11 rounded-full bg-black/25 border border-white/15 backdrop-blur-xl flex items-center justify-center shadow-xl">
          <Icon
            name="heart"
            filled={liked}
            className={`w-5 h-5 ${liked ? 'text-red-400' : 'text-white'}`}
          />
        </div>
        <span className="text-white text-[10px] font-bold drop-shadow-md">
          {formatCount(reel.likes + (liked ? 1 : 0))}
        </span>
      </button>

      <button onClick={() => setSaved((v) => !v)} className="flex flex-col items-center gap-1 active:scale-95 transition-all">
        <div className="w-11 h-11 rounded-full bg-black/25 border border-white/15 backdrop-blur-xl flex items-center justify-center shadow-xl">
          <Icon
            name="bookmark"
            filled={saved}
            className={`w-5 h-5 ${saved ? 'text-white' : 'text-white'}`}
          />
        </div>
        <span className="text-white text-[10px] font-bold drop-shadow-md">
          {formatCount(reel.saves + (saved ? 1 : 0))}
        </span>
      </button>

      <button className="flex flex-col items-center gap-1 active:scale-95 transition-all">
        <div className="w-11 h-11 rounded-full bg-black/25 border border-white/15 backdrop-blur-xl flex items-center justify-center shadow-xl">
          <Icon name="share" className="w-5 h-5 text-white" />
        </div>
        <span className="text-white text-[10px] font-bold drop-shadow-md">
          Partager
        </span>
      </button>
    </div>
  )
}

function ProSheet({ reel }) {
  return (
    <div className="absolute left-4 right-4 bottom-[84px] z-20">
      <div className="rounded-[30px] bg-white/92 border border-white/80 backdrop-blur-2xl shadow-[0_22px_80px_rgba(0,0,0,0.28)] overflow-hidden">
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
                  <span className="text-white text-[10px] font-bold">✓</span>
                </span>
              )}
            </Link>

            <Link href={`/pro/${reel.proId}`} className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-black text-dark text-sm truncate">{reel.proName}</h3>
                <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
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
  return (
    <section className="relative h-[100svh] snap-start overflow-hidden bg-black">
      <img
        src={reel.thumbnail}
        alt={reel.title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,.42) 0%, rgba(0,0,0,.10) 28%, rgba(0,0,0,.15) 52%, rgba(0,0,0,.78) 100%)',
        }}
      />

      <div className="absolute left-4 right-20 bottom-[245px] z-20">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/16 border border-white/15 backdrop-blur-xl px-3 py-1.5 text-white text-xs font-bold mb-3 shadow-xl">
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
          <span className="rounded-full bg-white/15 border border-white/15 backdrop-blur-xl text-white text-[11px] font-bold px-3 py-1.5">
            ▶ Reel · {reel.duration}
          </span>
          <span className="rounded-full bg-primary/90 text-white text-[11px] font-black px-3 py-1.5">
            Match premium
          </span>
        </div>
      </div>

      <ReelActions reel={reel} />
      <ProSheet reel={reel} />
    </section>
  )
}

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-black">
      <FloatingHeader />

      <main className="h-[100svh] overflow-y-auto snap-y snap-mandatory">
        {REELS.map((reel) => (
          <ReelScreen key={reel.id} reel={reel} />
        ))}
      </main>

      <BottomNav />
    </div>
  )
}