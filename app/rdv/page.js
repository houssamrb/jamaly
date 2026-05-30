'use client'
import BottomNav from '@/components/BottomNav'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const MOCK_RDV = [
  {
    id: 1, proId: 'p1', pro: 'Nour Beauty', specialty: 'Maquillage',
    service: 'Soft Glam', date: 'Sam. 25 Mai 2024', time: '10:00',
    city: 'Casablanca', status: 'confirmed',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100',
  },
  {
    id: 2, proId: 'p2', pro: 'Lina Nails', specialty: 'Onglerie',
    service: 'Baby Boomer', date: 'Mar. 28 Mai 2024', time: '14:00',
    city: 'Rabat', status: 'pending',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=100',
  },
  {
    id: 3, proId: 'p3', pro: 'Brow & Lashes by Sara', specialty: 'Sourcils & Cils',
    service: 'Brow Lift', date: 'Lun. 20 Mai 2024', time: '11:00',
    city: 'Marrakech', status: 'done',
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=100',
  },
]

const STATUS = {
  confirmed: { label: 'Confirmé',   bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
  pending:   { label: 'En attente', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', sub: 'En attente de validation par le prestataire' },
  done:      { label: 'Terminé',    bg: 'bg-gray-50',  text: 'text-gray-500',  border: 'border-gray-200' },
}

const TABS = ['À venir', 'En attente', 'Passés']

export default function RdvPage() {
  const [tab, setTab] = useState('À venir')

  const filtered = MOCK_RDV.filter(r => {
    if (tab === 'À venir')    return r.status === 'confirmed'
    if (tab === 'En attente') return r.status === 'pending'
    if (tab === 'Passés')     return r.status === 'done'
  })

  return (
    <div className="min-h-screen bg-cream pb-24">
      <header className="sticky top-0 z-20 bg-cream/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between px-4 h-16">
          <span className="font-display text-dark font-semibold text-lg">Jamaly</span>
          <button className="p-2 rounded-full hover:bg-soft">
            <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>
        </div>
      </header>

      <div className="px-4 pt-5">
        <h1 className="font-display font-bold text-dark text-xl mb-4">Rendez-vous ✨</h1>

        <div className="flex bg-soft rounded-xl p-1 mb-5 gap-1">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
                tab === t ? 'bg-primary text-white shadow-btn' : 'text-muted'
              }`}>
              {t}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">📅</div>
              <p className="font-semibold text-dark text-sm mb-1">Aucun rendez-vous</p>
              <p className="text-muted text-xs mb-5">Découvrez des talents et réservez votre premier soin</p>
              <Link href="/" className="inline-block bg-primary text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-btn">
                Explorer les rendus
              </Link>
            </div>
          ) : filtered.map(r => {
            const s = STATUS[r.status]
            return (
              <div key={r.id} className="bg-white rounded-xl p-4 shadow-card">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden relative flex-shrink-0">
                    <Image src={r.image} alt={r.pro} fill className="object-cover"/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-dark text-sm truncate">{r.pro}</span>
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full border flex-shrink-0 ${s.bg} ${s.text} ${s.border}`}>
                        {s.label}
                      </span>
                    </div>
                    <div className="text-xs text-muted mt-0.5">{r.specialty} · {r.service}</div>
                    {r.status === 'pending' && s.sub && (
                      <div className="text-xs text-amber-600 mt-1">{s.sub}</div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-muted mb-3 bg-soft rounded-lg px-3 py-2">
                  <span>📅 {r.date}</span>
                  <span className="text-border">·</span>
                  <span>🕐 {r.time}</span>
                  <span className="text-border">·</span>
                  <span>📍 {r.city}</span>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 text-xs text-muted border border-border py-2.5 rounded-full hover:bg-soft transition-colors font-medium">
                    Voir les détails
                  </button>
                  {r.status === 'done' && (
                    <button className="flex-1 text-xs text-primary border border-primary py-2.5 rounded-full hover:bg-primary/5 font-medium">
                      ⭐ Laisser un avis
                    </button>
                  )}
                  {r.status === 'confirmed' && (
                    <button className="flex-1 text-xs text-red-500 border border-red-200 py-2.5 rounded-full hover:bg-red-50 font-medium">
                      Annuler
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {filtered.length > 0 && (
          <div className="mt-4 bg-white rounded-xl p-3.5 shadow-card flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-xs font-semibold text-dark">Besoin d'aide avec un rendez-vous ?</div>
              <div className="text-xs text-muted">Annuler, modifier ou contacter la prestataire.</div>
            </div>
            <svg className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </div>
        )}
      </div>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-card border-t border-border pb-safe">
        <div className="flex items-center justify-around h-16 px-2">
          <NavItem href="/" icon="home" label="Accueil" />
          <NavItem href="/decouvrir" icon="search" label="Découvrir" />
          <Link href="/rdv" className="flex flex-col items-center">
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
    home:     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>,
    search:   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>,
    messages: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>,
    user:     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>,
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