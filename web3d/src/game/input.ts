const down = new Set<string>()
let jumpQueued = false

const MOVE_KEYS = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
])

function isInteractive(t: EventTarget | null) {
  return t instanceof HTMLElement && !!t.closest('button, a, input, textarea, select, [role="menuitem"]')
}

export function installInput(onMove: () => void) {
  const onDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.code === 'Space') {
      // Space on a focused button/link must activate it, not make the character jump.
      if (isInteractive(e.target)) return
      e.preventDefault()
      if (!e.repeat) jumpQueued = true
      return
    }
    if (MOVE_KEYS.has(e.code)) {
      if (e.code.startsWith('Arrow')) e.preventDefault()
      down.add(e.code)
      onMove()
    }
  }
  const onUp = (e: KeyboardEvent) => down.delete(e.code)
  const clear = () => down.clear()
  window.addEventListener('keydown', onDown)
  window.addEventListener('keyup', onUp)
  window.addEventListener('blur', clear)
  return () => {
    window.removeEventListener('keydown', onDown)
    window.removeEventListener('keyup', onUp)
    window.removeEventListener('blur', clear)
    down.clear()
  }
}

/** Movement axes: x right, z forward(-)/back(+) in world space (camera looks toward -z). */
export function readAxes() {
  const x = (down.has('KeyD') || down.has('ArrowRight') ? 1 : 0) - (down.has('KeyA') || down.has('ArrowLeft') ? 1 : 0)
  const z = (down.has('KeyS') || down.has('ArrowDown') ? 1 : 0) - (down.has('KeyW') || down.has('ArrowUp') ? 1 : 0)
  return { x, z }
}

export function consumeJump() {
  const j = jumpQueued
  jumpQueued = false
  return j
}
