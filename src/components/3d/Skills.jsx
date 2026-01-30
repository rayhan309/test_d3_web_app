import { Text, Float, MeshTransmissionMaterial } from '@react-three/drei';

const skills = [
    { name: 'Next.js', pos: [-2.5, 0, 0], color: '#ffffff' },
    { name: 'React', pos: [0, 1.5, -1], color: '#61dafb' },
    { name: 'R3F', pos: [2.5, 0, 0], color: '#00f3ff' },
    { name: 'Three.js', pos: [-1.2, -2, 1], color: '#ffffff' },
    { name: 'GSAP', pos: [1.2, -2, 1], color: '#00ff00' },
];

export default function Skills() {
    return (
        <group>
            <Text fontSize={1.2} position={[0, 3, 0]} color="#fff" anchorX="center" anchorY="bottom">
                Core Technologies
            </Text>

            {skills.map((skill, i) => (
                <Float key={i} speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
                    <group position={skill.pos}>
                        {/* Glass Orb */}
                        <mesh>
                            <sphereGeometry args={[0.7, 32, 32]} />
                            <MeshTransmissionMaterial
                                backside
                                thickness={2}
                                roughness={0}
                                transmission={1}
                                ior={1.5}
                                chromaticAberration={0.1}
                                anisotropy={1}
                                color={skill.color}
                                toneMapped={false}
                            />
                        </mesh>

                        {/* Inner Emissive Core (to make it look like energy is inside) */}
                        <mesh scale={0.3}>
                            <sphereGeometry args={[0.7, 16, 16]} />
                            <meshBasicMaterial color={skill.color} toneMapped={false} />
                        </mesh>

                        <Text position={[0, -1, 0]} fontSize={0.25} color="white">
                            {skill.name}
                        </Text>
                    </group>
                </Float>
            ))}
        </group>
    );
}
