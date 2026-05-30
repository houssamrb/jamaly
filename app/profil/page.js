'use client'
import BottomNav from '@/components/BottomNav'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const MOCK_USER = {
  name: 'Sarah Benali',
  city: 'Casablanca, Maroc',
  avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200',
}

const MOCK_RESERVATIONS = [
  { id: 1, pro: 'Nour Beauty', specialty: 'Maquillage', date: 'Sam. 25 Mai 2024', time: '10:00', city: 'Casablanca', status: 'confirmed', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100' },
  { id: 2, pro: 'Lina Nails', specialty: 'Onglerie', date: 'Mar. 28 Mai 2024', time: '14:00', city: 'Rabat', status: 'pending', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=100' },
  { id: 3, pro: 'Brow & Lashes by Sara', specialty: 'Sourcils & Cils', date: 'Lun. 20 Mai 2024', time: '11:00', city: 'Marrakech', status: 'done', image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=100' },
]

const MOCK_PROS = [
  { id: 'p1', name: 'Nour Beauty', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100' },
  { id: 'p2', name: 'Lina Nails', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=100' },
  { id: 'p3', name: 'Brow & Co', image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=100' },
  { id: 'p4', name: 'Soft Glam', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=100' },
]

const MOCK_SAVED = [
  { id: '1', media_url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=200', duration: '0:24' },
  { id: '2', media_url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=200', duration: '0:19' },
  { id: '3', media_url: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=200', duration: '0:18' },
  { id: '4', media_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=200', duration: '0:21' },
]

const STATUS = {
  confirmed: { label: 'Confirmé', bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
  pending:   { label: 'En attente', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  done:      { label: 'Terminé', bg: 'bg-gray-50', text: 'text-gray-500', border: 'border-gray-200' },
}

const MENU = [
  { icon: '📍', label: 'Mes adresses' },
  { icon: '💳', label: 'Paiement' },
  { icon: '🔔', label: 'Notifications' },
  { icon: '❓', label: 'Aide' },
  { icon: '⚙️', label: 'Paramètres' },
]

export default function ProfilPage() {
  const [tab, setTab] = useState('rdv')

  return (
    <div className="min-h-screen bg-cream pb-24">

      {/* Header */}
      <header className="sticky top-0 z-20 bg-cream/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between px-4 h-16">
          <span className="font-display text-dark font-semibold text-lg tracking-tight">Jamaly</span>
          <button className="p-2 rounded-full hover:bg-soft transition-colors relative">
            <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
            </svg>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"/>
          </button>
        </div>
      </header>

      <div className="px-4 pt-5 pb-4">

        {/* User card */}
        <div className="bg-white rounded-xl p-4 shadow-card flex items-center gap-3 mb-5">
          <div className="w-14 h-14 rounded-full overflow-hidden relative flex-shrink-0">
            <Image src={MOCK_USER.avatar} alt={MOCK_USER.name} fill className="object-cover"/>
          </div>
          <div className="flex-1">
            <div className="font-display font-bold text-dark text-base">{MOCK_USER.name}</div>
            <div className="flex items-center gap-1 text-xs text-muted mt-0.5">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              </svg>
              {MOCK_USER.city}
            </div>
          </div>
          <button className="p-2 rounded-full hover:bg-soft">
            <svg className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        {/* Mes infos */}
        <h2 className="font-semibold text-dark text-sm mb-3">Mes informations</h2>
        <div className="grid grid-cols-4 gap-2 mb-5">
          {[
            { icon: '📅', label: 'Réservations', tab: 'rdv' },
            { icon: '⭐', label: 'Avis', tab: 'avis' },
            { icon: '❤️', label: 'Favoris', tab: 'favoris' },
            { icon: '🏷️', label: 'Bons plans', tab: 'bons' },
          ].map(item => (
            <button key={item.tab} onClick={() => setTab(item.tab)}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all ${
                tab === item.tab ? 'bg-primary/10 border-2 border-primary/30' : 'bg-white shadow-card border-2 border-transparent'
              }`}>
              <span className="text-xl">{item.icon}</span>
              <span className="text-[10px] text-muted text-center leading-tight">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Prestataires suivis */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-dark text-sm">Prestataires suivis</h2>
          <button className="text-xs text-primary font-medium">Voir tout</button>
        </div>
        <div className="flex gap-3 mb-5 overflow-x-auto pb-1" style={{scrollbarWidth:'none'}}>
          {MOCK_PROS.map(pro => (
            <Link key={pro.id} href={`/pro/${pro.id}`} className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div className="w-14 h-14 rounded-full overflow-hidden relative border-2 border-primary/30">
                <Image src={pro.image} alt={pro.name} fill className="object-cover"/>
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
              </div>
              <span className="text-[10px] text-muted text-center max-w-[56px] leading-tight truncate w-full text-center">
                {pro.name}
              </span>
            </Link>
          ))}
        </div>

        {/* Vidéos enregistrées */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-dark text-sm">Vidéos enregistrées</h2>
          <button className="text-xs text-primary font-medium">Voir tout</button>
        </div>
        <div className="grid grid-cols-4 gap-2 mb-5">
          {MOCK_SAVED.map(v => (
            <div key={v.id} className="relative aspect-square rounded-xl overflow-hidden">
              <Image src={v.media_url} alt="" fill className="object-cover"/>
              <div className="absolute inset-0 bg-black/20"/>
              <div className="absolute top-1 right-1">
                <svg className="w-3.5 h-3.5 text-white fill-white" viewBox="0 0 24 24">
                  <path d="M17 3H7a2 2 0 00-2 2v16l7-3 7 3V5a2 2 0 00-2-2z"/>
                </svg>
              </div>
              <div className="absolute bottom-1 right-1 bg-black/50 text-white text-[9px] px-1 rounded">
                {v.duration}
              </div>
            </div>
          ))}
        </div>

        {/* Réservations si tab actif */}
        {tab === 'rdv' && (
          <>
            <h2 className="font-semibold text-dark text-sm mb-3">Mes réservations</h2>
            <div className="space-y-3">
              {MOCK_RESERVATIONS.map(r => {
                const s = STATUS[r.status]
                return (
                  <div key={r.id} className="bg-white rounded-xl p-4 shadow-card">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden relative flex-shrink-0">
                        <Image src={r.image} alt={r.pro} fill className="object-cover"/>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-dark text-sm">{r.pro}</span>
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${s.bg} ${s.text} ${s.border}`}>
                            {s.label}
                          </span>
                        </div>
                        <div className="text-xs text-muted mt-1">{r.specialty}</div>
                        <div className="flex items-center gap-3 text-xs text-muted mt-1">
                          <span>📅 {r.date}</span>
                          <span>🕐 {r.time}</span>
                          <span>📍 {r.city}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 text-xs text-muted border border-border py-2 rounded-full hover:bg-soft transition-colors">
                        Voir les détails
                      </button>
                      {r.status === 'done' && (
                        <button className="flex-1 text-xs text-primary border border-primary py-2 rounded-full hover:bg-primary/5 transition-colors">
                          ⭐ Laisser un avis
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
              <div className="bg-soft rounded-xl p-3 flex items-center gap-3">
                <span className="text-lg">📅</span>
                <div>
                  <div className="text-xs font-medium text-dark">Besoin d'aide avec un rendez-vous ?</div>
                  <div className="text-xs text-muted">Annuler, modifier ou contacter la prestataire.</div>
                </div>
                <svg className="w-4 h-4 text-muted ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          </>
        )}

        {/* Menu settings */}
        <div className="bg-white rounded-xl shadow-card mt-5 overflow-hidden">
          {MENU.map((item, i) => (
            <button key={i}
              className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-soft transition-colors border-b border-border last:border-none">
              <span className="text-base">{item.icon}</span>
              <span className="text-sm text-dark flex-1 text-left">{item.label}</span>
              <svg className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          ))}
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
          <NavItem href="/messages" icon="messages" label="Messages" />
          <NavItem href="/profil" icon="user" label="Profil" active />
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