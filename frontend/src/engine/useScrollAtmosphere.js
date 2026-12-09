import { createContext, useContext } from 'react'

export const ScrollAtmosphereContext = createContext(null)

export function useScrollAtmosphere() {
  const ctx = useContext(ScrollAtmosphereContext)
  if (!ctx) {
    throw new Error('useScrollAtmosphere must be used inside ScrollAtmosphereProvider')
  }
  return ctx
}
