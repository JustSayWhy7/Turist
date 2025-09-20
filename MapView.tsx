'use client'

import { useEffect, useRef, useState } from 'react'
import { loadGoogleMaps, searchNearbyPlaces, calculateDistance } from '@/lib/googleMaps'

interface MapViewProps {
  userLocation: {lat: number, lng: number} | null
  category: string | null
  distance: string | null
  onPlaceSelect: (place: any) => void
  routeMode: boolean
  selectedPlaces: any[]
}

export default function MapView({ 
  userLocation, 
  category, 
  distance, 
  onPlaceSelect, 
  routeMode, 
  selectedPlaces 
}: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<google.maps.Map | null>(null)
  const markersRef = useRef<google.maps.Marker[]>([])
  const [places, setPlaces] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  // Mesafe string'ini km'ye çevir
  const getDistanceInKm = (distanceStr: string): number => {
    switch (distanceStr) {
      case '0-1': return 1
      case '1-3': return 3
      case '3-5': return 5
      case '5-10': return 10
      case '10+': return 20
      default: return 5
    }
  }

  // Kategori string'ini Google Places type'ına çevir
  const getGooglePlaceType = (category: string): string => {
    switch (category) {
      case 'museum': return 'museum'
      case 'restaurant': return 'restaurant'
      case 'stadium': return 'stadium'
      case 'music': return 'night_club'
      case 'shopping': return 'shopping_mall'
      case 'gift': return 'store'
      default: return 'point_of_interest'
    }
  }

  useEffect(() => {
    if (!userLocation || !category || !distance || !mapRef.current) return

    const initializeMap = async () => {
      try {
        setLoading(true)
        await loadGoogleMaps()

        // Haritayı oluştur
        const map = new google.maps.Map(mapRef.current!, {
          center: { lat: userLocation.lat, lng: userLocation.lng },
          zoom: 13,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
        })

        mapInstanceRef.current = map

        // Kullanıcı konumunu işaretle
        new google.maps.Marker({
          position: userLocation,
          map: map,
          title: 'Mevcut Konumunuz',
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="8" fill="#3B82F6" stroke="white" stroke-width="2"/>
                <circle cx="12" cy="12" r="3" fill="white"/>
              </svg>
            `),
            scaledSize: new google.maps.Size(24, 24),
          }
        })

        // Yakındaki mekanları ara
        const radius = getDistanceInKm(distance)
        const placeType = getGooglePlaceType(category)
        
        const results = await searchNearbyPlaces(userLocation, placeType, radius) as any[]
        
        // Mesafeye göre filtrele
        const filteredResults = results.filter(place => {
          if (!place.geometry?.location) return false
          const placeLocation = {
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng()
          }
          const dist = calculateDistance(userLocation, placeLocation)
          return dist <= radius
        })

        // Puanlama sistemine göre sırala
        const sortedResults = filteredResults.sort((a, b) => {
          const ratingA = a.rating || 0
          const ratingB = b.rating || 0
          return ratingB - ratingA
        })

        setPlaces(sortedResults)

        // Önceki marker'ları temizle
        markersRef.current.forEach(marker => marker.setMap(null))
        markersRef.current = []

        // Yeni marker'ları ekle
        sortedResults.forEach((place, index) => {
          if (!place.geometry?.location) return

          const marker = new google.maps.Marker({
            position: place.geometry.location,
            map: map,
            title: place.name,
            icon: {
              url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="12" fill="${routeMode ? '#10B981' : '#EF4444'}" stroke="white" stroke-width="2"/>
                  <text x="16" y="20" text-anchor="middle" fill="white" font-size="12" font-weight="bold">${index + 1}</text>
                </svg>
              `),
              scaledSize: new google.maps.Size(32, 32),
            }
          })

          // Marker'a tıklama olayı
          marker.addListener('click', () => {
            onPlaceSelect(place)
          })

          // Info window
          const infoWindow = new google.maps.InfoWindow({
            content: `
              <div class="p-2">
                <h3 class="font-semibold text-sm">${place.name}</h3>
                <p class="text-xs text-gray-600">${place.vicinity || ''}</p>
                ${place.rating ? `<p class="text-xs">⭐ ${place.rating} (${place.user_ratings_total || 0} değerlendirme)</p>` : ''}
              </div>
            `
          })

          marker.addListener('click', () => {
            infoWindow.open(map, marker)
          })

          markersRef.current.push(marker)
        })

        // Haritayı tüm marker'ları gösterecek şekilde ayarla
        if (sortedResults.length > 0) {
          const bounds = new google.maps.LatLngBounds()
          bounds.extend(userLocation)
          sortedResults.forEach(place => {
            if (place.geometry?.location) {
              bounds.extend(place.geometry.location)
            }
          })
          map.fitBounds(bounds)
        }

      } catch (error) {
        console.error('Harita yüklenirken hata:', error)
      } finally {
        setLoading(false)
      }
    }

    initializeMap()
  }, [userLocation, category, distance, routeMode])

  if (!userLocation) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-100 rounded-lg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Konumunuz alınıyor...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full">
      {loading && (
        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10 rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Mekanlar yükleniyor...</p>
          </div>
        </div>
      )}
      
      <div 
        ref={mapRef} 
        className="w-full h-full rounded-lg border border-gray-200"
        style={{ minHeight: '400px' }}
      />
      
      {places.length > 0 && (
        <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-3">
          <p className="text-sm font-medium text-gray-900">
            {places.length} mekan bulundu
          </p>
          <p className="text-xs text-gray-600">
            Puanlama sistemine göre sıralandı
          </p>
        </div>
      )}
    </div>
  )
}
