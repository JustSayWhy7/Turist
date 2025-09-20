'use client'

import { Building2, Utensils, Music, ShoppingBag, Gift, MapPin } from 'lucide-react'

interface CategoryRecommendationsProps {
  onCategorySelect: (category: string) => void
  userLocation: {lat: number, lng: number} | null
}

const categories = [
  {
    id: 'museum',
    name: 'Müzeler',
    icon: Building2,
    description: 'Tarihi ve kültürel mekanlar',
    color: 'bg-blue-500'
  },
  {
    id: 'restaurant',
    name: 'Restoranlar',
    icon: Utensils,
    description: 'Lezzetli yemekler',
    color: 'bg-green-500'
  },
  {
    id: 'stadium',
    name: 'Stadyumlar',
    icon: MapPin,
    description: 'Spor etkinlikleri',
    color: 'bg-red-500'
  },
  {
    id: 'music',
    name: 'Müzik Mekanları',
    icon: Music,
    description: 'Canlı müzik ve eğlence',
    color: 'bg-purple-500'
  },
  {
    id: 'shopping',
    name: 'Alışveriş',
    icon: ShoppingBag,
    description: 'Alışveriş merkezleri',
    color: 'bg-yellow-500'
  },
  {
    id: 'gift',
    name: 'Hediyelik',
    icon: Gift,
    description: 'Souvenir ve hediyelik eşya',
    color: 'bg-pink-500'
  }
]

export default function CategoryRecommendations({ onCategorySelect, userLocation }: CategoryRecommendationsProps) {
  if (!userLocation) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Konumunuz alınıyor...</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {categories.map((category) => {
        const IconComponent = category.icon
        return (
          <button
            key={category.id}
            onClick={() => onCategorySelect(category.id)}
            className="card hover:shadow-lg transition-all duration-200 active:scale-95 text-center group p-4"
          >
            <div className="flex flex-col items-center space-y-3">
              <div className={`${category.color} p-3 rounded-xl group-active:scale-110 transition-transform`}>
                <IconComponent className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 group-active:text-primary-600 transition-colors text-sm">
                  {category.name}
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  {category.description}
                </p>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}
