'use client';

import { Canvas, useThree } from '@react-three/fiber';
import { ScrollControls, Scroll, Stars, PerspectiveCamera, Environment } from '@react-three/drei';
import { Suspense } from 'react';

import Hero from './Hero';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';
import Effects from './Effects';

function Lights() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={2} color="#00f3ff" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#bc13fe" />
      <spotLight position={[0, 10, 0]} intensity={5} angle={0.5} penumbra={1} color="#ffffff" />
    </>
  );
}

function Content() {
  const { viewport } = useThree();

  return (
    <>
      <group position={[0, 0, 0]}>
        <Hero />
      </group>

      <group position={[0, -viewport.height, 0]}>
        <About />
      </group>

      <group position={[0, -viewport.height * 2, 0]}>
        <Skills />
      </group>

      <group position={[0, -viewport.height * 3, 0]}>
        <Projects />
      </group>

      <group position={[0, -viewport.height * 4, 0]}>
        <Contact />
      </group>
    </>
  );
}

export default function Scene() {
  return (
    <div className="h-screen w-full bg-black">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: false, alpha: false }}
        className="w-full h-full"
      >
        <color attach="background" args={['#050510']} />

        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />

          <Lights />
          <Environment preset="city" />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

          <ScrollControls pages={5} damping={0.3}>
            {/* 3D Scene Content */}
            <Scroll>
              <Content />
            </Scroll>

            {/* HTML overlays */}
            <Scroll html style={{ width: '100%', height: '100%' }}>
              {/* Example: HTML overlay text or buttons */}
              <div className="absolute top-10 left-10 text-white font-bold text-4xl">
                Antigravity Portfolio
              </div>
            </Scroll>
          </ScrollControls>

          <Effects />
        </Suspense>
      </Canvas>
    </div>
  )
}
