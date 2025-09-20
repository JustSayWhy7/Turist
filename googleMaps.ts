import { Loader } from '@googlemaps/js-api-loader'

let mapsLoaded = false
let loader: Loader | null = null

export const loadGoogleMaps = async () => {
  if (mapsLoaded) return

  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    throw new Error('Google Maps API key is not configured')
  }

  loader = new Loader({
    apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
    version: 'weekly',
    libraries: ['places', 'geometry']
  })

  await loader.load()
  mapsLoaded = true
}

export const searchNearbyPlaces = async (
  location: { lat: number; lng: number },
  category: string,
  radius: number
) => {
  await loadGoogleMaps()

  const service = new google.maps.places.PlacesService(
    document.createElement('div')
  )

  const request = {
    location: new google.maps.LatLng(location.lat, location.lng),
    radius: radius * 1000, // Convert km to meters
    type: category,
  }

  return new Promise((resolve, reject) => {
    service.nearbySearch(request, (results, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK && results) {
        resolve(results)
      } else {
        reject(new Error(`Places search failed: ${status}`))
      }
    })
  })
}

export const getPlaceDetails = async (placeId: string) => {
  await loadGoogleMaps()

  const service = new google.maps.places.PlacesService(
    document.createElement('div')
  )

  const request = {
    placeId: placeId,
    fields: [
      'name',
      'rating',
      'user_ratings_total',
      'formatted_address',
      'formatted_phone_number',
      'website',
      'photos',
      'reviews',
      'opening_hours',
      'price_level'
    ]
  }

  return new Promise((resolve, reject) => {
    service.getDetails(request, (place, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK && place) {
        resolve(place)
      } else {
        reject(new Error(`Place details failed: ${status}`))
      }
    })
  })
}

export const calculateDistance = (
  point1: { lat: number; lng: number },
  point2: { lat: number; lng: number }
): number => {
  const R = 6371 // Earth's radius in kilometers
  const dLat = (point2.lat - point1.lat) * Math.PI / 180
  const dLng = (point2.lng - point1.lng) * Math.PI / 180
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(point1.lat * Math.PI / 180) * Math.cos(point2.lat * Math.PI / 180) * 
    Math.sin(dLng/2) * Math.sin(dLng/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}
