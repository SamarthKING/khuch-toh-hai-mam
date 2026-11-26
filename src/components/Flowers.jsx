import React from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'

const Flower = ({ position, color, scale }) => (
  <Float speed={2} rotation={0} floatIntensity={5}>
    <mesh position={position} scale={scale}>
      <coneGeometry args={[0.5, 2, 6]} />
      <meshStandardMaterial color={color} opacity={0.3} transparent />
    </mesh>
  </Float>
)

const Flowers = () => {
  const flowers = [
    { position: [-5, -2, -5], color: '#ff6b9d', scale: 1.5 },
    { position: [5, -1, -3], color: '#4ecdc4', scale: 1.2 },
    { position: [0, -3, -6], color: '#ffd166', scale: 1.8 },
    { position: [-3, -2, 3], color: '#06d6a0', scale: 1.3 },
    { position: [3, -1, 4], color: '#118ab2', scale: 1.6 },
  ]

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 1,
      pointerEvents: 'none'
    }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <Environment preset="sunset" />
        {flowers.map((flower, i) => (
          <Flower key={i} {...flower} />
        ))}
      </Canvas>
    </div>
  )
}

export default Flowers