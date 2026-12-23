import { RigidBody } from '@react-three/rapier'
import { Text } from '@react-three/drei'
import { sections } from '../content/sections'
import { useGame } from './store'

const THICKNESS = 1

export function Platforms() {
  const activeId = useGame((s) => s.activeId)
  return (
    <>
      {sections.map((s) => {
        const [w, d] = s.size
        const [x, y, z] = s.position
        const active = s.id === activeId
        return (
          <RigidBody key={s.id} type="fixed" colliders="cuboid" friction={0} position={[x, y - THICKNESS / 2, z]}>
            <mesh receiveShadow castShadow>
              <boxGeometry args={[w, THICKNESS, d]} />
              <meshStandardMaterial color={s.color} flatShading emissive={s.color} emissiveIntensity={active ? 0.35 : 0} />
            </mesh>
            <mesh position={[0, -THICKNESS / 2 - 1.5, 0]} castShadow>
              <coneGeometry args={[Math.min(w, d) * 0.45, 3, 5]} />
              <meshStandardMaterial color="#7a6a8a" flatShading />
            </mesh>
            <Text
              position={[0, THICKNESS / 2 + 0.01, d / 2 - 1]}
              rotation={[-Math.PI / 2, 0, 0]}
              fontSize={0.9}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
            >
              {s.label}
            </Text>
          </RigidBody>
        )
      })}
    </>
  )
}
