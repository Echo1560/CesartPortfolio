import { Canvas } from '@react-three/fiber'
import { Sky } from '@react-three/drei'
import { Physics } from '@react-three/rapier'
import { Platforms } from './Platforms'
import { GRAVITY, Player } from './Player'

export function Scene() {
  return (
    <Canvas shadows camera={{ fov: 55, position: [0, 8, 13] }} aria-label="Escena 3D interactiva">
      <Sky sunPosition={[50, 30, -20]} turbidity={4} rayleigh={1.5} />
      <fog attach="fog" args={['#cfe8ff', 40, 140]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[15, 25, 10]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <Physics gravity={[0, GRAVITY, 0]}>
        <Platforms />
        <Player />
      </Physics>
    </Canvas>
  )
}
