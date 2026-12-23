import { sections } from '../content/sections'
import { gameStore, useGame } from '../game/store'

export function Nav() {
  const activeId = useGame((s) => s.activeId)
  return (
    <nav className="nav" aria-label="Secciones">
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            <button
              type="button"
              aria-current={s.id === activeId ? 'location' : undefined}
              onClick={() => gameStore.setTarget(s.id)}
            >
              {s.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
