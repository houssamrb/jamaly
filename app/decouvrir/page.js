'use client'
import { useState, useEffect, useRef } from 'react'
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

  return (
    <div className="flex flex-col h-screen bg-cream">

      {/* Header */}
      <header className="flex-shrink-0 bg-cream/95 backdrop-blur-sm border-b border-border z-20">
        <div className="flex items-center justify-between px-4 h-14">
          <span className="font-display text-dark font-semibold text-lg">Jamaly</span>
          <button className="p-2 rounded-full hover:bg-soft">
            <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>
        </div>

        {/* Filtres */}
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

        {/* Toggle Carte / Liste */}
        <div className="flex mx-4 mb-3 bg-soft rounded-xl p-1 gap-1">
          <button onClick={() => setViewMode('carte')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'carte' ? 'bg-primary text-white shadow-btn' : 'text-muted'
            }`}>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
            </svg>
            Carte
          </button>
          <button onClick={() => setViewMode('liste')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'liste' ? 'bg-primary text-white shadow-btn' : 'text-muted'
            }`}>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16"/>
            </svg>
            Liste
          </button>
        </div>
      </header>

      {/* Contenu */}
      <div className="flex-1 relative overflow-hidden">

        {/* VUE CARTE */}
        {viewMode === 'carte' && (
          <div className="absolute inset-0">
            <MapView onSelectPro={setSelectedPro} selectedPro={selectedPro} />

            {/* Card pro sélectionnée */}
            {selectedPro && (
              <div className="absolute bottom-20 left-4 right-4 bg-white rounded-2xl shadow-card-hover p-4 z-10">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden relative flex-shrink-0">
                    <Image src={selectedPro.image} alt={selectedPro.name} fill className="object-cover"/>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="font-semibold text-dark text-sm">{selectedPro.name}</span>
                      <svg className="w-3.5 h-3.5 text-primary" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                    </div>
                    <div className="text-xs text-muted">{selectedPro.specialty} · {selectedPro.district}</div>
                    <div className="flex items-center gap-1 mt-1">
                      <svg className="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                      <span className="text-xs font-medium text-dark">{selectedPro.rating}</span>
                    </div>
                  </div>
                  <Link href={`/pro/${selectedPro.id}`}
                    className="bg-primary text-white text-xs font-semibold px-4 py-2 rounded-full shadow-btn">
                    Voir profil
                  </Link>
                </div>
                <button onClick={() => setSelectedPro(null)}
                  className="absolute top-3 right-3 p-1 rounded-full hover:bg-soft">
                  <svg className="w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
            )}
          </div>
        )}

        {/* VUE LISTE */}
        {viewMode === 'liste' && (
          <div className="overflow-y-auto h-full px-4 py-4 pb-24 space-y-3">
            {PROS_LIST.map(pro => (
              <Link key={pro.id} href={`/pro/${pro.id}`}
                className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-card hover:shadow-card-hover transition-all">
                <div className="w-16 h-16 rounded-xl overflow-hidden relative flex-shrink-0">
                  <Image src={pro.image} alt={pro.name} fill className="object-cover"/>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="font-semibold text-dark text-sm">{pro.name}</span>
                    {pro.verified && (
                      <svg className="w-3.5 h-3.5 text-primary" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                    )}
                  </div>
                  <div className="text-xs text-muted mb-1">{pro.specialty} · {pro.district}, {pro.city}</div>
                  <div className="flex items-center gap-1">
                    <svg className="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                    <span className="text-xs font-medium text-dark">{pro.rating}</span>
                    <span className="text-xs text-muted">({pro.reviews} avis)</span>
                  </div>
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