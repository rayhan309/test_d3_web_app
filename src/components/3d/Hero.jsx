import { Text, Float, Image, Sparkles } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

export default function Hero() {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            // Slow rotation for the image/frame
            meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.1;
        }
    });

    return (
        <group>
            {/* Floating Particles for Atmosphere */}
            <Sparkles count={50} scale={10} size={5} speed={0.4} opacity={0.5} color="#00f3ff" />

            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>

                {/* Main Title Text - "Real" Metallic feel using native materials if Texture not available, or just Emissive */}
                <Text
                    fontSize={1.5}
                    anchorX="left"
                    anchorY="middle"
                    position={[-3, 1, 0]}
                    maxWidth={6}
                    textAlign="left"
                    lineHeight={1}
                >
                    CREATIVE
                    <meshStandardMaterial color="#ffffff" toneMapped={false} />
                </Text>

                <Text
                    fontSize={1.5}
                    anchorX="left"
                    anchorY="middle"
                    position={[-3, -0.5, 0]}
                    maxWidth={6}
                    textAlign="left"
                    lineHeight={1}
                >
                    DEVELOPER
                    <meshStandardMaterial color="#00f3ff" emissive="#00f3ff" emissiveIntensity={2} toneMapped={false} />
                </Text>

                <Text
                    fontSize={0.3}
                    anchorX="left"
                    anchorY="middle"
                    position={[-2.9, -1.8, 0]}
                    maxWidth={5}
                    color="#aaaaaa"
                >
                    I build immersive digital experiences using 3D web technologies.
                </Text>

            </Float>

            {/* Hero Image / "Portal" - High quality placeholder */}
            {/* We use Drei Image to show a "photo" or "hologram" of the user */}
            <group position={[3, 0, 0]} rotation={[0, -0.2, 0]} ref={meshRef}>
                <Image
                    url="https://images.unsplash.com/photo-1535295972055-1c762f4483e5?q=80&w=1000&auto=format&fit=crop"
                    transparent
                    opacity={0.9}
                    scale={[3, 4, 1]}
                    toneMapped={false}
                />
                {/* Glow behind the image */}
                <mesh position={[0, 0, -0.1]} scale={[3.2, 4.2, 1]}>
                    <planeGeometry />
                    <meshBasicMaterial color="#bc13fe" transparent opacity={0.3} blur={[10, 10]} />
                </mesh>
            </group>

        </group>
    );
}
