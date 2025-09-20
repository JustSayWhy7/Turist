'use client'

import { useState } from 'react'
import { Search, MapPin } from 'lucide-react'

interface SearchBarProps {
  onSearch: (query: string) => void
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Ana Arama Çubuğu */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Müze, restoran, stadyum ara..."
            className="input-field pl-10 pr-4 py-3 text-base"
          />
        </div>

        {/* Arama Butonu */}
        <button
          type="submit"
          className="btn-primary w-full py-3"
        >
          <Search className="h-4 w-4 inline mr-2" />
          Ara
        </button>
      </form>

    </div>
  )
}
