'use client'
import BottomNav from '@/components/BottomNav'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import FeedCard from '@/components/FeedCard'
import FilterBar from '@/components/FilterBar'
import { getLooks } from '@/lib/supabase'

const MOCK_LOOKS = [
  {
    id: '1', title: 'Soft Glam', category: 'makeup', city: 'Casablanca',
    district: 'Maârif', price: 600, duration_minutes: 90, saves_count: 312,
    media_url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800',
    media_type: 'image',
    professionals: { id: 'p1', name: 'Nour Beauty', city: 'Casablanca', district: 'Maârif',
      rating: 4.9, reviews_count: 127, identity_verified: true,
      profile_image_url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100' }
  },
  {
    id: '2', title: 'Baby Boomer', category: 'nails', city: 'Rabat',
    district: 'Agdal', price: 280, duration_minutes: 75, saves_count: 89,
    media_url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800',
    media_type: 'image',
    professionals: { id: 'p2', name: 'Lina Nails', city: 'Rabat', district: 'Agdal',
      rating: 4.8, reviews_count: 86, identity_verified: true,
      profile_image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' }
  },
  {
    id: '3', title: 'Brow Lift + Teinture', category: 'sourcils', city: 'Marrakech',
    district: 'Guéliz', price: 350, duration_minutes: 60, saves_count: 201,
    media_url: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=800',
    media_type: 'image',
    professionals: { id: 'p3', name: 'Brow & Co', city: 'Marrakech', district: 'Guéliz',
      rating: 4.9, reviews_count: 112, identity_verified: true,
      profile_image_url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100' }
  },
  {
    id: '4', title: 'Maquillage Mariée', category: 'makeup', city: 'Casablanca',
    district: 'Gauthier', price: 1500, duration_minutes: 120, saves_count: 445,
    media_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800',
    media_type: 'image',
    professionals: { id: 'p4', name: 'Studio Nour', city: 'Casablanca', district: 'Gauthier',
      rating: 5.0, reviews_count: 214, identity_verified: true,
      profile_image_url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=100' }
  },
]

const USE_MOCK = true

export default function HomePage() {
  const [looks, setLooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ category: null, city: null })

  useEffect(() => {
    loadLooks()
  }, [filters])

  async function loadLooks() {
    setLoading(true)
    try {
      if (USE_MOCK) {
        let data = MOCK_LOOKS
        if (filters.category) data = data.filter(l => l.category === filters.category)
        if (filters.city) data = data.filter(l => l.city === filters.city)
        await new Promise(r => setTimeout(r, 400))
        setLooks(data)
      } else {
        const data = await getLooks(filters)
        setLooks(data)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-cream">

      {/* Header */}
      <header className="sticky top-0 z-20 bg-cream/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between px-4 h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white text-xs font-display font-bold">J</span>
            </div>
            <span className="font-display text-dark font-semibold text-lg tracking-tight">Jamaly</span>
          </div>
          <button className="p-2 rounded-full hover:bg-soft transition-colors">
            <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>
        </div>
      </header>

      {/* Filters */}
      <FilterBar onFilter={setFilters} />

      {/* Feed */}
      <main className="flex-1 px-4 py-4 pb-24 space-y-4">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-card rounded-xl2 overflow-hidden shadow-card">
                <div className="aspect-[4/3] skeleton" />
                <div className="p-3.5 space-y-2">
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full skeleton" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3.5 skeleton rounded w-24" />
                      <div className="h-3 skeleton rounded w-32" />
                    </div>
                  </div>
                  <div className="h-4 skeleton rounded w-36" />
                  <div className="h-9 skeleton rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : looks.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-4xl mb-3">💅</div>
            <p className="text-muted text-sm">Aucun rendu pour ces filtres</p>
            <button onClick={() => setFilters({ category: null, city: null })}
              className="mt-3 text-primary text-sm font-medium underline">
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          looks.map(look => <FeedCard key={look.id} look={look} />)
        )}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-card border-t border-border pb-safe">
        <div className="flex items-center justify-around h-16 px-2">
          <NavItem href="/" icon="home" label="Accueil" active />
          <NavItem href="/decouvrir" icon="search" label="Découvrir" />
          <Link href="/reservation/nouvelle" className="flex flex-col items-center">
            <div className="w-11 h-11 bg-primary rounded-full flex items-center justify-center shadow-btn -mt-5">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4"/>
              </svg>
            </div>
            <span className="text-[10px] text-muted mt-1">Nouveau</span>
          </Link>
          <NavItem href="/messages" icon="messages" label="Messages" />
          <NavItem href="/profil" icon="user" label="Profil" />
        </div>
      </nav>

    </div>
  )
}

function NavItem({ href, icon, label, active }) {
  const icons = {
    home: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>,
    search: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>,
    messages: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>,
    user: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>,
  }
  return (
    <Link href={href} className="flex flex-col items-center gap-0.5 w-14">
      <svg className={`w-5 h-5 ${active ? 'text-primary' : 'text-muted'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        {icons[icon]}
      </svg>
      <span className={`text-[10px] ${active ? 'text-primary font-semibold' : 'text-muted'}`}>{label}</span>
    </Link>
  )
}