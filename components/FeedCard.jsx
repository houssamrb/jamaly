'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

function formatDuration(minutes) {
  if (!minutes) return null
  if (minutes < 60) return `${minutes}min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h${m}` : `${h}h`
}

function VerifiedBadge() {
  return (
    <svg className="w-3.5 h-3.5 text-primary" viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  )
}

export default function FeedCard({ look }) {
  const [saved, setSaved] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const pro = look.professionals

  return (
    <div className="bg-card rounded-xl2 shadow-card overflow-hidden fade-up">
      {/* Thumbnail */}
      <Link href={`/pro/${pro?.id}?look=${look.id}`}>
        <div className="relative w-full aspect-[4/3] bg-soft overflow-hidden">
          {!imgLoaded && <div className="absolute inset-0 skeleton" />}
          <Image
            src={look.media_url}
            alt={look.title}
            fill
            className={`object-cover transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImgLoaded(true)}
            sizes="(max-width: 768px) 100vw, 400px"
          />

          {/* Badge vidéo */}
          {look.media_type === 'video' && (
            <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full backdrop-blur-sm">
              {look.duration_video || '0:24'}
            </div>
          )}

          {/* Badge catégorie */}
          <div className="absolute top-2 left-2">
            <span className="bg-black/50 text-white text-xs px-2.5 py-1 rounded-full backdrop-blur-sm capitalize">
              {look.category}
            </span>
          </div>
        </div>
      </Link>

      {/* Info */}
      <div className="p-3.5">
        {/* Pro row */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <Link href={`/pro/${pro?.id}`} className="flex items-center gap-2 min-w-0">
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-soft flex-shrink-0 overflow-hidden">
              {pro?.profile_image_url ? (
                <Image src={pro.profile_image_url} alt={pro?.name} width={32} height={32} className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-primary font-display text-xs font-bold">
                  {pro?.name?.[0]}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="font-medium text-dark text-sm truncate">{pro?.name}</span>
                {pro?.identity_verified && <VerifiedBadge />}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                </svg>
                <span className="truncate">{pro?.city} · {look.district || pro?.district}</span>
              </div>
            </div>
          </Link>

          {/* Save */}
          <button
            onClick={() => setSaved(s => !s)}
            className="flex-shrink-0 p-1.5 rounded-full hover:bg-soft transition-colors"
          >
            <svg className={`w-5 h-5 transition-colors ${saved ? 'fill-primary text-primary' : 'text-muted'}`}
              viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M17 3H7a2 2 0 00-2 2v16l7-3 7 3V5a2 2 0 00-2-2z"/>
            </svg>
          </button>
        </div>

        {/* Titre + prix */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="font-display text-dark font-semibold text-base leading-tight">{look.title}</h3>
            {look.duration_minutes && (
              <span className="text-xs text-muted">{formatDuration(look.duration_minutes)}</span>
            )}
          </div>
          <span className="font-semibold text-primary text-base flex-shrink-0">
            {look.price} DH
          </span>
        </div>

        {/* Rating + CTA */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-muted">
            <svg className="w-3.5 h-3.5 fill-amber-400 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            <span className="font-medium text-dark">{pro?.rating}</span>
            <span>({pro?.reviews_count} avis)</span>
          </div>

          <Link
            href={`/pro/${pro?.id}?look=${look.id}&action=book`}
            className="bg-primary text-white text-xs font-semibold px-4 py-2 rounded-full shadow-btn hover:bg-accent transition-colors active:scale-95"
          >
            Réserver ce look
          </Link>
        </div>
      </div>
    </div>
  )
}
