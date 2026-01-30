import { Text, Image } from '@react-three/drei';

export default function Projects() {
    return (
        <group>
            <Text fontSize={1} position={[0, 2.5, 0]} color="#fff">
                Projects
            </Text>

            {/* Project Card Platform */}
            <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[10, 10]} />
                <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
            </mesh>

            {/* Placeholder Project Card */}
            <mesh position={[0, 0.5, 0]}>
                <boxGeometry args={[3, 2, 0.2]} />
                <meshStandardMaterial color="#333" />
            </mesh>
            <Text fontSize={0.3} position={[0, 0.5, 0.2]} color="#00f3ff">
                Project Alpha
            </Text>
        </group>
    );
}
