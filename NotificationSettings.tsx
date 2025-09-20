'use client'

import { useState } from 'react'
import { Bell, BellOff, CheckCircle, AlertCircle } from 'lucide-react'
import { useNotifications } from '@/hooks/useNotifications'

export default function NotificationSettings() {
  const {
    isSupported,
    permission,
    subscription,
    requestPermission,
    subscribeToNotifications,
    sendTestNotification,
    unsubscribeFromNotifications
  } = useNotifications()

  const [isLoading, setIsLoading] = useState(false)

  if (!isSupported) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-center space-x-2">
          <AlertCircle className="h-5 w-5 text-yellow-600" />
          <span className="text-sm text-yellow-800">
            Bu tarayıcı push bildirimlerini desteklemiyor
          </span>
        </div>
      </div>
    )
  }

  const handleEnableNotifications = async () => {
    setIsLoading(true)
    try {
      const hasPermission = await requestPermission()
      if (hasPermission) {
        await subscribeToNotifications()
      }
    } catch (error) {
      console.error('Notification setup failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDisableNotifications = async () => {
    setIsLoading(true)
    try {
      await unsubscribeFromNotifications()
    } catch (error) {
      console.error('Notification disable failed:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusText = () => {
    if (permission === 'granted' && subscription) {
      return 'Bildirimler etkin'
    } else if (permission === 'granted') {
      return 'Bildirim izni verildi'
    } else if (permission === 'denied') {
      return 'Bildirimler engellenmiş'
    } else {
      return 'Bildirim izni bekleniyor'
    }
  }

  const getStatusIcon = () => {
    if (permission === 'granted' && subscription) {
      return <CheckCircle className="h-5 w-5 text-green-600" />
    } else if (permission === 'denied') {
      return <BellOff className="h-5 w-5 text-red-600" />
    } else {
      return <Bell className="h-5 w-5 text-gray-400" />
    }
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {getStatusIcon()}
          <div>
            <h3 className="font-medium text-gray-900">Push Bildirimleri</h3>
            <p className="text-sm text-gray-600">{getStatusText()}</p>
          </div>
        </div>

        <div className="flex space-x-2">
          {permission === 'granted' && subscription ? (
            <>
              <button
                onClick={sendTestNotification}
                className="btn-secondary text-sm"
                disabled={isLoading}
              >
                Test Et
              </button>
              <button
                onClick={handleDisableNotifications}
                className="btn-secondary text-sm"
                disabled={isLoading}
              >
                <BellOff className="h-4 w-4 mr-1" />
                Kapat
              </button>
            </>
          ) : permission === 'granted' ? (
            <button
              onClick={handleEnableNotifications}
              className="btn-primary text-sm"
              disabled={isLoading}
            >
              <Bell className="h-4 w-4 mr-1" />
              Etkinleştir
            </button>
          ) : (
            <button
              onClick={handleEnableNotifications}
              className="btn-primary text-sm"
              disabled={isLoading || permission === 'denied'}
            >
              <Bell className="h-4 w-4 mr-1" />
              {isLoading ? 'Yükleniyor...' : 'İzin Ver'}
            </button>
          )}
        </div>
      </div>

      {permission === 'denied' && (
        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">
            Bildirimler engellenmiş. Tarayıcı ayarlarından bildirim iznini etkinleştirebilirsiniz.
          </p>
        </div>
      )}
    </div>
  )
}
