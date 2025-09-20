// Mock data for testing without Google APIs
export const mockPlaces = [
  {
    place_id: '1',
    name: 'Topkapı Sarayı',
    vicinity: 'Sultanahmet, İstanbul',
    rating: 4.5,
    user_ratings_total: 1250,
    price_level: 2,
    geometry: {
      location: {
        lat: () => 41.0082,
        lng: () => 28.9784
      }
    }
  },
  {
    place_id: '2',
    name: 'Ayasofya',
    vicinity: 'Sultanahmet, İstanbul',
    rating: 4.7,
    user_ratings_total: 2100,
    price_level: 1,
    geometry: {
      location: {
        lat: () => 41.0086,
        lng: () => 28.9802
      }
    }
  },
  {
    place_id: '3',
    name: 'Kapalıçarşı',
    vicinity: 'Beyazıt, İstanbul',
    rating: 4.2,
    user_ratings_total: 890,
    price_level: 3,
    geometry: {
      location: {
        lat: () => 41.0107,
        lng: () => 28.9678
      }
    }
  },
  {
    place_id: '4',
    name: 'Galata Kulesi',
    vicinity: 'Galata, İstanbul',
    rating: 4.3,
    user_ratings_total: 1560,
    price_level: 2,
    geometry: {
      location: {
        lat: () => 41.0255,
        lng: () => 28.9742
      }
    }
  },
  {
    place_id: '5',
    name: 'Dolmabahçe Sarayı',
    vicinity: 'Beşiktaş, İstanbul',
    rating: 4.4,
    user_ratings_total: 980,
    price_level: 2,
    geometry: {
      location: {
        lat: () => 41.0393,
        lng: () => 29.0005
      }
    }
  }
]

export const mockPlaceDetails = {
  name: 'Topkapı Sarayı',
  rating: 4.5,
  user_ratings_total: 1250,
  formatted_address: 'Cankurtaran, 34122 Fatih/İstanbul',
  formatted_phone_number: '+90 212 512 04 80',
  website: 'https://www.millisaraylar.gov.tr',
  opening_hours: {
    weekday_text: [
      'Pazartesi: Kapalı',
      'Salı: 09:00–18:00',
      'Çarşamba: 09:00–18:00',
      'Perşembe: 09:00–18:00',
      'Cuma: 09:00–18:00',
      'Cumartesi: 09:00–18:00',
      'Pazar: 09:00–18:00'
    ]
  },
  reviews: [
    {
      author_name: 'Ahmet Y.',
      rating: 5,
      text: 'Muhteşem bir tarihi mekan. Mutlaka görülmeli!'
    },
    {
      author_name: 'Fatma K.',
      rating: 4,
      text: 'Çok güzel ama biraz kalabalık. Sabah erken gitmenizi öneririm.'
    }
  ]
}
