import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** false en el HTML pregenerado y en la hidratación; true después. */
export const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false)
