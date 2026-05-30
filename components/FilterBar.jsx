'use client'
import { useState } from 'react'

const CATEGORIES = [
  { id: null,        label: 'Tout',       emoji: '✨' },
  { id: 'nails',     label: 'Ongles',     emoji: '💅' },
  { id: 'lashes',    label: 'Cils',       emoji: '👁️' },
  { id: 'makeup',    label: 'Makeup',     emoji: '💄' },
  { id: 'sourcils',  label: 'Sourcils',   emoji: '🌿' },
  { id: 'coiffure',  label: 'Coiffure',   emoji: '💇' },
  { id: 'soin_visage', label: 'Soins',    emoji: '🌸' },
]

const CITIES = ['Casablanca', 'Rabat', 'Marrakech', 'Tanger', 'Agadir']

export default function FilterBar({ onFilter }) {
  const [activeCategory, setActiveCategory] = useState(null)
  const [activeCity, setActiveCity] = useState(null)

  function handleCategory(id) {
    const newCat = id === activeCategory ? null : id
    setActiveCategory(newCat)
    onFilter?.({ category: newCat, city: activeCity })
  }

  function handleCity(city) {
    const newCity = city === activeCity ? null : city
    setActiveCity(newCity)
    onFilter?.({ category: activeCategory, city: newCity })
  }

  return (
    <div className="border-b border-border bg-cream/95 backdrop-blur-sm sticky top-16 z-10">
      {/* Catégories */}
      <div className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-none no-scrollbar"
           style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id ?? 'all'}
            onClick={() => handleCategory(cat.id)}
            className={`
              flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium
              whitespace-nowrap transition-all duration-200 flex-shrink-0
              ${activeCategory === cat.id
                ? 'bg-primary text-white shadow-btn'
                : 'bg-white text-muted border border-border hover:border-accent hover:text-accent'}
            `}
          >
            <span className="text-base leading-none">{cat.emoji}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Villes */}
      <div className="flex gap-2 overflow-x-auto px-4 pb-3 scrollbar-none no-scrollbar"
           style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {CITIES.map(city => (
          <button
            key={city}
            onClick={() => handleCity(city)}
            className={`
              flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium
              whitespace-nowrap transition-all duration-200 flex-shrink-0
              ${activeCity === city
                ? 'bg-soft text-primary border border-primary'
                : 'bg-white text-muted border border-border hover:border-accent'}
            `}
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {city}
          </button>
        ))}
      </div>
    </div>
  )
}
