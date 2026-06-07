'use client'

import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import type { POIFeature } from '@/lib/types'

interface Props {
  features: POIFeature[]
  selectedId: string | null
}

export default function Map({ features, selectedId }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const markersRef = useRef<mapboxgl.Marker[]>([])

  useEffect(() => {
    if (!containerRef.current) return

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [139.6917, 35.6895],
      zoom: 11,
    })

    map.addControl(new mapboxgl.NavigationControl(), 'top-right')
    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    markersRef.current.forEach(m => m.remove())
    markersRef.current = []

    features.forEach(feature => {
      const [lng, lat] = feature.geometry.coordinates
      const name = feature.properties.name ?? feature.properties.name_preferred ?? 'Place'
      const address = feature.properties.place_formatted ?? feature.properties.full_address ?? ''

      const popup = new mapboxgl.Popup({ offset: 25, maxWidth: '220px' }).setHTML(
        `<div style="font-family:sans-serif;padding:2px 0">
          <div style="font-weight:600;font-size:13px;color:#18181b">${name}</div>
          ${address ? `<div style="font-size:11px;color:#71717a;margin-top:3px">${address}</div>` : ''}
        </div>`
      )

      const marker = new mapboxgl.Marker({ color: '#f97316' })
        .setLngLat([lng, lat])
        .setPopup(popup)
        .addTo(map)

      markersRef.current.push(marker)
    })

    if (features.length > 1) {
      const bounds = new mapboxgl.LngLatBounds()
      features.forEach(f => bounds.extend(f.geometry.coordinates as [number, number]))
      map.fitBounds(bounds, { padding: 60, maxZoom: 14 })
    } else if (features.length === 1) {
      map.flyTo({ center: features[0].geometry.coordinates as [number, number], zoom: 14 })
    }
  }, [features])

  useEffect(() => {
    if (!selectedId) return
    const idx = features.findIndex(f => f.id === selectedId)
    if (idx === -1) return

    const map = mapRef.current
    if (!map) return

    const [lng, lat] = features[idx].geometry.coordinates
    map.flyTo({ center: [lng, lat], zoom: 15, duration: 700 })
    markersRef.current[idx]?.togglePopup()
  }, [selectedId, features])

  return <div ref={containerRef} className="w-full h-full" />
}
