'use client'
import { useEffect, useRef } from 'react'

export default function MapView() {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    import('leaflet').then(L => {
      import('leaflet/dist/leaflet.css')

      if (mapRef.current._leaflet_id) return

      const PROS = [
        { id: 'p1', name: 'Nour Beauty', lat: 33.5892, lng: -7.6036, rating: 4.9, specialty: 'Maquillage', district: 'Maârif', reviews: 127, image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100' },
        { id: 'p2', name: 'Lina Nails', lat: 33.5731, lng: -7.5898, rating: 4.8, specialty: 'Onglerie', district: 'Racine', reviews: 86, image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=100' },
        { id: 'p3', name: 'Glow Studio', lat: 33.5950, lng: -7.6200, rating: 4.7, specialty: 'Makeup', district: 'Ain Diab', reviews: 64, image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=100' },
        { id: 'p4', name: 'Brow & Co', lat: 33.5650, lng: -7.6100, rating: 4.9, specialty: 'Sourcils', district: 'Gauthier', reviews: 112, image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=100' },
        { id: 'p5', name: 'Soft Glam', lat: 33.5800, lng: -7.5750, rating: 4.8, specialty: 'Maquillage', district: 'Mers Sultan', reviews: 93, image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=100' },
      ]

      const map = L.map(mapRef.current, {
        center: [33.5731, -7.5898],
        zoom: 13,
        zoomControl: false,
      })

      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '©OpenStreetMap ©CartoDB',
        maxZoom: 19,
      }).addTo(map)

      PROS.forEach(pro => {
        const icon = L.divIcon({
          html: `
            <div style="position:relative;">
              <div style="width:48px;height:48px;border-radius:50%;border:3px solid #8B3A52;overflow:hidden;box-shadow:0 3px 12px rgba(0,0,0,.25);cursor:pointer;">
                <img src="${pro.image}" style="width:100%;height:100%;object-fit:cover;" />
              </div>
              <div style="position:absolute;bottom:-8px;left:50%;transform:translateX(-50%);background:#8B3A52;color:white;font-size:9px;font-weight:700;padding:2px 6px;border-radius:10px;white-space:nowrap;">★ ${pro.rating}</div>
            </div>
          `,
          className: '',
          iconSize: [48, 60],
          iconAnchor: [24, 60],
        })

        const marker = L.marker([pro.lat, pro.lng], { icon }).addTo(map)
        marker.on('click', () => {
          if (window.__setJamalyPro) {
            window.__setJamalyPro(pro)
          }
        })
      })

      mapInstanceRef.current = map
    })

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  return <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
}