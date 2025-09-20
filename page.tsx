'use client'

import { useState, useEffect } from 'react'
import { Search, MapPin, Star, Navigation, Route } from 'lucide-react'
import SearchBar from '@/components/SearchBar'
import CategoryRecommendations from '@/components/CategoryRecommendations'
import DistanceFilter from '@/components/DistanceFilter'
import MapView from '@/components/MapView'
import PlaceList from '@/components/PlaceList'
import RoutePlanner from '@/components/RoutePlanner'
import NotificationSettings from '@/components/NotificationSettings'
import PhoneFrame from '@/components/PhoneFrame'

export default function HomePage() {
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedDistance, setSelectedDistance] = useState<string | null>(null)
  const [showMap, setShowMap] = useState(false)
  const [routeMode, setRouteMode] = useState(false)
  const [selectedPlaces, setSelectedPlaces] = useState<any[]>([])

  useEffect(() => {
    // Kullanıcının konumunu al
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (error) => {
          console.error('Konum alınamadı:', error)
          // Varsayılan konum (İstanbul)
          setUserLocation({
            lat: 41.0082,
            lng: 28.9784
          })
        }
      )
    } else {
      // Varsayılan konum (İstanbul)
      setUserLocation({
        lat: 41.0082,
        lng: 28.9784
      })
    }
  }, [])

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category)
    setShowMap(false)
  }

  const handleDistanceSelect = (distance: string) => {
    setSelectedDistance(distance)
    setShowMap(true)
  }

  const handlePlaceSelect = (place: any) => {
    if (routeMode) {
      setSelectedPlaces(prev => [...prev, place])
    }
  }

  const toggleRouteMode = () => {
    setRouteMode(!routeMode)
    if (!routeMode) {
      setSelectedPlaces([])
    }
  }

  return (
    <PhoneFrame>
      <div className="h-full bg-gray-50 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MapPin className="h-6 w-6 text-primary-600" />
              <h1 className="text-lg font-bold text-gray-900">Turist</h1>
            </div>
            <button
              onClick={toggleRouteMode}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg transition-colors text-sm ${
                routeMode 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              <Route className="h-4 w-4" />
              <span className="hidden sm:inline">{routeMode ? 'Rota Açık' : 'Rota'}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
          {/* Arama Çubuğu */}
          <div>
            <SearchBar onSearch={(query) => console.log('Arama:', query)} />
          </div>

          {/* Konum Yükleniyor */}
          {!userLocation && (
            <div className="text-center py-8">
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
                  <MapPin className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Konumunuz Alınıyor</h3>
                  <p className="text-sm text-gray-600">Yakınlardaki mekanları gösterebilmek için konumunuza ihtiyacımız var</p>
                </div>
              </div>
            </div>
          )}

          {/* Kategori Önerileri - Konum alındıktan sonra görünür */}
          {userLocation && !selectedCategory && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Yakınlardaki Gidebileceğin Yerler
                </h2>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Konum aktif</span>
                </div>
              </div>
              <CategoryRecommendations 
                onCategorySelect={handleCategorySelect}
                userLocation={userLocation}
              />
            </div>
          )}

          {/* Mesafe Filtresi */}
          {selectedCategory && !selectedDistance && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  {selectedCategory} için mesafe seçin
                </h2>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span>Geri</span>
                </button>
              </div>
              <DistanceFilter onDistanceSelect={handleDistanceSelect} />
            </div>
          )}

          {/* Harita ve Liste Görünümü */}
          {selectedDistance && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 capitalize">
                    {selectedCategory === 'museum' ? 'Müzeler' :
                     selectedCategory === 'restaurant' ? 'Restoranlar' :
                     selectedCategory === 'stadium' ? 'Stadyumlar' :
                     selectedCategory === 'music' ? 'Müzik Mekanları' :
                     selectedCategory === 'shopping' ? 'Alışveriş' :
                     selectedCategory === 'gift' ? 'Hediyelik' : selectedCategory}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {selectedDistance === '0-1' ? '0-1 km mesafede' :
                     selectedDistance === '1-3' ? '1-3 km mesafede' :
                     selectedDistance === '3-5' ? '3-5 km mesafede' :
                     selectedDistance === '5-10' ? '5-10 km mesafede' :
                     selectedDistance === '10+' ? '10+ km mesafede' : ''}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedDistance(null)}
                  className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800 transition-colors px-3 py-2 rounded-lg hover:bg-gray-100"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span>Geri</span>
                </button>
              </div>

              {/* Harita */}
              <div className="h-64 rounded-lg overflow-hidden">
                <MapView
                  userLocation={userLocation}
                  category={selectedCategory}
                  distance={selectedDistance}
                  onPlaceSelect={handlePlaceSelect}
                  routeMode={routeMode}
                  selectedPlaces={selectedPlaces}
                />
              </div>

              {/* Mekan Listesi */}
              <div>
                <PlaceList
                  userLocation={userLocation}
                  category={selectedCategory}
                  distance={selectedDistance}
                  onPlaceSelect={handlePlaceSelect}
                  routeMode={routeMode}
                  selectedPlaces={selectedPlaces}
                />
              </div>
            </div>
          )}

          {/* Rota Planlayıcı */}
          {routeMode && selectedPlaces.length > 0 && (
            <div>
              <RoutePlanner 
                places={selectedPlaces}
                userLocation={userLocation}
                onPlacesUpdate={setSelectedPlaces}
              />
            </div>
          )}

          {/* Bildirim Ayarları */}
          <div>
            <NotificationSettings />
          </div>
        </main>
      </div>
    </PhoneFrame>
  )
}
