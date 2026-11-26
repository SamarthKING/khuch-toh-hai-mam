import React, { useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useFrame } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'

const TeddyBear = () => {
  const [hovered, setHover] = useState(false)
  const ref = useRef()

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.01
      ref.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1
    }
  })

  return (
    <div style={{
      position: 'fixed',
      bottom: '100px',
      right: '50px',
      zIndex: 2,
      pointerEvents: 'none',
      width: '200px',
      height: '200px'
    }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={0.5} />
        <Environment preset="sunset" />
        <Float speed={2} rotation={0} floatIntensity={10}>
          <mesh
            ref={ref}
            onPointerOver={() => setHover(true)}
            onPointerOut={() => setHover(false)}
            scale={hovered ? 1.2 : 1}
          >
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial
              color={hovered ? '#ff6b9d' : '#8d6e63'}
              roughness={0.3}
              metalness={0.1}
            />
            {/* Simple teddy bear body */}
            <group position={[0, 0, 0]}>
              <mesh position={[-0.3, 0, 0]}>
                <sphereGeometry args={[0.3, 8, 8]} />
                <meshStandardMaterial color="#8d6e63" />
              </mesh>
              <mesh position={[0.3, 0, 0]}>
                <sphereGeometry args={[0.3, 8, 8]} />
                <meshStandardMaterial color="#8d6e63" />
              </mesh>
            </group>
          </mesh>
        </Float>
      </Canvas>
    </div>
  )
}

export default TeddyBear