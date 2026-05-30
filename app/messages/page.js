'use client'
import BottomNav from '@/components/BottomNav'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const MOCK_MESSAGES = [
  {
    id: 1, proId: 'p1', name: 'Nour Beauty', specialty: 'Maquillage', city: 'Casablanca',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100',
    lastMessage: "Bonjour ! J'aimerais réserver un créneau pour un maquillage...",
    time: '10:30', unread: 2, verified: true,
  },
  {
    id: 2, proId: 'p2', name: 'Lina Nails', specialty: 'Onglerie', city: 'Rabat',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=100',
    lastMessage: 'Merci pour votre message ! Voici les disponibilités...',
    time: '09:15', unread: 1, verified: true,
  },
  {
    id: 3, proId: 'p3', name: 'Brow & Lashes by Sara', specialty: 'Sourcils & Cils', city: 'Marrakech',
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=100',
    lastMessage: 'Parfait, merci ! À très bientôt pour votre rendez-vous.',
    time: 'Hier', unread: 0, verified: true,
  },
  {
    id: 4, proId: 'p4', name: 'Luxe Beauty Studio', specialty: 'Soins visage', city: 'Casablanca',
    image: 'https://images.unsplash.com/photo-1560066984-138daaa8b6b5?w=100',
    lastMessage: 'Votre réservation du 25 mai à 14h00 est confirmée. À bientôt ✨',
    time: 'Hier', unread: 1, verified: true,
  },
  {
    id: 5, proId: 'p5', name: 'Glow by Meryem', specialty: 'Maquillage', city: 'Tanger',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=100',
    lastMessage: "Bonjour, merci pour votre confiance. N'hésitez pas si vous avez des questions !",
    time: 'Sam.', unread: 0, verified: false,
  },
]

const TABS = ['Tous', 'Demandes', 'Prestataires suivis']

export default function MessagesPage() {
  const [activeTab, setActiveTab] = useState('Tous')
  const [search, setSearch] = useState('')

  const filtered = MOCK_MESSAGES.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-cream pb-24">

      {/* Header */}
      <header className="sticky top-0 z-20 bg-cream/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between px-4 h-16">
          <span className="font-display text-dark font-semibold text-lg tracking-tight">Jamaly</span>
          <button className="p-2 rounded-full hover:bg-soft transition-colors">
            <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>
        </div>
      </header>

      <div className="px-4 pt-5">

        <h1 className="font-display font-bold text-dark text-xl mb-4">Messages</h1>

        {/* Search */}
        <div className="relative mb-4">
          <svg className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher une conversation..."
            className="w-full bg-white border border-border rounded-xl pl-9 pr-4 py-3 text-sm text-dark placeholder-muted outline-none focus:ring-2 focus:ring-primary/20 shadow-card"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1">
            <svg className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/>
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          {TABS.map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeTab === t
                  ? 'bg-primary text-white shadow-btn'
                  : 'bg-white text-muted border border-border'
              }`}>
              {t}
            </button>
          ))}
        </div>

        {/* Conversations */}
        <div className="space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-4xl mb-3">💬</div>
              <p className="text-muted text-sm">Aucune conversation trouvée</p>
            </div>
          ) : (
            filtered.map(m => (
              <Link key={m.id} href={`/messages/${m.proId}`}
                className="flex items-center gap-3 bg-white rounded-xl p-3.5 shadow-card hover:shadow-card-hover transition-all active:scale-98">

                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-14 h-14 rounded-full overflow-hidden relative">
                    <Image src={m.image} alt={m.name} fill className="object-cover"/>
                  </div>
                  {m.unread > 0 && (
                    <div className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-[10px] text-white font-bold">{m.unread}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <div className="flex items-center gap-1">
                      <span className={`text-sm font-semibold ${m.unread > 0 ? 'text-dark' : 'text-muted'}`}>
                        {m.name}
                      </span>
                      {m.verified && (
                        <svg className="w-3.5 h-3.5 text-primary flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                      )}
                    </div>
                    <span className="text-[10px] text-muted flex-shrink-0">{m.time}</span>
                  </div>
                  <div className="text-xs text-muted mb-1">{m.specialty} · {m.city}</div>
                  <p className={`text-xs truncate ${m.unread > 0 ? 'text-dark font-medium' : 'text-muted'}`}>
                    {m.lastMessage}
                  </p>
                </div>

              </Link>
            ))
          )}
        </div>
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-card border-t border-border pb-safe">
        <div className="flex items-center justify-around h-16 px-2">
          <NavItem href="/" icon="home" label="Accueil" />
          <NavItem href="/decouvrir" icon="search" label="Découvrir" />
          <Link href="/reservation/nouvelle" className="flex flex-col items-center">
            <div className="w-11 h-11 bg-primary rounded-full flex items-center justify-center shadow-btn -mt-5">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4"/>
              </svg>
            </div>
            <span className="text-[10px] text-muted mt-1">Nouveau</span>
          </Link>
          <NavItem href="/messages" icon="messages" label="Messages" active />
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