// Store context — prop-drilling olmadan vals/actions/state erişimi.

import { createContext, useContext } from 'react'
import type { FihristStore } from './useFihrist'

export const StoreContext = createContext<FihristStore | null>(null)

export function useStore(): FihristStore {
  const v = useContext(StoreContext)
  if (!v) throw new Error('useStore StoreContext içinde kullanılmalı')
  return v
}
