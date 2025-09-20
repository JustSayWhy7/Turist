'use client'

import { MapPin, Clock } from 'lucide-react'

interface DistanceFilterProps {
  onDistanceSelect: (distance: string) => void
}

const distanceOptions = [
  {
    id: '0-1',
    label: '0-1 km',
    description: 'Yürüme mesafesi (5-15 dk)',
    icon: '🚶',
    color: 'bg-green-100 border-green-300 text-green-800 hover:bg-green-200'
  },
  {
    id: '1-3',
    label: '1-3 km',
    description: 'Kısa mesafe (15-30 dk)',
    icon: '🚶‍♂️',
    color: 'bg-blue-100 border-blue-300 text-blue-800 hover:bg-blue-200'
  },
  {
    id: '3-5',
    label: '3-5 km',
    description: 'Orta mesafe (30-45 dk)',
    icon: '🚗',
    color: 'bg-yellow-100 border-yellow-300 text-yellow-800 hover:bg-yellow-200'
  },
  {
    id: '5-10',
    label: '5-10 km',
    description: 'Uzun mesafe (45-60 dk)',
    icon: '🚙',
    color: 'bg-orange-100 border-orange-300 text-orange-800 hover:bg-orange-200'
  },
  {
    id: '10+',
    label: '10+ km',
    description: 'Çok uzak (60+ dk)',
    icon: '🚘',
    color: 'bg-red-100 border-red-300 text-red-800 hover:bg-red-200'
  }
]

export default function DistanceFilter({ onDistanceSelect }: DistanceFilterProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 text-gray-600 mb-3">
        <MapPin className="h-4 w-4" />
        <span className="text-sm">Mevcut konumunuzdan mesafe seçin</span>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {distanceOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => onDistanceSelect(option.id)}
            className={`p-3 rounded-lg border-2 transition-all duration-200 active:scale-95 ${option.color}`}
          >
            <div className="flex flex-col items-center space-y-2">
              <span className="text-xl">{option.icon}</span>
              <div className="text-center">
                <h3 className="font-semibold text-base">{option.label}</h3>
                <p className="text-xs opacity-80">{option.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="flex items-start space-x-2 text-gray-600">
          <Clock className="h-4 w-4 mt-0.5" />
          <span className="text-xs">
            <strong>İpucu:</strong> Mesafe seçtikten sonra haritada mekanları görebilirsiniz.
          </span>
        </div>
      </div>
    </div>
  )
}
