'use client'

import { useState } from 'react'
import Link from 'next/link'
import BottomNav from '@/components/BottomNav'

const USER = {
  name: 'Sarah Benali',
  city: 'Casablanca',
  country: 'Maroc',
  avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300',
  cover: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&h=700&fit=crop',
  memberSince: 'Membre depuis 2024',
}

const RESERVATIONS = [
  {
    id: 1,
    proId: 'p1',
    pro: 'Nour Beauty',
    specialty: 'Maquillage',
    service: 'Soft Glam lumineux',
    date: 'Sam. 25 mai',
    time: '10:00',
    city: 'Casablanca',
    district: 'Maârif',
    status: 'confirmed',
    price: 600,
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300',
  },
  {
    id: 2,
    proId: 'p2',
    pro: 'Lina Nails',
    specialty: 'Onglerie',
    service: 'Baby Boomer naturel',
    date: 'Mar. 28 mai',
    time: '14:00',
    city: 'Rabat',
    district: 'Agdal',
    status: 'pending',
    price: 280,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
  },
  {
    id: 3,
    proId: 'p3',
    pro: 'Brow & Co',
    specialty: 'Sourcils & Cils',
    service: 'Brow Lift',
    date: 'Lun. 20 mai',
    time: '11:00',
    city: 'Marrakech',
    district: 'Guéliz',
    status: 'done',
    price: 350,
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=300',
  },
]

const FOLLOWED_PROS = [
  {
    id: 'p1',
    name: 'Nour Beauty',
    specialty: 'Makeup',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300',
  },
  {
    id: 'p2',
    name: 'Lina Nails',
    specialty: 'Ongles',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
  },
  {
    id: 'p3',
    name: 'Brow & Co',
    specialty: 'Sourcils',
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=300',
  },
  {
    id: 'p4',
    name: 'Soft Glam',
    specialty: 'Makeup',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=300',
  },
]

const SAVED_VIDEOS = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=500&fit=crop',
    duration: '0:24',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=500&fit=crop',
    duration: '0:19',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=400&h=500&fit=crop',
    duration: '0:18',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=500&fit=crop',
    duration: '0:21',
  },
]

const TABS = [
  { key: 'reservations', label: 'Réservations' },
  { key: 'saved', label: 'Enregistrés' },
  { key: 'pros', label: 'Prestataires' },
]

const MENU = [
  { icon: 'location', label: 'Mes adresses', subtitle: 'Domicile, travail, lieux favoris' },
  { icon: 'card', label: 'Paiement', subtitle: 'Moyens de paiement et reçus' },
  { icon: 'bell', label: 'Notifications', subtitle: 'Rappels, confirmations et messages' },
  { icon: 'help', label: 'Aide', subtitle: 'Support, annulation et modification' },
  { icon: 'settings', label: 'Paramètres', subtitle: 'Compte, confidentialité et préférences' },
]

const STATUS = {
  confirmed: {
    label: 'Confirmé',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  pending: {
    label: 'En attente',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  done: {
    label: 'Terminé',
    className: 'bg-stone-100 text-stone-600 border-stone-200',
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
    heart: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    ),
    star: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.23 3.79a1 1 0 00.95.69h3.986c.969 0 1.371 1.24.588 1.81l-3.225 2.343a1 1 0 00-.364 1.118l1.23 3.79c.3.921-.755 1.688-1.54 1.118l-3.225-2.343a1 1 0 00-1.175 0L8.18 17.586c-.784.57-1.838-.197-1.539-1.118l1.23-3.79a1 1 0 00-.364-1.118L4.282 9.217c-.783-.57-.38-1.81.588-1.81h3.986a1 1 0 00.95-.69l1.243-3.79z"
      />
    ),
    bookmark: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17 3H7a2 2 0 00-2 2v16l7-3 7 3V5a2 2 0 00-2-2z"
      />
    ),
    card: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
      />
    ),
    help: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8.228 9.228a4 4 0 117.544 1.544c-.876.876-1.772 1.228-2.772 2.228M12 17h.01M12 22a10 10 0 100-20 10 10 0 000 20z"
      />
    ),
    settings: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
      />
    ),
    chevron: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 5l7 7-7 7"
      />
    ),
    edit: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
      />
    ),
  }

  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      {icons[name]}
    </svg>
  )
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
              Profil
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

function ProfileHero() {
  return (
    <section className="px-4 pt-5">
      <div className="rounded-[34px] bg-white border border-[#eadfd8] overflow-hidden shadow-[0_20px_60px_rgba(74,38,45,0.10)]">
        <div className="relative h-40 bg-soft overflow-hidden">
          <img
            src={USER.cover}
            alt={USER.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

          <button className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/18 border border-white/20 backdrop-blur-xl text-white flex items-center justify-center active:scale-95 transition-all">
            <Icon name="edit" className="w-4 h-4" />
          </button>

          <div className="absolute left-4 right-4 bottom-4 flex items-end justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/18 border border-white/20 backdrop-blur-xl text-white text-xs font-bold mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-300" />
                {USER.memberSince}
              </div>

              <h1 className="font-display text-white text-2xl font-black leading-tight tracking-tight">
                {USER.name}
              </h1>

              <p className="text-white/75 text-xs mt-1">
                {USER.city}, {USER.country}
              </p>
            </div>
          </div>
        </div>

        <div className="relative px-4 pb-4">
          <div className="flex items-end justify-between -mt-8 mb-4">
            <img
              src={USER.avatar}
              alt={USER.name}
              className="w-20 h-20 rounded-[26px] object-cover border-4 border-white shadow-xl"
            />

            <Link
              href="/profil/edit"
              className="h-11 px-4 rounded-2xl bg-primary text-white text-sm font-black flex items-center justify-center shadow-[0_12px_30px_rgba(139,58,82,0.25)] active:scale-[0.98] transition-all"
            >
              Modifier
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-2xl bg-[#f8f1ed] p-3">
              <div className="text-lg font-black text-dark">3</div>
              <div className="text-[10px] uppercase tracking-wider text-muted mt-0.5">Réservations</div>
            </div>

            <div className="rounded-2xl bg-[#f8f1ed] p-3">
              <div className="text-lg font-black text-dark">4</div>
              <div className="text-[10px] uppercase tracking-wider text-muted mt-0.5">Favoris</div>
            </div>

            <div className="rounded-2xl bg-[#f8f1ed] p-3">
              <div className="text-lg font-black text-dark">2</div>
              <div className="text-[10px] uppercase tracking-wider text-muted mt-0.5">Avis</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Tabs({ tab, setTab }) {
  return (
    <section className="px-4 pt-5">
      <div className="grid grid-cols-3 gap-1 rounded-[22px] bg-[#f1e8e1] p-1">
        {TABS.map((item) => {
          const active = tab === item.key

          return (
            <button
              key={item.key}
              onClick={() => setTab(item.key)}
              className={`h-11 rounded-[18px] text-xs font-black flex items-center justify-center transition-all active:scale-[0.98] ${
                active
                  ? 'bg-primary text-white shadow-[0_12px_26px_rgba(139,58,82,0.25)]'
                  : 'text-muted'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>
    </section>
  )
}

function SectionHeader({ title, action }) {
  return (
    <div className="flex items-end justify-between mb-3">
      <h2 className="font-display text-dark text-xl font-black tracking-tight">
        {title}
      </h2>

      {action && (
        <button className="text-xs font-black text-primary">
          {action}
        </button>
      )}
    </div>
  )
}

function ReservationCard({ reservation }) {
  const status = STATUS[reservation.status]

  return (
    <Link
      href={`/rdv`}
      className="block rounded-[30px] bg-white border border-[#eadfd8] overflow-hidden shadow-[0_16px_45px_rgba(74,38,45,0.08)] active:scale-[0.99] transition-all"
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <img
            src={reservation.image}
            alt={reservation.pro}
            className="w-14 h-14 rounded-2xl object-cover border border-primary/15"
          />

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-sm font-black text-dark truncate">
                  {reservation.pro}
                </h3>

                <p className="text-xs text-muted mt-0.5 truncate">
                  {reservation.service}
                </p>
              </div>

              <span className={`px-2.5 py-1 rounded-full border text-[10px] font-black shrink-0 ${status.className}`}>
                {status.label}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-3">
              <div className="rounded-2xl bg-[#f8f1ed] p-2">
                <div className="text-[9px] uppercase tracking-wider text-muted font-bold">Date</div>
                <div className="text-[11px] font-black text-dark mt-0.5 truncate">{reservation.date}</div>
              </div>

              <div className="rounded-2xl bg-[#f8f1ed] p-2">
                <div className="text-[9px] uppercase tracking-wider text-muted font-bold">Heure</div>
                <div className="text-[11px] font-black text-dark mt-0.5">{reservation.time}</div>
              </div>

              <div className="rounded-2xl bg-[#f8f1ed] p-2">
                <div className="text-[9px] uppercase tracking-wider text-muted font-bold">Prix</div>
                <div className="text-[11px] font-black text-dark mt-0.5">{reservation.price} DH</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

function FollowedPros() {
  return (
    <section className="px-4 pt-6">
      <SectionHeader title="Prestataires suivis" action="Voir tout" />

      <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
        {FOLLOWED_PROS.map((pro) => (
          <Link
            key={pro.id}
            href={`/pro/${pro.id}`}
            className="w-24 shrink-0 rounded-[26px] bg-white border border-[#eadfd8] p-3 shadow-[0_12px_35px_rgba(74,38,45,0.07)] active:scale-[0.98] transition-all"
          >
            <div className="relative mx-auto w-14 h-14">
              <img
                src={pro.image}
                alt={pro.name}
                className="w-14 h-14 rounded-2xl object-cover border border-primary/15"
              />

              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-primary border-2 border-white flex items-center justify-center">
                <span className="text-white text-[10px] font-black">✓</span>
              </span>
            </div>

            <div className="text-center mt-2">
              <div className="text-[11px] font-black text-dark truncate">
                {pro.name}
              </div>
              <div className="text-[10px] text-muted mt-0.5 truncate">
                {pro.specialty}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

function SavedVideos() {
  return (
    <section className="px-4 pt-6">
      <SectionHeader title="Vidéos enregistrées" action="Voir tout" />

      <div className="grid grid-cols-4 gap-2">
        {SAVED_VIDEOS.map((video) => (
          <div
            key={video.id}
            className="relative aspect-[3/4] rounded-[22px] overflow-hidden bg-soft shadow-[0_10px_26px_rgba(74,38,45,0.08)]"
          >
            <img
              src={video.image}
              alt=""
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />

            <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/18 border border-white/20 backdrop-blur-xl text-white flex items-center justify-center">
              <Icon name="bookmark" className="w-3.5 h-3.5" />
            </div>

            <div className="absolute bottom-2 right-2 rounded-full bg-black/35 text-white text-[9px] font-bold px-2 py-1">
              {video.duration}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function QuickActions() {
  return (
    <section className="px-4 pt-6">
      <SectionHeader title="Mes raccourcis" />

      <div className="grid grid-cols-2 gap-3">
        <Link
          href="/rdv"
          className="rounded-[28px] bg-[#25191b] text-white p-4 overflow-hidden relative shadow-[0_18px_55px_rgba(74,38,45,0.14)]"
        >
          <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-primary/40 blur-3xl" />
          <div className="relative">
            <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center mb-4">
              <Icon name="calendar" className="w-5 h-5" />
            </div>
            <div className="text-sm font-black">Mes rendez-vous</div>
            <div className="text-xs text-white/60 mt-1">Suivi et détails</div>
          </div>
        </Link>

        <Link
          href="/"
          className="rounded-[28px] bg-white border border-[#eadfd8] p-4 shadow-[0_16px_45px_rgba(74,38,45,0.08)]"
        >
          <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
            <Icon name="heart" className="w-5 h-5" />
          </div>
          <div className="text-sm font-black text-dark">Favoris</div>
          <div className="text-xs text-muted mt-1">Looks sauvegardés</div>
        </Link>
      </div>
    </section>
  )
}

function SettingsMenu() {
  return (
    <section className="px-4 pt-6">
      <SectionHeader title="Compte" />

      <div className="rounded-[30px] bg-white border border-[#eadfd8] overflow-hidden shadow-[0_16px_45px_rgba(74,38,45,0.08)]">
        {MENU.map((item, index) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-3 px-4 py-4 text-left active:bg-[#f8f1ed] transition-all ${
              index !== MENU.length - 1 ? 'border-b border-[#eadfd8]' : ''
            }`}
          >
            <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Icon name={item.icon} className="w-5 h-5" />
            </div>

            <div className="flex-1">
              <div className="text-sm font-black text-dark">{item.label}</div>
              <div className="text-xs text-muted mt-0.5">{item.subtitle}</div>
            </div>

            <Icon name="chevron" className="w-4 h-4 text-muted" />
          </button>
        ))}
      </div>
    </section>
  )
}

function ReservationsTab() {
  return (
    <section className="px-4 pt-6">
      <SectionHeader title="Mes réservations" action="Voir tout" />

      <div className="space-y-3">
        {RESERVATIONS.map((reservation) => (
          <ReservationCard key={reservation.id} reservation={reservation} />
        ))}
      </div>
    </section>
  )
}

function SavedTab() {
  return (
    <>
      <SavedVideos />
      <FollowedPros />
    </>
  )
}

function ProsTab() {
  return (
    <>
      <FollowedPros />
      <QuickActions />
    </>
  )
}

export default function ProfilPage() {
  const [tab, setTab] = useState('reservations')

  return (
    <div className="min-h-screen bg-[#fbf7f3] pb-28">
      <TopBar />
      <ProfileHero />
      <Tabs tab={tab} setTab={setTab} />

      {tab === 'reservations' && <ReservationsTab />}
      {tab === 'saved' && <SavedTab />}
      {tab === 'pros' && <ProsTab />}

      <QuickActions />
      <SettingsMenu />

      <BottomNav />
    </div>
  )
}