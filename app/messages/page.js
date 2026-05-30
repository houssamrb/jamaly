'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import BottomNav from '@/components/BottomNav'

const CONVERSATIONS = [
  {
    id: 1,
    proId: 'p1',
    name: 'Nour Beauty',
    specialty: 'Maquillage',
    city: 'Casablanca',
    district: 'Maârif',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300',
    lastMessage: "Bonjour, j’aimerais réserver un créneau pour un soft glam demain si possible.",
    time: '10:30',
    unread: 2,
    status: 'active',
    tag: 'Demande',
    verified: true,
  },
  {
    id: 2,
    proId: 'p2',
    name: 'Lina Nails',
    specialty: 'Onglerie',
    city: 'Rabat',
    district: 'Agdal',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
    lastMessage: 'Merci pour votre message. Voici les disponibilités restantes cette semaine.',
    time: '09:15',
    unread: 1,
    status: 'pending',
    tag: 'À confirmer',
    verified: true,
  },
  {
    id: 3,
    proId: 'p3',
    name: 'Brow & Lashes by Sara',
    specialty: 'Sourcils & Cils',
    city: 'Marrakech',
    district: 'Guéliz',
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=300',
    lastMessage: 'Parfait, merci. À très bientôt pour votre rendez-vous.',
    time: 'Hier',
    unread: 0,
    status: 'confirmed',
    tag: 'Confirmé',
    verified: true,
  },
  {
    id: 4,
    proId: 'p4',
    name: 'Luxe Beauty Studio',
    specialty: 'Soins visage',
    city: 'Casablanca',
    district: 'Gauthier',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300',
    lastMessage: 'Votre réservation du 25 mai à 14h00 est confirmée. À bientôt.',
    time: 'Hier',
    unread: 1,
    status: 'confirmed',
    tag: 'Confirmé',
    verified: true,
  },
  {
    id: 5,
    proId: 'p5',
    name: 'Glow by Meryem',
    specialty: 'Maquillage',
    city: 'Tanger',
    district: 'Centre-ville',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=300',
    lastMessage: "Bonjour, merci pour votre confiance. N’hésitez pas si vous avez des questions.",
    time: 'Sam.',
    unread: 0,
    status: 'quiet',
    tag: 'Suivie',
    verified: false,
  },
]

const TABS = [
  { key: 'all', label: 'Tous' },
  { key: 'requests', label: 'Demandes' },
  { key: 'followed', label: 'Suivies' },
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
    sliders: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 6h10M18 6h2M14 6a2 2 0 104 0 2 2 0 00-4 0zM4 12h2M10 12h10M6 12a2 2 0 104 0 2 2 0 00-4 0zM4 18h10M18 18h2M14 18a2 2 0 104 0 2 2 0 00-4 0z"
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
    bell: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 17h5l-1.405-1.405A2.03 2.03 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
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

function filterConversations(conversations, activeTab, search) {
  const q = search.toLowerCase()

  return conversations.filter((conversation) => {
    const matchesSearch =
      conversation.name.toLowerCase().includes(q) ||
      conversation.specialty.toLowerCase().includes(q) ||
      conversation.city.toLowerCase().includes(q)

    if (!matchesSearch) return false

    if (activeTab === 'requests') {
      return conversation.status === 'active' || conversation.status === 'pending'
    }

    if (activeTab === 'followed') {
      return conversation.status === 'confirmed' || conversation.status === 'quiet'
    }

    return true
  })
}

function TopBar({ unreadCount }) {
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
              Messages
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="relative w-10 h-10 rounded-full bg-white border border-[#eadfd8] shadow-[0_10px_30px_rgba(74,38,45,0.07)] flex items-center justify-center active:scale-95 transition-all">
              <Icon name="bell" className="w-4 h-4 text-dark" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
              )}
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

function PageIntro({ unreadCount }) {
  return (
    <section className="px-4 pt-5 pb-4">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-[34px] leading-none font-black text-dark tracking-tight">
            Messages
          </h1>
          <p className="text-sm text-muted mt-2">
            Tes échanges avec les pros beauté.
          </p>
        </div>

        <div className="rounded-3xl bg-primary/10 px-4 py-3 text-right">
          <div className="text-2xl font-black text-primary leading-none">{unreadCount}</div>
          <div className="text-[9px] uppercase tracking-wider text-primary/70 mt-1">
            non lus
          </div>
        </div>
      </div>
    </section>
  )
}

function SearchAndTabs({ search, setSearch, activeTab, setActiveTab }) {
  return (
    <div className="sticky top-[68px] z-20 bg-[#fbf7f3]/95 backdrop-blur-2xl border-y border-[#eadfd8]/70">
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 rounded-[22px] bg-white border border-[#eadfd8] px-3 py-2.5 shadow-[0_10px_30px_rgba(74,38,45,0.06)]">
          <Icon name="search" className="w-4 h-4 text-muted" />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Rechercher une conversation..."
            className="flex-1 bg-transparent outline-none text-sm text-dark placeholder:text-muted"
          />

          <button className="w-8 h-8 rounded-full bg-[#f8f1ed] text-primary flex items-center justify-center active:scale-95 transition-all">
            <Icon name="sliders" className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1 rounded-[22px] bg-[#f1e8e1] p-1 mt-3">
          {TABS.map((tab) => {
            const active = activeTab === tab.key

            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`h-10 rounded-[18px] text-xs font-black flex items-center justify-center transition-all active:scale-[0.98] ${
                  active
                    ? 'bg-primary text-white shadow-[0_12px_26px_rgba(139,58,82,0.25)]'
                    : 'text-muted'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function ConversationCard({ conversation }) {
  const unread = conversation.unread > 0

  return (
    <Link
      href={`/messages/${conversation.proId}`}
      className="block rounded-[28px] bg-white border border-[#eadfd8] shadow-[0_16px_45px_rgba(74,38,45,0.08)] active:scale-[0.99] transition-all"
    >
      <div className="p-4 flex items-center gap-3">
        <div className="relative shrink-0">
          <img
            src={conversation.image}
            alt={conversation.name}
            className="w-14 h-14 rounded-2xl object-cover border border-primary/15"
          />

          {conversation.verified && (
            <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-primary border-2 border-white flex items-center justify-center">
              <span className="text-white text-[10px] font-black">✓</span>
            </span>
          )}

          {unread && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-primary text-white text-[10px] font-black flex items-center justify-center border-2 border-white">
              {conversation.unread}
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className={`text-sm truncate ${unread ? 'font-black text-dark' : 'font-bold text-dark/75'}`}>
                {conversation.name}
              </h2>

              <p className="text-xs text-muted mt-0.5 truncate">
                {conversation.specialty} · {conversation.district}, {conversation.city}
              </p>
            </div>

            <div className="text-right shrink-0">
              <div className="text-[10px] text-muted">{conversation.time}</div>
              <div
                className={`mt-1 px-2 py-0.5 rounded-full text-[9px] font-black ${
                  unread
                    ? 'bg-primary/10 text-primary'
                    : 'bg-[#f8f1ed] text-muted'
                }`}
              >
                {conversation.tag}
              </div>
            </div>
          </div>

          <p
            className={`mt-2 text-sm leading-relaxed truncate ${
              unread ? 'font-bold text-dark' : 'font-medium text-muted'
            }`}
          >
            {conversation.lastMessage}
          </p>
        </div>
      </div>
    </Link>
  )
}

function EmptyState() {
  return (
    <div className="rounded-[32px] bg-white border border-[#eadfd8] p-6 text-center shadow-[0_18px_55px_rgba(74,38,45,0.08)]">
      <div className="w-16 h-16 mx-auto rounded-3xl bg-primary/10 text-primary flex items-center justify-center mb-4">
        <Icon name="message" className="w-7 h-7" />
      </div>

      <h3 className="font-display text-xl font-black text-dark">
        Aucune conversation
      </h3>

      <p className="text-sm text-muted mt-2 leading-relaxed">
        Tes échanges avec les prestataires apparaîtront ici.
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

function NewRequestCard() {
  return (
    <Link
      href="/"
      className="block rounded-[28px] bg-[#25191b] text-white overflow-hidden shadow-[0_18px_55px_rgba(74,38,45,0.14)]"
    >
      <div className="relative p-4">
        <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-primary/40 blur-3xl" />

        <div className="relative flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
            <Icon name="plus" className="w-5 h-5 text-white" />
          </div>

          <div className="flex-1">
            <div className="text-sm font-black">Nouvelle demande</div>
            <div className="text-xs text-white/60 mt-0.5">
              Choisis un look et démarre une conversation avec une pro.
            </div>
          </div>

          <Icon name="chevron" className="w-4 h-4 text-white/60" />
        </div>
      </div>
    </Link>
  )
}

export default function MessagesPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [search, setSearch] = useState('')

  const unreadCount = CONVERSATIONS.reduce((total, conversation) => {
    return total + conversation.unread
  }, 0)

  const filteredConversations = useMemo(() => {
    return filterConversations(CONVERSATIONS, activeTab, search)
  }, [activeTab, search])

  return (
    <div className="min-h-screen bg-[#fbf7f3] pb-28">
      <TopBar unreadCount={unreadCount} />
      <PageIntro unreadCount={unreadCount} />

      <SearchAndTabs
        search={search}
        setSearch={setSearch}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="px-4 pt-5 space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-dark text-2xl font-black tracking-tight">
              Conversations
            </h2>
            <p className="text-xs text-muted mt-1">
              {filteredConversations.length} échange(s)
            </p>
          </div>

          <Link
            href="/"
            className="h-10 px-4 rounded-full bg-white border border-border text-primary text-xs font-black flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
          >
            <Icon name="plus" className="w-3.5 h-3.5" />
            Nouveau
          </Link>
        </div>

        {filteredConversations.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-3">
            {filteredConversations.map((conversation) => (
              <ConversationCard key={conversation.id} conversation={conversation} />
            ))}
          </div>
        )}

        <NewRequestCard />
      </main>

      <BottomNav />
    </div>
  )
}