'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import BottomNav from '@/components/BottomNav'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false })

const PROS_LIST = [
  {
    id: 'p1',
    name: 'Nour Beauty',
    specialty: 'Maquillage',
    district: 'Maârif',
    city: 'Casablanca',
    rating: 4.9,
    reviews: 127,
    verified: true,
    priceFrom: 600,
    distance: '1.2 km',
    nextSlot: 'Demain 11:30',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300',
    cover: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900&h=700&fit=crop',
  },
  {
    id: 'p2',
    name: 'Lina Nails',
    specialty: 'Onglerie',
    district: 'Racine',
    city: 'Casablanca',
    rating: 4.8,
    reviews: 86,
    verified: true,
    priceFrom: 280,
    distance: '2.4 km',
    nextSlot: 'Aujourd’hui 16:00',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
    cover: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&h=700&fit=crop',
  },
  {
    id: 'p3',
    name: 'Glow Studio',
    specialty: 'Makeup',
    district: 'Ain Diab',
    city: 'Casablanca',
    rating: 4.7,
    reviews: 64,
    verified: true,
    priceFrom: 450,
    distance: '3.1 km',
    nextSlot: 'Vendredi 14:00',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=300',
    cover: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&h=700&fit=crop',
  },
  {
    id: 'p4',
    name: 'Brow & Co',
    specialty: 'Sourcils & Cils',
    district: 'Gauthier',
    city: 'Casablanca',
    rating: 4.9,
    reviews: 112,
    verified: true,
    priceFrom: 350,
    distance: '2.8 km',
    nextSlot: 'Dans 2 jours',
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=300',
    cover: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=900&h=700&fit=crop',
  },
  {
    id: 'p5',
    name: 'Soft Glam Studio',
    specialty: 'Maquillage',
    district: 'Mers Sultan',
    city: 'Casablanca',
    rating: 4.8,
    reviews: 93,
    verified: false,
    priceFrom: 500,
    distance: '4.6 km',
    nextSlot: 'Cette semaine',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=300',
    cover: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900&h=700&fit=crop',
  },
]

const FILTERS = ['Autour de moi', 'Aujourd’hui', 'Makeup', 'Ongles', 'Cils', 'Top notées']

function Icon({ name, className = 'w-4 h-4' }) {
  const icons = {
    search: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    ),
    location: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 21s7-4.438 7-11a7 7 0 10-14 0c0 6.562 7 11 7 11z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 10.5a2 2 0 100-4 2 2 0 000 4z"
        />
      </>
    ),
    sliders: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 6h10M18 6h2M14 6a2 2 0 104 0 2 2 0 00-4 0zM4 12h2M10 12h10M6 12a2 2 0 104 0 2 2 0 00-4 0zM4 18h10M18 18h2M14 18a2 2 0 104 0 2 2 0 00-4 0z"
      />
    ),
    map: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
      />
    ),
    list: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 6h16M4 12h16M4 18h16"
      />
    ),
    chevron: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 5l7 7-7 7"
      />
    ),
    close: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M6 18L18 6M6 6l12 12"
      />
    ),
  }

  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      {icons[name]}
    </svg>
  )
}

function getFullPro(selectedPro) {
  if (!selectedPro) return null
  return PROS_LIST.find((p) => p.id === selectedPro.id) || selectedPro
}

function DiscoverHeader({ viewMode, setViewMode }) {
  return (
    <header
      className="absolute top-0 left-0 right-0 px-4 pt-4 pointer-events-none"
      style={{ zIndex: 3000 }}
    >
      <div className="pointer-events-auto">
        <div className="flex items-center justify-between mb-3">
          <Link
            href="/"
            className="h-10 px-3 rounded-full bg-white/90 border border-white/80 backdrop-blur-2xl shadow-[0_10px_40px_rgba(50,35,30,0.14)] flex items-center gap-2"
          >
            <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
              <Icon name="location" className="w-3.5 h-3.5 text-primary" />
            </span>
            <div className="leading-tight">
              <div className="text-[9px] uppercase tracking-[0.18em] text-muted">Zone</div>
              <div className="text-xs font-black text-dark -mt-0.5">Casa</div>
            </div>
          </Link>

          <div className="absolute left-1/2 -translate-x-1/2 text-center">
            <div className="font-display text-dark font-black text-xl tracking-tight leading-none">
              Découvrir
            </div>
            <div className="text-[9px] uppercase tracking-[0.24em] text-primary/75 mt-1">
              Beauty map
            </div>
          </div>

          <button className="w-10 h-10 rounded-full bg-white/90 border border-white/80 backdrop-blur-2xl shadow-[0_10px_40px_rgba(50,35,30,0.14)] flex items-center justify-center active:scale-95 transition-all">
            <Icon name="search" className="w-4 h-4 text-dark" />
          </button>
        </div>

        <div className="rounded-[28px] bg-white/92 border border-white/80 backdrop-blur-2xl shadow-[0_18px_70px_rgba(60,40,35,0.18)] overflow-hidden">
          <div className="p-3">
            <div className="flex items-center gap-2 rounded-2xl bg-[#f8f1ed] px-3 py-2.5">
              <Icon name="search" className="w-4 h-4 text-muted" />
              <input
                type="text"
                placeholder="Rechercher un soin, une pro, un quartier..."
                className="flex-1 bg-transparent outline-none text-sm text-dark placeholder:text-muted"
              />
              <button className="w-8 h-8 rounded-full bg-white border border-border flex items-center justify-center shadow-sm">
                <Icon name="sliders" className="w-4 h-4 text-primary" />
              </button>
            </div>

            <div className="mt-3 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
              {FILTERS.map((filter, index) => (
                <button
                  key={filter}
                  className={`px-4 py-2 rounded-full text-xs font-black whitespace-nowrap transition-all active:scale-95 ${
                    index === 0
                      ? 'bg-primary text-white shadow-[0_10px_22px_rgba(139,58,82,0.25)]'
                      : 'bg-white text-muted border border-border'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1 p-1 bg-[#f3ebe5]">
            <button
              onClick={() => setViewMode('carte')}
              className={`h-11 rounded-2xl text-sm font-black flex items-center justify-center gap-2 transition-all ${
                viewMode === 'carte'
                  ? 'bg-dark text-white shadow-[0_12px_30px_rgba(0,0,0,0.16)]'
                  : 'text-muted'
              }`}
            >
              <Icon name="map" className="w-4 h-4" />
              Carte
            </button>

            <button
              onClick={() => setViewMode('liste')}
              className={`h-11 rounded-2xl text-sm font-black flex items-center justify-center gap-2 transition-all ${
                viewMode === 'liste'
                  ? 'bg-dark text-white shadow-[0_12px_30px_rgba(0,0,0,0.16)]'
                  : 'text-muted'
              }`}
            >
              <Icon name="list" className="w-4 h-4" />
              Liste
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

function SelectedProSheet({ selectedPro, onClose }) {
  const pro = getFullPro(selectedPro)
  if (!pro) return null

  return (
    <div
      className="absolute left-4 right-4 bottom-[84px]"
      style={{ zIndex: 3200 }}
    >
      <div className="rounded-[32px] bg-white/95 border border-white/80 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.26)] overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/20 backdrop-blur-xl text-white flex items-center justify-center"
        >
          <Icon name="close" className="w-4 h-4" />
        </button>

        <div className="relative h-32 bg-soft overflow-hidden">
          <img
            src={pro.cover || pro.image}
            alt={pro.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />

          <div className="absolute left-4 bottom-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/18 border border-white/20 backdrop-blur-xl text-white text-xs font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-green-300" />
              {pro.nextSlot || 'Disponible bientôt'}
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start gap-3">
            <div className="relative shrink-0 -mt-10">
              <img
                src={pro.image}
                alt={pro.name}
                className="w-16 h-16 rounded-2xl object-cover border-4 border-white shadow-xl"
              />
              {pro.verified && (
                <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-primary border-2 border-white flex items-center justify-center">
                  <span className="text-white text-xs font-black">✓</span>
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-black text-dark text-base truncate">{pro.name}</h3>
                <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-black">
                  ★ {pro.rating}
                </span>
              </div>

              <p className="text-xs text-muted mt-1">
                {pro.specialty} · {pro.district}, {pro.city || 'Casablanca'}
              </p>

              <div className="flex items-center gap-2 mt-2 text-[11px] text-muted">
                <span>{pro.reviews} avis vérifiés</span>
                <span>·</span>
                <span>{pro.distance || 'près de toi'}</span>
              </div>
            </div>

            <div className="text-right shrink-0">
              <div className="text-[9px] uppercase tracking-wider text-muted">dès</div>
              <div className="text-base font-black text-dark">{pro.priceFrom || 500} DH</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4">
            <Link
              href={`/pro/${pro.id}`}
              className="h-12 rounded-2xl bg-white border border-border text-dark text-sm font-black flex items-center justify-center active:scale-[0.98] transition-all"
            >
              Voir profil
            </Link>

            <Link
              href={`/reservation/${pro.id}`}
              className="h-12 rounded-2xl bg-primary text-white text-sm font-black flex items-center justify-center shadow-[0_12px_30px_rgba(139,58,82,0.30)] active:scale-[0.98] transition-all"
            >
              Réserver
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProListCard({ pro }) {
  return (
    <Link
      href={`/pro/${pro.id}`}
      className="block rounded-[30px] bg-white border border-border overflow-hidden shadow-[0_16px_45px_rgba(74,38,45,0.09)] active:scale-[0.99] transition-all"
    >
      <div className="relative h-40 bg-soft">
        <img src={pro.cover} alt={pro.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-white/18 border border-white/20 backdrop-blur-xl text-white text-xs font-bold">
          {pro.nextSlot}
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <h3 className="font-display text-white text-xl font-black leading-tight">
              {pro.name}
            </h3>
            <p className="text-white/75 text-xs mt-1">
              {pro.specialty} · {pro.district}
            </p>
          </div>

          <div className="bg-white/18 border border-white/20 backdrop-blur-xl rounded-2xl px-3 py-2 text-right">
            <div className="text-white text-xs font-black">★ {pro.rating}</div>
            <div className="text-white/70 text-[9px]">{pro.reviews} avis</div>
          </div>
        </div>
      </div>

      <div className="p-4 flex items-center gap-3">
        <img
          src={pro.image}
          alt={pro.name}
          className="w-12 h-12 rounded-2xl object-cover border border-primary/20"
        />

        <div className="flex-1 min-w-0">
          <div className="text-sm font-black text-dark truncate">
            {pro.verified ? '✓ ' : ''}{pro.name}
          </div>
          <div className="text-xs text-muted mt-0.5">
            {pro.distance} · dès {pro.priceFrom} DH
          </div>
        </div>

        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center">
          <Icon name="chevron" className="w-4 h-4" />
        </div>
      </div>
    </Link>
  )
}

export default function DecouvrirPage() {
  const [viewMode, setViewMode] = useState('carte')
  const [selectedPro, setSelectedPro] = useState(null)

  useEffect(() => {
    window.__setJamalyPro = setSelectedPro
    return () => {
      delete window.__setJamalyPro
    }
  }, [])

  return (
    <div className="relative h-[100svh] bg-[#fbf7f3] overflow-hidden">
      <DiscoverHeader viewMode={viewMode} setViewMode={setViewMode} />

      {viewMode === 'carte' && (
        <div className="absolute inset-0">
          <MapView />

          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,rgba(251,247,243,0.80)_0%,rgba(251,247,243,0.16)_30%,rgba(251,247,243,0)_58%)]" />

          <div
            className="absolute left-4 right-4 top-[214px] pointer-events-none"
            style={{ zIndex: 2200 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/88 border border-white/80 backdrop-blur-2xl px-3 py-2 shadow-[0_12px_40px_rgba(70,50,45,0.12)]">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-xs font-black text-dark">
                {PROS_LIST.length} pros trouvées autour de toi
              </span>
            </div>
          </div>

          <SelectedProSheet
            selectedPro={selectedPro}
            onClose={() => setSelectedPro(null)}
          />
        </div>
      )}

      {viewMode === 'liste' && (
        <div
          className="absolute inset-0 overflow-y-auto px-4 pt-[250px] pb-28 bg-[#fbf7f3]"
          style={{ zIndex: 100 }}
        >
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h1 className="font-display text-dark text-2xl font-black tracking-tight">
                Pros proches
              </h1>
              <p className="text-xs text-muted mt-1">
                Disponibilités, notes et styles vérifiés.
              </p>
            </div>

            <span className="text-xs font-black text-primary">
              {PROS_LIST.length} résultats
            </span>
          </div>

          <div className="space-y-4">
            {PROS_LIST.map((pro) => (
              <ProListCard key={pro.id} pro={pro} />
            ))}
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  )
}