import { sections } from '../content/sections'
import { useGame } from '../game/store'

export function Panel() {
  const activeId = useGame((s) => s.activeId)
  const section = sections.find((s) => s.id === activeId)
  return (
    <aside className="panel" aria-live="polite" aria-label="Contenido de la sección">
      {section && (
        <article key={section.id} style={{ borderColor: section.color }}>
          <h1>{section.title}</h1>
          {section.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {section.links && (
            <ul>
              {section.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </article>
      )}
    </aside>
  )
}
