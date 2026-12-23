import { useSyncExternalStore } from 'react'

interface State {
  /** Section the character is currently standing on. */
  activeId: string | null
  /** Section the menu asked the character to jump to. */
  targetId: string | null
}

let state: State = { activeId: null, targetId: null }
const listeners = new Set<() => void>()

function set(patch: Partial<State>) {
  const next = { ...state, ...patch }
  if (next.activeId === state.activeId && next.targetId === state.targetId) return
  state = next
  listeners.forEach((l) => l())
}

export const gameStore = {
  get: () => state,
  setActive: (activeId: string | null) => set({ activeId }),
  setTarget: (targetId: string | null) => set({ targetId }),
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useGame<T>(select: (s: State) => T): T {
  return useSyncExternalStore(subscribe, () => select(state))
}
