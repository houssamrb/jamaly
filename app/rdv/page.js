'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import BottomNav from '@/components/BottomNav'

const APPOINTMENTS = [
  {
    id: 1,
    proId: 'p1',
    pro: 'Nour Beauty',
    specialty: 'Maquillage',
    service: 'Soft Glam lumineux',
    date: 'Samedi 25 mai',
    shortDate: '25 mai',
    time: '10:00',
    city: 'Casablanca',
    district: 'Maârif',
    status: 'confirmed',
    price: 600,
    duration: '1h30',
    payment: 'Espèces sur place',
    address: 'Bd Zerktouni, Maârif',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300',
    cover: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900&h=700&fit=crop',
  },
  {
    id: 2,
    proId: 'p2',
    pro: 'Lina Nails',
    specialty: 'Onglerie',
    service: 'Baby Boomer naturel',
    date: 'Mardi 28 mai',
    shortDate: '28 mai',
    time: '14:00',
    city: 'Rabat',
    district: 'Agdal',
    status: 'pending',
    price: 280,
    duration: '1h15',
    payment: 'À confirmer',
    address: 'Agdal, Rabat',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
    cover: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&h=700&fit=crop',
  },
  {
    id: 3,
    proId: 'p3',
    pro: 'Brow & Lashes by Sara',
    specialty: 'Sourcils & Cils',
    service: 'Brow Lift signature',
    date: 'Lundi 20 mai',
    shortDate: '20 mai',
    time: '11:00',
    city: 'Marrakech',
    district: 'Guéliz',
    status: 'done',
    price: 350,
    duration: '1h',
    payment: 'Payé',
    address: 'Guéliz, Marrakech',
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=300',
    cover: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=900&h=700&fit=crop',
  },
]

const TABS = [
  { key: 'upcoming', label: 'À venir' },
  { key: 'pending', label: 'En attente' },
  { key: 'past', label: 'Passés' },
]

const STATUS = {
  confirmed: {
    label: 'Confirmé',
    short: 'Confirmé',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description: 'Ton créneau est validé. Tu recevras un rappel avant le rendez-vous.',
  },
  pending: {
    label: 'En attente',
    short: 'À valider',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    description: 'La prestataire doit encore confirmer ce créneau.',
  },
  done: {
    label: 'Terminé',
    short: 'Terminé',
    className: 'bg-stone-100 text-stone-600 border-stone-200',
    description: 'La prestation est terminée. Tu peux laisser un avis.',
  },
}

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
    bell: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 17h5l-1.405-1.405A2.03 2.03 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
      />
    ),
    calendar: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    ),
    clock: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z"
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
    plus: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 4v16m8-8H4"
      />
    ),
    message: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      />
    ),
  }

  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      {icons[name]}
    </svg>
  )
}

function getFilteredAppointments(tab) {
  return APPOINTMENTS.filter((appointment) => {
    if (tab === 'upcoming') return appointment.status === 'confirmed'
    if (tab === 'pending') return appointment.status === 'pending'
    return appointment.status === 'done'
  })
}

function getTabCount(tab) {
  return getFilteredAppointments(tab).length
}

function TopBar() {
  return (
    <header className="sticky top-0 z-30 bg-[#fbf7f3]/95 backdrop-blur-2xl border-b border-[#eadfd8]/70">
      <div className="relative px-4 pt-4 pb-3">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-full bg-white border border-[#eadfd8] shadow-[0_10px_30px_rgba(74,38,45,0.07)] flex items-center justify-center">
            <span className="font-black text-primary text-sm">J</span>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 text-center">
            <div className="font-display text-dark font-black text-xl leading-none tracking-tight">
              Jamaly
            </div>
            <div className="text-[9px] uppercase tracking-[0.24em] text-primary/70 mt-1">
              Rendez-vous
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="relative w-10 h-10 rounded-full bg-white border border-[#eadfd8] shadow-[0_10px_30px_rgba(74,38,45,0.07)] flex items-center justify-center active:scale-95 transition-all">
              <Icon name="bell" className="w-4 h-4 text-dark" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
            </button>

            <button className="w-10 h-10 rounded-full bg-white border border-[#eadfd8] shadow-[0_10px_30px_rgba(74,38,45,0.07)] flex items-center justify-center active:scale-95 transition-all">
              <Icon name="search" className="w-4 h-4 text-dark" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

function PageIntro() {
  const activeCount = APPOINTMENTS.filter((item) => item.status === 'confirmed').length

  return (
    <section className="px-4 pt-5 pb-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[34px] leading-none font-black text-dark tracking-tight">
            Rendez-vous
          </h1>
          <p className="text-sm text-muted mt-2 leading-relaxed">
            Suis tes demandes, confirmations et prestations passées.
          </p>
        </div>

        <Link
          href="/"
          className="h-11 px-4 rounded-2xl bg-primary text-white text-sm font-black flex items-center gap-1.5 shadow-[0_12px_30px_rgba(139,58,82,0.25)] active:scale-[0.98] transition-all shrink-0"
        >
          <Icon name="plus" className="w-4 h-4" />
          Réserver
        </Link>
      </div>

      <div className="mt-5 rounded-[28px] bg-white border border-[#eadfd8] shadow-[0_16px_45px_rgba(74,38,45,0.08)] p-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <Icon name="calendar" className="w-5 h-5" />
          </div>

          <div className="flex-1">
            <div className="text-sm font-black text-dark">
              {activeCount} rendez-vous actif
            </div>
            <p className="text-xs text-muted mt-0.5">
              Prochain créneau : samedi 25 mai à 10:00.
            </p>
          </div>

          <div className="text-right">
            <div className="text-lg font-black text-primary leading-none">10:00</div>
            <div className="text-[9px] uppercase tracking-wider text-muted mt-1">prochain</div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Tabs({ tab, setTab }) {
  return (
    <div className="sticky top-[68px] z-20 bg-[#fbf7f3]/95 backdrop-blur-2xl border-y border-[#eadfd8]/70">
      <div className="px-4 py-3">
        <div className="grid grid-cols-3 gap-1 rounded-[22px] bg-[#f1e8e1] p-1">
          {TABS.map((item) => {
            const active = tab === item.key
            const count = getTabCount(item.key)

            return (
              <button
                key={item.key}
                onClick={() => setTab(item.key)}
                className={`h-10 rounded-[18px] text-xs font-black flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] ${
                  active
                    ? 'bg-primary text-white shadow-[0_12px_26px_rgba(139,58,82,0.25)]'
                    : 'text-muted'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`min-w-5 h-5 px-1.5 rounded-full text-[10px] flex items-center justify-center ${
                    active ? 'bg-white/18 text-white' : 'bg-white/70 text-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function AppointmentCard({ appointment }) {
  const status = STATUS[appointment.status]

  return (
    <article className="rounded-[32px] bg-white border border-[#eadfd8] overflow-hidden shadow-[0_18px_55px_rgba(74,38,45,0.09)]">
      <div className="relative h-40 bg-soft overflow-hidden">
        <img
          src={appointment.cover}
          alt={appointment.service}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/12 to-transparent" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className={`px-3 py-1.5 rounded-full border text-xs font-black ${status.className}`}>
            {status.short}
          </span>

          <span className="px-3 py-1.5 rounded-full bg-black/30 text-white border border-white/15 backdrop-blur-xl text-xs font-black">
            {appointment.price} DH
          </span>
        </div>

        <div className="absolute left-4 right-4 bottom-4">
          <h2 className="font-display text-white text-2xl font-black leading-tight tracking-tight">
            {appointment.service}
          </h2>

          <div className="flex items-center gap-2 text-white/78 text-xs mt-2">
            <span>{appointment.specialty}</span>
            <span>·</span>
            <span>{appointment.duration}</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <Link href={`/pro/${appointment.proId}`} className="flex items-center gap-3 mb-4">
          <img
            src={appointment.image}
            alt={appointment.pro}
            className="w-12 h-12 rounded-2xl object-cover border border-primary/20"
          />

          <div className="flex-1 min-w-0">
            <div className="text-sm font-black text-dark truncate">
              {appointment.pro}
            </div>
            <div className="text-xs text-muted mt-0.5">
              {appointment.district}, {appointment.city}
            </div>
          </div>

          <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <Icon name="chevron" className="w-4 h-4" />
          </div>
        </Link>

        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="rounded-2xl bg-[#f8f1ed] p-3">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted font-bold mb-1">
              <Icon name="calendar" className="w-3.5 h-3.5" />
              Date
            </div>
            <div className="text-sm font-black text-dark">{appointment.date}</div>
          </div>

          <div className="rounded-2xl bg-[#f8f1ed] p-3">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted font-bold mb-1">
              <Icon name="clock" className="w-3.5 h-3.5" />
              Heure
            </div>
            <div className="text-sm font-black text-dark">{appointment.time}</div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#f8f1ed] p-3 mb-4">
          <div className="flex items-start gap-2">
            <Icon name="location" className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <div>
              <div className="text-xs font-black text-dark">{appointment.address}</div>
              <div className="text-[11px] text-muted mt-0.5">{appointment.payment}</div>
            </div>
          </div>
        </div>

        <p className="text-xs text-muted leading-relaxed mb-4">
          {status.description}
        </p>

        <div className="grid grid-cols-2 gap-2">
          <button className="h-12 rounded-2xl bg-white border border-border text-dark text-sm font-black active:scale-[0.98] transition-all">
            Détails
          </button>

          {appointment.status === 'confirmed' && (
            <button className="h-12 rounded-2xl bg-red-50 border border-red-100 text-red-500 text-sm font-black active:scale-[0.98] transition-all">
              Annuler
            </button>
          )}

          {appointment.status === 'pending' && (
            <button className="h-12 rounded-2xl bg-primary text-white text-sm font-black shadow-[0_12px_30px_rgba(139,58,82,0.25)] active:scale-[0.98] transition-all">
              Relancer
            </button>
          )}

          {appointment.status === 'done' && (
            <button className="h-12 rounded-2xl bg-primary text-white text-sm font-black shadow-[0_12px_30px_rgba(139,58,82,0.25)] active:scale-[0.98] transition-all">
              Laisser un avis
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

function EmptyState({ tab }) {
  const labels = {
    upcoming: {
      title: 'Aucun rendez-vous confirmé',
      description: 'Explore les looks, choisis une pro et réserve ton prochain soin.',
    },
    pending: {
      title: 'Aucune demande en attente',
      description: 'Les demandes envoyées aux prestataires apparaîtront ici.',
    },
    past: {
      title: 'Aucun rendez-vous passé',
      description: 'Ton historique beauté apparaîtra ici après tes prestations.',
    },
  }

  const content = labels[tab]

  return (
    <div className="rounded-[32px] bg-white border border-[#eadfd8] p-6 text-center shadow-[0_18px_55px_rgba(74,38,45,0.08)]">
      <div className="w-16 h-16 mx-auto rounded-3xl bg-primary/10 text-primary flex items-center justify-center mb-4">
        <Icon name="calendar" className="w-7 h-7" />
      </div>

      <h3 className="font-display text-xl font-black text-dark">
        {content.title}
      </h3>

      <p className="text-sm text-muted mt-2 leading-relaxed">
        {content.description}
      </p>

      <Link
        href="/"
        className="inline-flex mt-5 h-12 px-6 rounded-2xl bg-primary text-white text-sm font-black items-center justify-center shadow-[0_12px_30px_rgba(139,58,82,0.25)]"
      >
        Explorer les looks
      </Link>
    </div>
  )
}

function HelpCard() {
  return (
    <div className="rounded-[28px] bg-[#25191b] text-white overflow-hidden shadow-[0_18px_55px_rgba(74,38,45,0.14)]">
      <div className="relative p-4">
        <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-primary/40 blur-3xl" />

        <div className="relative flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
            <Icon name="message" className="w-5 h-5 text-white" />
          </div>

          <div className="flex-1">
            <div className="text-sm font-black">Besoin d’aide ?</div>
            <div className="text-xs text-white/60 mt-0.5">
              Modifier, annuler ou contacter une prestataire.
            </div>
          </div>

          <Icon name="chevron" className="w-4 h-4 text-white/60" />
        </div>
      </div>
    </div>
  )
}

export default function RdvPage() {
  const [tab, setTab] = useState('upcoming')

  const filtered = useMemo(() => getFilteredAppointments(tab), [tab])

  return (
    <div className="min-h-screen bg-[#fbf7f3] pb-28">
      <TopBar />
      <PageIntro />
      <Tabs tab={tab} setTab={setTab} />

      <main className="px-4 pt-5 space-y-5">
        <div>
          <h2 className="font-display text-dark text-2xl font-black tracking-tight">
            {tab === 'upcoming' && 'À venir'}
            {tab === 'pending' && 'Demandes envoyées'}
            {tab === 'past' && 'Historique'}
          </h2>

          <p className="text-xs text-muted mt-1">
            {filtered.length} rendez-vous dans cette section.
          </p>
        </div>

        {filtered.length === 0 ? (
          <EmptyState tab={tab} />
        ) : (
          <div className="space-y-4">
            {filtered.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
          </div>
        )}

        <HelpCard />
      </main>

      <BottomNav />
    </div>
  )
}