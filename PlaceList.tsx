'use client'

import { useState, useEffect } from 'react'
import { Star, MapPin, Phone, Globe, Clock, Plus, Check } from 'lucide-react'
import { searchNearbyPlaces, calculateDistance, getPlaceDetails } from '@/lib/googleMaps'

interface PlaceListProps {
  userLocation: {lat: number, lng: number} | null
  category: string | null
  distance: string | null
  onPlaceSelect: (place: any) => void
  routeMode: boolean
  selectedPlaces: any[]
}

export default function PlaceList({ 
  userLocation, 
  category, 
  distance, 
  onPlaceSelect, 
  routeMode, 
  selectedPlaces 
}: PlaceListProps) {
  const [places, setPlaces] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedPlace, setSelectedPlace] = useState<any>(null)
  const [placeDetails, setPlaceDetails] = useState<any>(null)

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
    if (!userLocation || !category || !distance) return

    const loadPlaces = async () => {
      try {
        setLoading(true)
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
      } catch (error) {
        console.error('Mekanlar yüklenirken hata:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPlaces()
  }, [userLocation, category, distance])

  const handlePlaceClick = async (place: any) => {
    setSelectedPlace(place)
    try {
      const details = await getPlaceDetails(place.place_id)
      setPlaceDetails(details)
    } catch (error) {
      console.error('Mekan detayları yüklenirken hata:', error)
    }
  }

  const handleAddToRoute = (place: any) => {
    onPlaceSelect(place)
  }

  const isPlaceSelected = (place: any) => {
    return selectedPlaces.some(selected => selected.place_id === place.place_id)
  }

  const getDistanceFromUser = (place: any) => {
    if (!userLocation || !place.geometry?.location) return null
    const placeLocation = {
      lat: place.geometry.location.lat(),
      lng: place.geometry.location.lng()
    }
    return calculateDistance(userLocation, placeLocation).toFixed(1)
  }

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Mekanlar yükleniyor...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          Yakındaki Mekanlar ({places.length})
        </h3>
        <span className="text-sm text-gray-600">
          Puanlama sistemine göre sıralandı
        </span>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {places.map((place, index) => (
          <div
            key={place.place_id}
            className={`card cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selectedPlace?.place_id === place.place_id ? 'ring-2 ring-primary-500' : ''
            }`}
            onClick={() => handlePlaceClick(place)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="bg-primary-100 text-primary-800 text-xs font-bold px-2 py-1 rounded">
                    #{index + 1}
                  </span>
                  <h4 className="font-semibold text-gray-900">{place.name}</h4>
                </div>

                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                  {place.rating && (
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span>{place.rating}</span>
                      <span>({place.user_ratings_total || 0})</span>
                    </div>
                  )}
                  {getDistanceFromUser(place) && (
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{getDistanceFromUser(place)} km</span>
                    </div>
                  )}
                </div>

                <p className="text-sm text-gray-600 mb-2">
                  {place.vicinity}
                </p>

                {place.price_level && (
                  <div className="text-sm text-gray-600">
                    Fiyat: {'$'.repeat(place.price_level)}
                  </div>
                )}
              </div>

              {routeMode && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleAddToRoute(place)
                  }}
                  className={`ml-4 p-2 rounded-lg transition-colors ${
                    isPlaceSelected(place)
                      ? 'bg-green-100 text-green-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {isPlaceSelected(place) ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <Plus className="h-5 w-5" />
                  )}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Mekan Detayları Modal */}
      {selectedPlace && placeDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{placeDetails.name}</h2>
                <button
                  onClick={() => {
                    setSelectedPlace(null)
                    setPlaceDetails(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                {placeDetails.rating && (
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="font-semibold">{placeDetails.rating}</span>
                    <span className="text-gray-600">
                      ({placeDetails.user_ratings_total} değerlendirme)
                    </span>
                  </div>
                )}

                {placeDetails.formatted_address && (
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                    <span className="text-gray-700">{placeDetails.formatted_address}</span>
                  </div>
                )}

                {placeDetails.formatted_phone_number && (
                  <div className="flex items-center space-x-2">
                    <Phone className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-700">{placeDetails.formatted_phone_number}</span>
                  </div>
                )}

                {placeDetails.website && (
                  <div className="flex items-center space-x-2">
                    <Globe className="h-5 w-5 text-gray-400" />
                    <a 
                      href={placeDetails.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-800"
                    >
                      Web Sitesi
                    </a>
                  </div>
                )}

                {placeDetails.opening_hours && (
                  <div className="flex items-start space-x-2">
                    <Clock className="h-5 w-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Çalışma Saatleri:</p>
                      {placeDetails.opening_hours.weekday_text?.map((time: string, index: number) => (
                        <p key={index} className="text-sm text-gray-600">{time}</p>
                      ))}
                    </div>
                  </div>
                )}

                {placeDetails.reviews && placeDetails.reviews.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Son Yorumlar:</h3>
                    <div className="space-y-2">
                      {placeDetails.reviews.slice(0, 3).map((review: any, index: number) => (
                        <div key={index} className="bg-gray-50 p-3 rounded-lg">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium text-sm">{review.author_name}</span>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-3 w-3 ${
                                    i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-gray-700">{review.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex space-x-3">
                {routeMode && (
                  <button
                    onClick={() => {
                      handleAddToRoute(selectedPlace)
                      setSelectedPlace(null)
                      setPlaceDetails(null)
                    }}
                    className={`btn-primary flex-1 ${
                      isPlaceSelected(selectedPlace) ? 'bg-green-600 hover:bg-green-700' : ''
                    }`}
                  >
                    {isPlaceSelected(selectedPlace) ? (
                      <>
                        <Check className="h-4 w-4 mr-2" />
                        Rotaya Eklendi
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Rotaya Ekle
                      </>
                    )}
                  </button>
                )}
                <button
                  onClick={() => {
                    setSelectedPlace(null)
                    setPlaceDetails(null)
                  }}
                  className="btn-secondary flex-1"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
