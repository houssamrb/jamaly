'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import BottomNav from '@/components/BottomNav'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false })

const PROS_LIST = [
  { id: 'p1', name: 'Nour Beauty', specialty: 'Maquillage', district: 'Maârif', city: 'Casablanca', rating: 4.9, reviews: 127, verified: true, image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200' },
  { id: 'p2', name: 'Lina Nails', specialty: 'Onglerie', district: 'Racine', city: 'Casablanca', rating: 4.8, reviews: 86, verified: true, image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=200' },
  { id: 'p3', name: 'Glow Studio', specialty: 'Makeup', district: 'Ain Diab', city: 'Casablanca', rating: 4.7, reviews: 64, verified: true, image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=200' },
  { id: 'p4', name: 'Brow & Co', specialty: 'Sourcils & Cils', district: 'Gauthier', city: 'Casablanca', rating: 4.9, reviews: 112, verified: true, image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=200' },
  { id: 'p5', name: 'Soft Glam Studio', specialty: 'Maquillage', district: 'Mers Sultan', city: 'Casablanca', rating: 4.8, reviews: 93, verified: false, image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=200' },
]

export default function DecouvrirPage() {
  const [viewMode, setViewMode] = useState('carte')
  const [selectedPro, setSelectedPro] = useState(null)

  useEffect(() => {
    window.__setJamalyPro = setSelectedPro
    return () => { delete window.__setJamalyPro }
  }, [setSelectedPro])

  return (
    <div className="flex flex-col h-screen bg-cream">

      <header className="flex-shrink-0 bg-cream/95 backdrop-blur-sm border-b border-border z-20">
        <div className="flex items-center justify-between px-4 h-14">
          <span className="font-display text-dark font-semibold text-lg">Jamaly</span>
          <button className="p-2 rounded-full hover:bg-soft">
            <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-2 px-4 pb-3 overflow-x-auto" style={{scrollbarWidth:'none'}}>
          {['Géographie', 'Spécialité', 'Disponible le', 'Notes'].map(f => (
            <button key={f} className="flex items-center gap-1 px-3 py-1.5 bg-white border border-border rounded-full text-xs text-muted whitespace-nowrap flex-shrink-0">
              {f}
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
          ))}
        </div>

        <div className="flex mx-4 mb-3 bg-soft rounded-xl p-1 gap-1">
          <button onClick={() => setViewMode('carte')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'carte' ? 'bg-primary text-white shadow-btn' : 'text-muted'
            }`}>
            🗺️ Carte
          </button>
          <button onClick={() => setViewMode('liste')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'liste' ? 'bg-primary text-white shadow-btn' : 'text-muted'
            }`}>
            ☰ Liste
          </button>
        </div>
      </header>

      <div className="flex-1 relative overflow-hidden">

        {viewMode === 'carte' && (
          <div className="absolute inset-0">
            <MapView />

            {selectedPro && (
              <div className="absolute bottom-20 left-4 right-4 bg-white rounded-2xl p-4 border border-border" style={{zIndex: 1000, boxShadow: '0 8px 32px rgba(0,0,0,.15)'}}>
                <button onClick={() => setSelectedPro(null)}
                  className="absolute top-3 right-3 p-1.5 rounded-full bg-soft">
                  <svg className="w-3.5 h-3.5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
                <div className="flex items-center gap-3 mb-3">
                  <img src={selectedPro.image} alt={selectedPro.name}
                    className="w-14 h-14 rounded-xl object-cover flex-shrink-0"/>
                  <div className="flex-1">
                    <div className="font-bold text-dark text-sm mb-0.5">{selectedPro.name}</div>
                    <div className="text-xs text-muted">{selectedPro.specialty} · {selectedPro.district}</div>
                    <div className="text-xs text-muted">⭐ {selectedPro.rating} ({selectedPro.reviews} avis)</div>
                  </div>
                </div>
                <Link href={`/pro/${selectedPro.id}`}
                  className="flex items-center justify-center w-full bg-primary text-white font-semibold py-2.5 rounded-full text-sm">
                  Voir le profil →
                </Link>
              </div>
            )}
          </div>
        )}

        {viewMode === 'liste' && (
          <div className="overflow-y-auto h-full px-4 py-4 pb-24 space-y-3">
            {PROS_LIST.map(pro => (
              <Link key={pro.id} href={`/pro/${pro.id}`}
                className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-card">
                <img src={pro.image} alt={pro.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0"/>
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="font-semibold text-dark text-sm">{pro.name}</span>
                    {pro.verified && <span className="text-primary text-xs">✓</span>}
                  </div>
                  <div className="text-xs text-muted mb-1">{pro.specialty} · {pro.district}</div>
                  <div className="text-xs text-muted">⭐ {pro.rating} ({pro.reviews} avis)</div>
                </div>
                <svg className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </Link>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}