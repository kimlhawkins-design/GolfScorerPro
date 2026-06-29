import { useEffect, useState } from 'react'

export type GpsState = {
  supported: boolean
  watching: boolean
  error: string | null
  lat: number | null
  lng: number | null
  accuracy: number | null
}

export function useGps() {
  const [state, setState] = useState<GpsState>({
    supported: typeof navigator !== 'undefined' && 'geolocation' in navigator,
    watching: false,
    error: null,
    lat: null,
    lng: null,
    accuracy: null,
  })

  useEffect(() => {
    if (!('geolocation' in navigator)) return

    setState((current) => ({ ...current, supported: true, watching: true }))

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setState({
          supported: true,
          watching: true,
          error: null,
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
        })
      },
      (error) => {
        setState((current) => ({ ...current, watching: false, error: error.message }))
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 },
    )

    return () => navigator.geolocation.clearWatch(watchId)
  }, [])

  return state
}
