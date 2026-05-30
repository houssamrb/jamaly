'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import BottomNav from '@/components/BottomNav'

const SEARCH_DATA = [
  {
    id: 'p1',
    type: 'pro',
    name: 'Nour Beauty',
    specialty: 'Maquillage',
    city: 'Casablanca',
    district: 'Maârif',
    rating: 4.9,
    price: 600,
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300',
    href: '/pro/p1',
    tags: ['maquillage', 'makeup', 'soft glam', 'mariage', 'casablanca', 'maârif'],
  },
  {
    id: 'p2',
    type: 'pro',
    name: 'Lina Nails',
    specialty: 'Onglerie',
    city: 'Casablanca',
    district: 'Racine',
    rating: 4.8,
    price: 280,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
    href: '/pro/p2',
    tags: ['ongles', 'nails', 'baby boomer', 'gel', 'casablanca', 'racine'],
  },
  {
    id: 'p3',
    type: 'pro',
    name: 'Brow & Co',
    specialty: 'Sourcils & Cils',
    city: 'Casablanca',
    district: 'Anfa',
    rating: 4.9,
    price: 350,
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=300',
    href: '/pro/p3',
    tags: ['cils', 'sourcils', 'brow lift', 'lash lift', 'anfa', 'casablanca'],
  },
  {
    id: 'p4',
    type: 'pro',
    name: 'Studio Nour',
    specialty: 'Maquillage mariée',
    city: 'Casablanca',
    district: 'Gauthier',
    rating: 5.0,
    price: 1500,
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=300',
    href: '/pro/p4',
    tags: ['mariage', 'mariée', 'makeup', 'maquillage', 'gauthier', 'premium'],
  },
]

const QUICK_SEARCHES = [
  'Maquillage mariée',
  'Ongles',
  'Cils',
  'À domicile',
  'Dispo aujourd’hui',
  'Moins de 300 DH',
  'Casablanca',
  'Top notées',
]

const CATEGORIES = [
  {
    label: 'Maquillage',
    description: 'Soft glam, soirée, mariée',
    href: '/?service=makeup',
  },
  {
    label: 'Ongles',
    description: 'Gel, baby boomer, nail art',
    href: '/?service=nails',
  },
  {
    label: 'Cils & sourcils',
    description: 'Brow lift, lash lift, restructuration',
    href: '/?service=brows',
  },
  {
    label: 'Soin visage',
    description: 'Glow, nettoyage, peau nette',
    href: '/?service=skin',
  },
]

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
    back: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 19l-7-7 7-7"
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
    chevron: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 5l7 7-7 7"
      />
    ),
  }

  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      {icons[name]}
    </svg>
  )
}

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function searchItems(query) {
  const q = normalize(query.trim())

  if (!q) return []

  return SEARCH_DATA.filter((item) => {
    const searchable = [
      item.name,
      item.specialty,
      item.city,
      item.district,
      ...item.tags,
    ]
      .map(normalize)
      .join(' ')

    return searchable.includes(q)
  })
}

function ResultCard({ item }) {
  return (
    <Link
      href={item.href}
      className="block rounded-[28px] bg-white border border-[#eadfd8] shadow-[0_16px_45px_rgba(74,38,45,0.08)] active:scale-[0.99] transition-all"
    >
      <div className="p-4 flex items-center gap-3">
        <img
          src={item.image}
          alt={item.name}
          className="w-14 h-14 rounded-2xl object-cover border border-primary/15"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-black text-dark truncate">
              {item.name}
            </h2>

            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-black">
              ★ {item.rating}
            </span>
          </div>

          <p className="text-xs text-muted mt-1 truncate">
            {item.specialty} · {item.district}, {item.city}
          </p>

          <p className="text-[11px] text-muted mt-1">
            À partir de {item.price} DH
          </p>
        </div>

        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center">
          <Icon name="chevron" className="w-4 h-4" />
        </div>
      </div>
    </Link>
  )
}

export default function RecherchePage() {
  const [query, setQuery] = useState('')

  const results = useMemo(() => searchItems(query), [query])

  return (
    <div className="min-h-screen bg-[#fbf7f3] pb-28">
      <header className="sticky top-0 z-30 bg-[#fbf7f3]/95 backdrop-blur-2xl border-b border-[#eadfd8]/70">
        <div className="px-4 pt-4 pb-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="w-10 h-10 rounded-full bg-white border border-[#eadfd8] shadow-[0_10px_30px_rgba(74,38,45,0.07)] flex items-center justify-center active:scale-95 transition-all"
            >
              <Icon name="back" className="w-4 h-4 text-dark" />
            </Link>

            <div className="flex-1 flex items-center gap-2 rounded-[22px] bg-white border border-[#eadfd8] px-3 py-2.5 shadow-[0_10px_30px_rgba(74,38,45,0.06)]">
              <Icon name="search" className="w-4 h-4 text-muted" />

              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher un soin, une pro, un quartier..."
                className="flex-1 bg-transparent outline-none text-sm text-dark placeholder:text-muted"
              />

              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="w-8 h-8 rounded-full bg-[#f8f1ed] text-muted flex items-center justify-center active:scale-95 transition-all"
                >
                  <Icon name="close" className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 pt-5">
        {!query && (
          <>
            <section>
              <h1 className="font-display text-[32px] leading-none font-black text-dark tracking-tight">
                Recherche
              </h1>
              <p className="text-sm text-muted mt-2">
                Trouve une prestation, une prestataire ou un quartier.
              </p>
            </section>

            <section className="mt-6">
              <h2 className="text-sm font-black text-dark mb-3">
                Recherches rapides
              </h2>

              <div className="flex flex-wrap gap-2">
                {QUICK_SEARCHES.map((item) => (
                  <button
                    key={item}
                    onClick={() => setQuery(item)}
                    className="px-4 py-2.5 rounded-full bg-white border border-[#eadfd8] text-xs font-black text-muted shadow-sm active:scale-95 transition-all"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-7">
              <h2 className="text-sm font-black text-dark mb-3">
                Catégories
              </h2>

              <div className="space-y-3">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.label}
                    href={category.href}
                    className="block rounded-[28px] bg-white border border-[#eadfd8] shadow-[0_16px_45px_rgba(74,38,45,0.07)] active:scale-[0.99] transition-all"
                  >
                    <div className="p-4 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                        <Icon name="search" className="w-5 h-5" />
                      </div>

                      <div className="flex-1">
                        <div className="text-sm font-black text-dark">
                          {category.label}
                        </div>
                        <div className="text-xs text-muted mt-0.5">
                          {category.description}
                        </div>
                      </div>

                      <Icon name="chevron" className="w-4 h-4 text-muted" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}

        {query && (
          <section>
            <div className="flex items-end justify-between mb-4">
              <div>
                <h1 className="font-display text-[28px] leading-none font-black text-dark tracking-tight">
                  Résultats
                </h1>
                <p className="text-xs text-muted mt-2">
                  {results.length} résultat(s) pour “{query}”
                </p>
              </div>
            </div>

            {results.length === 0 ? (
              <div className="rounded-[32px] bg-white border border-[#eadfd8] p-6 text-center shadow-[0_18px_55px_rgba(74,38,45,0.08)]">
                <div className="w-16 h-16 mx-auto rounded-3xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Icon name="search" className="w-7 h-7" />
                </div>

                <h3 className="font-display text-xl font-black text-dark">
                  Aucun résultat
                </h3>

                <p className="text-sm text-muted mt-2 leading-relaxed">
                  Essaie “maquillage”, “ongles”, “mariage” ou “Casablanca”.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {results.map((item) => (
                  <ResultCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <BottomNav />
    </div>
  )
}