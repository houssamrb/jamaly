'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const MOCK_PRO = {
  id: 'p1',
  name: 'Nour Beauty',
  specialty: ['Makeup', 'Coiffure'],
  city: 'Casablanca',
  district: 'Maârif',
  bio: 'Maquilleuse professionnelle depuis 5 ans. Spécialiste Soft Glam, mariée et soirée. Diplômée en esthétique.',
  profile_image_url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200',
  cover_image_url: 'https://images.unsplash.com/photo-1560066984-138daaa8b6b5?w=800',
  rating: 4.9,
  reviews_count: 127,
  followers_count: 842,
  identity_verified: true,
  diploma_verified: true,
  hygiene_verified: true,
  whatsapp: '0612345678',
  looks: [
    { id: '1', title: 'Soft Glam', category: 'makeup', price: 600, duration_minutes: 90, media_url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400' },
    { id: '2', title: 'Maquillage Mariée', category: 'makeup', price: 1500, duration_minutes: 120, media_url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400' },
    { id: '3', title: 'Maquillage Soirée', category: 'makeup', price: 800, duration_minutes: 90, media_url: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400' },
    { id: '4', title: 'Smoky Eye', category: 'makeup', price: 500, duration_minutes: 60, media_url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400' },
  ],
  services: [
    { name: 'Soft Glam', duration: '1h30', price: 600 },
    { name: 'Maquillage Mariée', duration: '2h', price: 1500 },
    { name: 'Maquillage Soirée', duration: '1h30', price: 800 },
    { name: 'Smoky Eye', duration: '1h', price: 500 },
  ],
  reviews: [
    { id: 1, name: 'Imane M.', rating: 5, comment: 'Absolument parfaite ! Mon maquillage mariée était exactement comme je le voulais.', date: 'Mai 2024' },
    { id: 2, name: 'Sara K.', rating: 5, comment: 'Très professionnelle, à l\'écoute. Je recommande vivement !', date: 'Avril 2024' },
    { id: 3, name: 'Nadia R.', rating: 4, comment: 'Super résultat, tenu toute la soirée. Merci !', date: 'Mars 2024' },
  ]
}

const TABS = ['Portfolio', 'Services', 'Avis', 'À propos']

function Badge({ icon, label }) {
  return (
    <div className="flex flex-col items-center gap-1 flex-1 bg-soft rounded-xl p-2.5">
      <span className="text-lg">{icon}</span>
      <span className="text-[10px] text-muted text-center leading-tight">{label}</span>
    </div>
  )
}

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= Math.round(rating) ? 'text-amber-400' : 'text-gray-200'}`}
          viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

export default function ProPage({ params }) {
  const [tab, setTab] = useState('Portfolio')
  const pro = MOCK_PRO

  return (
    <div className="min-h-screen bg-cream pb-28">

      {/* Header avec retour */}
      <div className="sticky top-0 z-20 bg-cream/90 backdrop-blur-sm">
        <div className="flex items-center justify-between px-4 h-14">
          <Link href="/" className="p-2 rounded-full hover:bg-soft transition-colors">
            <svg className="w-5 h-5 text-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
            </svg>
          </Link>
          <span className="font-display font-semibold text-dark">{pro.name}</span>
          <button className="p-2 rounded-full hover:bg-soft transition-colors">
            <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Cover */}
      <div className="relative h-36 bg-soft">
        <Image src={pro.cover_image_url} alt="cover" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* Avatar + infos */}
      <div className="px-4 -mt-10 relative">
        <div className="flex items-end justify-between mb-3">
          <div className="w-20 h-20 rounded-full border-4 border-white overflow-hidden shadow-card relative">
            <Image src={pro.profile_image_url} alt={pro.name} fill className="object-cover" />
            {pro.identity_verified && (
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
            )}
          </div>
          <button className="px-5 py-2 bg-primary text-white text-sm font-semibold rounded-full shadow-btn">
            Suivre
          </button>
        </div>

        <h1 className="font-display font-bold text-dark text-xl mb-0.5">{pro.name}</h1>
        <div className="flex items-center gap-1.5 text-sm text-muted mb-2">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
          </svg>
          {pro.city} · {pro.district}
          <span className="text-border">·</span>
          {pro.specialty.join(', ')}
        </div>

        {/* Stats */}
        <div className="flex gap-4 mb-4">
          <div className="text-center">
            <div className="font-bold text-dark text-base">{pro.rating}</div>
            <div className="text-xs text-muted">{pro.reviews_count} avis</div>
          </div>
          <div className="w-px bg-border" />
          <div className="text-center">
            <div className="font-bold text-dark text-base">{pro.followers_count}</div>
            <div className="text-xs text-muted">abonnés</div>
          </div>
          <div className="w-px bg-border" />
          <div className="text-center">
            <div className="font-bold text-dark text-base">{pro.looks.length}</div>
            <div className="text-xs text-muted">rendus</div>
          </div>
        </div>

        {/* Badges vérification */}
        <div className="flex gap-2 mb-4">
          {pro.identity_verified && <Badge icon="🪪" label="Identité vérifiée" />}
          {pro.diploma_verified && <Badge icon="🎓" label="Diplôme vérifié" />}
          {pro.hygiene_verified && <Badge icon="✨" label="Hygiène vérifiée" />}
        </div>
      </div>

      {/* Onglets */}
      <div className="sticky top-14 z-10 bg-cream border-b border-border">
        <div className="flex px-4">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-3 text-sm font-medium transition-colors border-b-2 ${
                tab === t ? 'text-primary border-primary' : 'text-muted border-transparent'
              }`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-4">

        {/* PORTFOLIO */}
        {tab === 'Portfolio' && (
          <div className="grid grid-cols-2 gap-2">
            {pro.looks.map(look => (
              <Link key={look.id} href={`/?look=${look.id}`}
                className="relative aspect-square rounded-xl overflow-hidden bg-soft">
                <Image src={look.media_url} alt={look.title} fill className="object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                  <div className="text-white text-xs font-semibold">{look.title}</div>
                  <div className="text-white/80 text-xs">{look.price} DH</div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* SERVICES */}
        {tab === 'Services' && (
          <div className="space-y-3">
            {pro.services.map((s, i) => (
              <div key={i} className="flex items-center justify-between bg-white rounded-xl p-4 shadow-card">
                <div>
                  <div className="font-medium text-dark text-sm">{s.name}</div>
                  <div className="text-xs text-muted mt-0.5">{s.duration}</div>
                </div>
                <div className="text-primary font-bold">{s.price} DH</div>
              </div>
            ))}
          </div>
        )}

        {/* AVIS */}
        {tab === 'Avis' && (
          <div className="space-y-3">
            <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-card mb-2">
              <div className="text-4xl font-bold text-dark">{pro.rating}</div>
              <div>
                <Stars rating={pro.rating} />
                <div className="text-xs text-muted mt-1">{pro.reviews_count} avis vérifiés</div>
              </div>
            </div>
            {pro.reviews.map(r => (
              <div key={r.id} className="bg-white rounded-xl p-4 shadow-card">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                      {r.name[0]}
                    </div>
                    <span className="text-sm font-medium text-dark">{r.name}</span>
                  </div>
                  <span className="text-xs text-muted">{r.date}</span>
                </div>
                <Stars rating={r.rating} />
                <p className="text-sm text-muted mt-2 leading-relaxed">{r.comment}</p>
              </div>
            ))}
          </div>
        )}

        {/* À PROPOS */}
        {tab === 'À propos' && (
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-card">
              <h3 className="font-semibold text-dark text-sm mb-2">Bio</h3>
              <p className="text-sm text-muted leading-relaxed">{pro.bio}</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-card">
              <h3 className="font-semibold text-dark text-sm mb-2">Localisation</h3>
              <div className="flex items-center gap-2 text-sm text-muted">
                <span>📍</span>
                <span>{pro.district}, {pro.city}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CTA fixe en bas */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-border p-4">
        <Link href={`/reservation/${pro.id}`}
          className="flex items-center justify-center gap-2 w-full bg-primary text-white font-semibold py-3.5 rounded-full shadow-btn text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
          Demande de réservation
        </Link>
      </div>

    </div>
  )
}