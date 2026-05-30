-- ============================================================
-- JAMALY — Schéma Supabase MVP
-- À exécuter dans Supabase > SQL Editor
-- ============================================================

-- 1. Professionnelles
CREATE TABLE professionals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  district TEXT,
  specialty TEXT[] DEFAULT '{}',
  bio TEXT,
  profile_image_url TEXT,
  cover_image_url TEXT,
  instagram TEXT,
  whatsapp TEXT NOT NULL,
  rating DECIMAL(2,1) DEFAULT 0,
  reviews_count INTEGER DEFAULT 0,
  followers_count INTEGER DEFAULT 0,
  -- Badges de vérification
  identity_verified BOOLEAN DEFAULT false,
  diploma_verified BOOLEAN DEFAULT false,
  hygiene_verified BOOLEAN DEFAULT false,
  -- Statut
  is_active BOOLEAN DEFAULT false,  -- false = en attente validation admin
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Rendus (looks)
CREATE TABLE looks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  professional_id UUID REFERENCES professionals(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('nails','lashes','makeup','coiffure','sourcils','soin_visage')),
  subcategory TEXT,  -- ex: 'Soft Glam', 'Baby Boomer', 'Mariée'
  city TEXT NOT NULL,
  district TEXT,
  price INTEGER NOT NULL,           -- en MAD
  duration_minutes INTEGER,
  media_url TEXT NOT NULL,
  media_type TEXT DEFAULT 'image' CHECK (media_type IN ('image','video')),
  thumbnail_url TEXT,               -- pour les videos
  description TEXT,
  tags TEXT[] DEFAULT '{}',
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  views_count INTEGER DEFAULT 0,
  saves_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Demandes de réservation
CREATE TABLE booking_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  look_id UUID REFERENCES looks(id),
  professional_id UUID REFERENCES professionals(id) NOT NULL,
  -- Info cliente
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  -- Créneau souhaité
  preferred_date DATE,
  preferred_time TEXT,
  -- Lieu
  location_type TEXT DEFAULT 'salon' CHECK (location_type IN ('salon','domicile')),
  customer_address TEXT,
  -- Message
  message TEXT,
  notes TEXT,
  -- Statut
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','confirmed','rejected','completed','cancelled')),
  -- Paiement
  deposit_amount INTEGER DEFAULT 0,
  deposit_paid BOOLEAN DEFAULT false,
  payment_method TEXT DEFAULT 'cash' CHECK (payment_method IN ('cash','card','deposit')),
  -- Timestamps
  confirmed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Candidatures pro
CREATE TABLE pro_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  specialty TEXT[] DEFAULT '{}',
  city TEXT NOT NULL,
  district TEXT,
  instagram TEXT,
  whatsapp TEXT NOT NULL,
  message TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Avis
CREATE TABLE reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_request_id UUID REFERENCES booking_requests(id),
  professional_id UUID REFERENCES professionals(id) NOT NULL,
  customer_name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  result_photo_url TEXT,  -- photo du rendu réel par la cliente
  is_verified BOOLEAN DEFAULT true,  -- issu d'une vraie résa
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- DONNÉES DE TEST (seed)
-- ============================================================

INSERT INTO professionals (name, city, district, specialty, bio, whatsapp, rating, reviews_count, identity_verified, is_active) VALUES
('Nour Beauty', 'Casablanca', 'Maârif', ARRAY['makeup','coiffure'], 'Maquilleuse professionnelle depuis 5 ans. Spécialiste Soft Glam et Mariée.', '0612345678', 4.9, 127, true, true),
('Lina Nails', 'Rabat', 'Agdal', ARRAY['nails'], 'Nail artist certifiée. Spécialiste Baby Boomer et nail art délicat.', '0623456789', 4.8, 86, true, true),
('Brow & Co', 'Marrakech', 'Guéliz', ARRAY['sourcils','lashes'], 'Experte en brow lifting et extensions de cils.', '0634567890', 4.9, 112, true, true);

INSERT INTO looks (professional_id, title, category, subcategory, city, district, price, duration_minutes, media_url, media_type, description)
SELECT p.id, 'Soft Glam', 'makeup', 'Soft Glam', 'Casablanca', 'Maârif', 600, 90, 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800', 'image', 'Teint lumineux, yeux définis, lèvres nude ou rosées.'
FROM professionals p WHERE p.name = 'Nour Beauty';

INSERT INTO looks (professional_id, title, category, subcategory, city, district, price, duration_minutes, media_url, media_type, description)
SELECT p.id, 'Baby Boomer', 'nails', 'Baby Boomer', 'Rabat', 'Agdal', 280, 75, 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800', 'image', 'Nail art délicat dégradé rose naturel.'
FROM professionals p WHERE p.name = 'Lina Nails';

INSERT INTO looks (professional_id, title, category, subcategory, city, district, price, duration_minutes, media_url, media_type, description)
SELECT p.id, 'Brow Lift + Teinture', 'sourcils', 'Brow Lift', 'Marrakech', 'Guéliz', 350, 60, 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=800', 'image', 'Sourcils relevés naturellement, teinture incluse.'
FROM professionals p WHERE p.name = 'Brow & Co';

-- ============================================================
-- POLITIQUE DE SÉCURITÉ (RLS)
-- ============================================================

ALTER TABLE professionals ENABLE ROW LEVEL SECURITY;
ALTER TABLE looks ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE pro_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Lecture publique pour les pros actives et leurs looks
CREATE POLICY "Pros actives visibles publiquement" ON professionals FOR SELECT USING (is_active = true);
CREATE POLICY "Looks actifs visibles publiquement" ON looks FOR SELECT USING (is_active = true);
CREATE POLICY "Avis visibles publiquement" ON reviews FOR SELECT USING (true);

-- Insertion ouverte pour les réservations et candidatures
CREATE POLICY "Créer une réservation" ON booking_requests FOR INSERT WITH CHECK (true);
CREATE POLICY "Postuler comme pro" ON pro_applications FOR INSERT WITH CHECK (true);
