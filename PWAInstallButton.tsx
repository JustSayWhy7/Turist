'use client'

import { useState } from 'react'
import { Download, X, Smartphone } from 'lucide-react'
import { usePWA } from '@/hooks/usePWA'

export default function PWAInstallButton() {
  const { isInstallable, isInstalled, installApp } = usePWA()
  const [showBanner, setShowBanner] = useState(true)

  if (isInstalled || !isInstallable || !showBanner) {
    return null
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50">
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
              <Smartphone className="h-4 w-4 text-primary-600" />
            </div>
            
            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                Uygulamayı Yükle
              </h3>
              <p className="text-xs text-gray-600">
                Daha hızlı erişim için yükle
              </p>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={installApp}
              className="bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors duration-200 flex items-center space-x-1"
            >
              <Download className="h-4 w-4" />
              <span>Yükle</span>
            </button>
            
            <button
              onClick={() => setShowBanner(false)}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
