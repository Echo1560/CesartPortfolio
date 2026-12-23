import { Scene } from './game/Scene'
import { Nav } from './ui/Nav'
import { Panel } from './ui/Panel'

export default function App() {
  return (
    <>
      <Scene />
      <Nav />
      <Panel />
      <p className="hint">WASD / flechas: mover · Espacio: saltar</p>
    </>
  )
}
