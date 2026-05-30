import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    '⚠️  Supabase non configuré. Crée un fichier .env.local avec NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ── Helpers ──────────────────────────────────────────────

/** Récupère tous les rendus actifs avec infos pro */
export async function getLooks({ category, city, limit = 20 } = {}) {
  let query = supabase
    .from('looks')
    .select(`
      *,
      professionals (
        id, name, district, city,
        profile_image_url,
        rating, reviews_count,
        identity_verified,
        whatsapp
      )
    `)
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (category) query = query.eq('category', category)
  if (city)     query = query.eq('city', city)

  const { data, error } = await query
  if (error) { console.error('getLooks error:', error); return [] }
  return data
}

/** Récupère le profil d'une pro avec ses looks */
export async function getProProfile(proId) {
  const { data: pro, error: proError } = await supabase
    .from('professionals')
    .select('*')
    .eq('id', proId)
    .eq('is_active', true)
    .single()

  if (proError) return null

  const { data: looks } = await supabase
    .from('looks')
    .select('*')
    .eq('professional_id', proId)
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('professional_id', proId)
    .order('created_at', { ascending: false })
    .limit(10)

  return { ...pro, looks: looks || [], reviews: reviews || [] }
}

/** Crée une demande de réservation */
export async function createBookingRequest(data) {
  const { data: booking, error } = await supabase
    .from('booking_requests')
    .insert([data])
    .select()
    .single()

  if (error) { console.error('createBookingRequest error:', error); return { error } }
  return { booking }
}

/** Soumet une candidature pro */
export async function submitProApplication(data) {
  const { data: app, error } = await supabase
    .from('pro_applications')
    .insert([data])
    .select()
    .single()

  if (error) { console.error('submitProApplication error:', error); return { error } }
  return { application: app }
}
