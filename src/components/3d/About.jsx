import { Text } from '@react-three/drei';

export default function About() {
    return (
        <group>
            <Text
                fontSize={1}
                color="white"
                anchorX="center"
                anchorY="middle"
                position={[0, 1, 0]}
            >
                About Me
            </Text>
            <Text
                fontSize={0.3}
                color="#cccccc"
                anchorX="center"
                anchorY="top"
                position={[0, 0, 0]}
                maxWidth={8}
                textAlign="center"
            >
                I am a creative developer exploring the boundaries of the 3D web.
                I build immersive experiences using Next.js, React Three Fiber, and WebGL.
            </Text>

            {/* Visual Decoration */}
            <mesh position={[3, 0, -2]} rotation={[0, 0.5, 0]}>
                <boxGeometry args={[2, 3, 0.2]} />
                <meshPhysicalMaterial
                    roughness={0}
                    transmission={0.9} // Glass
                    thickness={2}
                    color="#ffffff"
                />
            </mesh>
        </group>
    );
}
