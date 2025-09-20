'use client'

import { useState, useEffect } from 'react'
import { MapPin, Navigation, ArrowUp, ArrowDown, Trash2, Route, Play } from 'lucide-react'
import { calculateDistance } from '@/lib/googleMaps'

interface RoutePlannerProps {
  places: any[]
  userLocation: {lat: number, lng: number} | null
  onPlacesUpdate: (places: any[]) => void
}

export default function RoutePlanner({ places, userLocation, onPlacesUpdate }: RoutePlannerProps) {
  const [optimizedRoute, setOptimizedRoute] = useState<any[]>([])
  const [totalDistance, setTotalDistance] = useState(0)
  const [estimatedTime, setEstimatedTime] = useState(0)
  const [isNavigating, setIsNavigating] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    if (places.length > 0) {
      // Basit rota optimizasyonu - en yakın noktaları sırala
      const optimized = optimizeRoute(places, userLocation)
      setOptimizedRoute(optimized)
      
      // Toplam mesafe hesapla
      let total = 0
      if (userLocation && optimized.length > 0) {
        total += calculateDistance(userLocation, {
          lat: optimized[0].geometry.location.lat(),
          lng: optimized[0].geometry.location.lng()
        })
        
        for (let i = 0; i < optimized.length - 1; i++) {
          const current = optimized[i].geometry.location
          const next = optimized[i + 1].geometry.location
          total += calculateDistance(
            { lat: current.lat(), lng: current.lng() },
            { lat: next.lat(), lng: next.lng() }
          )
        }
      }
      setTotalDistance(total)
      setEstimatedTime(Math.round(total * 1.5)) // Dakika cinsinden tahmini süre
    }
  }, [places, userLocation])

  const optimizeRoute = (places: any[], startLocation: {lat: number, lng: number} | null) => {
    if (!startLocation || places.length === 0) return places

    const optimized = [...places]
    const visited = new Set<number>()
    const result: any[] = []
    let currentLocation = startLocation

    while (result.length < places.length) {
      let nearestIndex = -1
      let nearestDistance = Infinity

      for (let i = 0; i < optimized.length; i++) {
        if (visited.has(i)) continue
        
        const placeLocation = {
          lat: optimized[i].geometry.location.lat(),
          lng: optimized[i].geometry.location.lng()
        }
        const distance = calculateDistance(currentLocation, placeLocation)
        
        if (distance < nearestDistance) {
          nearestDistance = distance
          nearestIndex = i
        }
      }

      if (nearestIndex !== -1) {
        result.push(optimized[nearestIndex])
        visited.add(nearestIndex)
        currentLocation = {
          lat: optimized[nearestIndex].geometry.location.lat(),
          lng: optimized[nearestIndex].geometry.location.lng()
        }
      }
    }

    return result
  }

  const movePlace = (index: number, direction: 'up' | 'down') => {
    const newPlaces = [...optimizedRoute]
    const newIndex = direction === 'up' ? index - 1 : index + 1
    
    if (newIndex >= 0 && newIndex < newPlaces.length) {
      [newPlaces[index], newPlaces[newIndex]] = [newPlaces[newIndex], newPlaces[index]]
      setOptimizedRoute(newPlaces)
      onPlacesUpdate(newPlaces)
    }
  }

  const removePlace = (index: number) => {
    const newPlaces = optimizedRoute.filter((_, i) => i !== index)
    setOptimizedRoute(newPlaces)
    onPlacesUpdate(newPlaces)
  }

  const startNavigation = () => {
    setIsNavigating(true)
    setCurrentStep(0)
  }

  const nextStep = () => {
    if (currentStep < optimizedRoute.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setIsNavigating(false)
      setCurrentStep(0)
    }
  }

  const getDistanceToNext = (index: number) => {
    if (index === 0 && userLocation) {
      return calculateDistance(userLocation, {
        lat: optimizedRoute[index].geometry.location.lat(),
        lng: optimizedRoute[index].geometry.location.lng()
      }).toFixed(1)
    } else if (index > 0) {
      const current = optimizedRoute[index - 1].geometry.location
      const next = optimizedRoute[index].geometry.location
      return calculateDistance(
        { lat: current.lat(), lng: current.lng() },
        { lat: next.lat(), lng: next.lng() }
      ).toFixed(1)
    }
    return '0'
  }

  if (places.length === 0) {
    return null
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Route className="h-6 w-6 text-primary-600" />
          <h2 className="text-xl font-bold text-gray-900">Rota Planı</h2>
        </div>
        <div className="text-sm text-gray-600">
          {optimizedRoute.length} durak • {totalDistance.toFixed(1)} km • ~{estimatedTime} dk
        </div>
      </div>

      {!isNavigating ? (
        <div className="space-y-4">
          {/* Rota İstatistikleri */}
          <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">{optimizedRoute.length}</div>
              <div className="text-sm text-gray-600">Durak</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{totalDistance.toFixed(1)} km</div>
              <div className="text-sm text-gray-600">Toplam Mesafe</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">~{estimatedTime} dk</div>
              <div className="text-sm text-gray-600">Tahmini Süre</div>
            </div>
          </div>

          {/* Rota Listesi */}
          <div className="space-y-2">
            {optimizedRoute.map((place, index) => (
              <div
                key={place.place_id}
                className="flex items-center space-x-3 p-3 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  {index < optimizedRoute.length - 1 && (
                    <div className="w-0.5 h-6 bg-gray-300"></div>
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{place.name}</h3>
                  <p className="text-sm text-gray-600">{place.vicinity}</p>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-xs text-gray-500">
                      {index === 0 ? 'Başlangıç' : `${getDistanceToNext(index)} km`}
                    </span>
                    {place.rating && (
                      <div className="flex items-center space-x-1">
                        <span className="text-xs">⭐ {place.rating}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => movePlace(index, 'up')}
                    disabled={index === 0}
                    className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => movePlace(index, 'down')}
                    disabled={index === optimizedRoute.length - 1}
                    className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => removePlace(index)}
                    className="p-1 text-red-400 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Navigasyon Başlat Butonu */}
          <button
            onClick={startNavigation}
            className="w-full btn-primary py-3 text-lg"
          >
            <Navigation className="h-5 w-5 inline mr-2" />
            Navigasyona Başla
          </button>
        </div>
      ) : (
        /* Navigasyon Modu */
        <div className="text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Navigation className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Durak {currentStep + 1} / {optimizedRoute.length}
            </h3>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {optimizedRoute[currentStep].name}
            </h2>
            <p className="text-gray-600 mb-4">
              {optimizedRoute[currentStep].vicinity}
            </p>
            
            {currentStep < optimizedRoute.length - 1 && (
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <p className="text-sm text-gray-600 mb-1">Sonraki Durak:</p>
                <p className="font-semibold">{optimizedRoute[currentStep + 1].name}</p>
                <p className="text-sm text-gray-600">
                  {getDistanceToNext(currentStep + 1)} km uzaklıkta
                </p>
              </div>
            )}
          </div>

          <div className="flex space-x-3">
            <button
              onClick={() => setIsNavigating(false)}
              className="btn-secondary flex-1"
            >
              Navigasyonu Durdur
            </button>
            {currentStep < optimizedRoute.length - 1 ? (
              <button
                onClick={nextStep}
                className="btn-primary flex-1"
              >
                <Play className="h-4 w-4 inline mr-2" />
                Sonraki Durak
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsNavigating(false)
                  setCurrentStep(0)
                }}
                className="btn-primary flex-1"
              >
                Rota Tamamlandı
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
