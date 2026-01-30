import { Text, Html } from '@react-three/drei';

export default function Contact() {
    return (
        <group>
            <Text fontSize={1.5} position={[0, 2, 0]} color="#bc13fe" anchorX="center" anchorY="bottom">
                Get In Touch
            </Text>

            <Html position={[0, 0, 0]} transform occlude>
                <div className="w-80 p-6 bg-black/80 backdrop-blur-md rounded-xl border border-white/20 text-white shadow-[0_0_20px_#bc13fe40]">
                    <h3 className="text-xl font-bold mb-4 text-neon-cyan">Send a Message</h3>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm text-gray-400">Name</label>
                            <input type="text" className="w-full bg-white/10 border border-white/10 rounded px-2 py-1 focus:outline-none focus:border-neon-purple transition-colors" />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400">Email</label>
                            <input type="email" className="w-full bg-white/10 border border-white/10 rounded px-2 py-1 focus:outline-none focus:border-neon-purple transition-colors" />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400">Message</label>
                            <textarea rows={3} className="w-full bg-white/10 border border-white/10 rounded px-2 py-1 focus:outline-none focus:border-neon-purple transition-colors"></textarea>
                        </div>
                        <button type="button" className="w-full bg-neon-purple/80 hover:bg-neon-purple text-white font-bold py-2 rounded shadow-[0_0_10px_#bc13fe] hover:shadow-[0_0_20px_#bc13fe] transition-all">
                            Launch
                        </button>
                    </form>
                </div>
            </Html>
        </group>
    );
}
