'use client'
import BottomNav from '@/components/BottomNav'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const MOCK_PRO = {
  id: 'p1', name: 'Nour Beauty', specialty: 'Maquillage',
  city: 'Casablanca', district: 'Maârif',
  rating: 4.9, reviews_count: 127,
  profile_image_url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200',
  address: '123, Bd Zerktouni, Maârif, Casablanca',
  whatsapp: '0612345678',
  identity_verified: true,
}

const MOCK_SERVICE = {
  title: 'Soft Glam',
  description: 'Maquillage sophistiqué, peau définie, fini lumineux et longue tenue.',
  price: 600,
  duration: '1h30',
  media_url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=200',
}

const DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']
const SLOTS = ['10:00', '11:30', '14:00', '15:30', '17:00']

export default function ReservationPage() {
  const [selectedDay, setSelectedDay] = useState(1)
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [location, setLocation] = useState('salon')
  const [notes, setNotes] = useState('')
  const [prefs, setPrefs] = useState('')
  const [payment, setPayment] = useState('cash')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const today = new Date()
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    return {
      label: DAYS[d.getDay() === 0 ? 6 : d.getDay() - 1],
      num: d.getDate(),
      full: d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
    }
  })

  async function handleSend() {
    if (!selectedSlot) return
    setSending(true)
    await new Promise(r => setTimeout(r, 1500))
    setSending(false)
    setSent(true)
  }

  if (sent) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-6 text-center">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-5 shadow-btn">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <h1 className="font-display text-2xl font-bold text-dark mb-2">Demande envoyée !</h1>
        <p className="text-muted text-sm mb-1">
          {MOCK_PRO.name} va confirmer votre créneau sous 24h.
        </p>
        <p className="text-muted text-sm mb-8">
          {days[selectedDay].full} · {selectedSlot}
        </p>

        <div className="w-full bg-white rounded-xl p-4 shadow-card mb-4 text-left">
          <div className="flex items-center gap-3 mb-3 pb-3 border-b border-border">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold">
              N
            </div>
            <div>
              <div className="font-semibold text-dark text-sm">{MOCK_PRO.name}</div>
              <div className="text-xs text-muted">{MOCK_SERVICE.title}</div>
            </div>
            <div className="ml-auto font-bold text-primary">{MOCK_SERVICE.price} DH</div>
          </div>
          <div className="space-y-2 text-sm text-muted">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              <span>{days[selectedDay].full} · {selectedSlot}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              </svg>
              <span>{location === 'salon' ? MOCK_PRO.address : 'À domicile'}</span>
            </div>
          </div>
        </div>

        <div className="w-full bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-3 mb-8">
          <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
          </svg>
          <p className="text-sm text-green-700">Confirmation et rappel envoyés sur WhatsApp</p>
        </div>

        <Link href="/" className="w-full bg-primary text-white font-semibold py-3.5 rounded-full text-center text-sm shadow-btn block">
          Retour à l'accueil
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream pb-28">

      {/* Header */}
      <div className="sticky top-0 z-20 bg-cream/90 backdrop-blur-sm border-b border-border">
        <div className="flex items-center px-4 h-14 gap-3">
          <Link href={`/pro/${MOCK_PRO.id}`} className="p-2 rounded-full hover:bg-soft">
            <svg className="w-5 h-5 text-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
            </svg>
          </Link>
          <div className="flex-1 text-center">
            <div className="font-semibold text-dark text-sm">Demande de réservation</div>
            <div className="text-xs text-muted">Vérifiez vos informations avant d'envoyer</div>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">

        {/* Pro card */}
        <div className="bg-white rounded-xl p-4 shadow-card">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-full overflow-hidden relative flex-shrink-0">
              <Image src={MOCK_PRO.profile_image_url} alt={MOCK_PRO.name} fill className="object-cover"/>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-1">
                <span className="font-semibold text-dark text-sm">{MOCK_PRO.name}</span>
                {MOCK_PRO.identity_verified && (
                  <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                )}
              </div>
              <div className="text-xs text-muted">{MOCK_PRO.specialty} · {MOCK_PRO.city}</div>
              <div className="flex items-center gap-1 mt-0.5">
                <svg className="w-3 h-3 text-amber-400 fill-amber-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                <span className="text-xs font-medium text-dark">{MOCK_PRO.rating}</span>
                <span className="text-xs text-muted">({MOCK_PRO.reviews_count} avis)</span>
              </div>
            </div>
            <Link href={`/pro/${MOCK_PRO.id}`}
              className="text-xs text-primary border border-primary px-3 py-1.5 rounded-full font-medium">
              Voir le profil
            </Link>
          </div>

          {/* Service */}
          <div className="flex items-center gap-3 bg-soft rounded-xl p-3">
            <div className="w-14 h-14 rounded-lg overflow-hidden relative flex-shrink-0">
              <Image src={MOCK_SERVICE.media_url} alt={MOCK_SERVICE.title} fill className="object-cover"/>
            </div>
            <div className="flex-1">
              <div className="font-semibold text-dark text-sm">{MOCK_SERVICE.title}</div>
              <div className="text-xs text-muted mt-0.5 leading-relaxed">{MOCK_SERVICE.description}</div>
            </div>
            <div className="text-primary font-bold text-sm flex-shrink-0">{MOCK_SERVICE.price} DH</div>
          </div>
        </div>

        {/* Date */}
        <div className="bg-white rounded-xl p-4 shadow-card">
          <h3 className="font-semibold text-dark text-sm mb-3">Choisis ton jour</h3>
          <div className="flex gap-2 overflow-x-auto pb-1" style={{scrollbarWidth:'none'}}>
            {days.map((d, i) => (
              <button key={i} onClick={() => { setSelectedDay(i); setSelectedSlot(null) }}
                className={`flex flex-col items-center px-3 py-2.5 rounded-xl min-w-[52px] transition-all ${
                  selectedDay === i
                    ? 'bg-primary text-white shadow-btn'
                    : 'bg-soft text-dark hover:bg-border'
                }`}>
                <span className="text-[10px] font-medium mb-0.5 opacity-80">{d.label}</span>
                <span className="text-base font-bold leading-tight">{d.num}</span>
              </button>
            ))}
          </div>

          <h3 className="font-semibold text-dark text-sm mt-4 mb-3">
            Créneaux disponibles · {days[selectedDay]?.label} {days[selectedDay]?.num}
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {SLOTS.map(slot => (
              <button key={slot} onClick={() => setSelectedSlot(slot)}
                className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
                  selectedSlot === slot
                    ? 'bg-primary/10 text-primary border-2 border-primary'
                    : 'bg-soft text-dark hover:bg-border border-2 border-transparent'
                }`}>
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* Lieu */}
        <div className="bg-white rounded-xl p-4 shadow-card">
          <h3 className="font-semibold text-dark text-sm mb-3">Lieu de prestation</h3>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <button onClick={() => setLocation('salon')}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                location === 'salon' ? 'border-primary text-primary bg-primary/5' : 'border-border text-muted'
              }`}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
              </svg>
              Salon
            </button>
            <button onClick={() => setLocation('domicile')}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                location === 'domicile' ? 'border-primary text-primary bg-primary/5' : 'border-border text-muted'
              }`}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
              </svg>
              À domicile
            </button>
          </div>
          {location === 'salon' && (
            <div className="flex items-center gap-2 text-sm text-muted bg-soft rounded-lg px-3 py-2.5">
              <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              </svg>
              {MOCK_PRO.address}
            </div>
          )}
        </div>

        {/* Notes */}
        <div className="bg-white rounded-xl p-4 shadow-card">
          <h3 className="font-semibold text-dark text-sm mb-3">Notes pour la prestataire</h3>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value.slice(0, 250))}
            placeholder="Précisez vos attentes, occasion spéciale, allergies, etc."
            className="w-full bg-soft rounded-xl px-3 py-3 text-sm text-dark placeholder-muted resize-none outline-none focus:ring-2 focus:ring-primary/30"
            rows={3}
          />
          <div className="text-right text-xs text-muted mt-1">{notes.length}/250</div>

          <h3 className="font-semibold text-dark text-sm mb-2 mt-3">
            Préférences <span className="text-muted font-normal">(optionnel)</span>
          </h3>
          <textarea
            value={prefs}
            onChange={e => setPrefs(e.target.value.slice(0, 250))}
            placeholder="Couleurs, style souhaité, détails importants..."
            className="w-full bg-soft rounded-xl px-3 py-3 text-sm text-dark placeholder-muted resize-none outline-none focus:ring-2 focus:ring-primary/30"
            rows={2}
          />
          <div className="text-right text-xs text-muted mt-1">{prefs.length}/250</div>
        </div>

        {/* Info */}
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 flex gap-2">
          <svg className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <p className="text-xs text-primary leading-relaxed">
            Votre demande sera envoyée à la prestataire. Elle devra être validée avant que le rendez-vous ne soit confirmé.
          </p>
        </div>

        {/* Paiement */}
        <div className="bg-white rounded-xl p-4 shadow-card">
          <h3 className="font-semibold text-dark text-sm mb-3">Méthode de paiement</h3>
          <div className="space-y-2">
            <label className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
              payment === 'cash' ? 'border-primary bg-primary/5' : 'border-border'
            }`}>
              <input type="radio" name="payment" value="cash"
                checked={payment === 'cash'} onChange={() => setPayment('cash')} className="text-primary"/>
              <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              <span className="text-sm font-medium text-dark">Espèces sur place</span>
            </label>
            <label className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
              payment === 'card' ? 'border-primary bg-primary/5' : 'border-border'
            }`}>
              <input type="radio" name="payment" value="card"
                checked={payment === 'card'} onChange={() => setPayment('card')} className="text-primary"/>
              <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
              </svg>
              <span className="text-sm font-medium text-dark">Carte bancaire via l'app</span>
            </label>
          </div>
          {payment === 'cash' && (
            <p className="text-xs text-muted mt-2 px-1">
              Le paiement en espèces pourra être déclaré comme effectué par la prestataire après la prestation.
            </p>
          )}
        </div>

      </div>

      {/* CTA fixe */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-border p-4">
        <button
          onClick={handleSend}
          disabled={!selectedSlot || sending}
          className={`w-full font-semibold py-3.5 rounded-full text-sm transition-all ${
            selectedSlot && !sending
              ? 'bg-primary text-white shadow-btn active:scale-95'
              : 'bg-border text-muted cursor-not-allowed'
          }`}>
          {sending ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
              Envoi en cours...
            </span>
          ) : 'Envoyer la demande'}
        </button>
        {!selectedSlot && (
          <p className="text-center text-xs text-muted mt-2">Sélectionne un créneau pour continuer</p>
        )}
      </div>

    </div>
  )
}