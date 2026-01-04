'use client'

import { Sticker } from 'lucide-react'
import { motion } from 'framer-motion'

export function MemoriesView() {
    // In a real app, read from TravelLoyalty contract
    // For MVP, we show a static or mock list
    const memories = [
        { id: 1, name: "Taj Mahal Visit", date: "2024-10-12", icon: "🕌" },
        { id: 2, name: "Eiffel Tower", date: "2025-01-01", icon: "🗼" },
        { id: 3, name: "Great Wall", date: "2025-03-15", icon: "🧱" },
    ]

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 p-32 bg-pink-500/10 blur-[80px] rounded-full pointer-events-none" />

                <div className="flex items-center gap-4 mb-8 relative z-10">
                    <div className="p-4 bg-pink-500/20 rounded-xl text-pink-400 border border-pink-500/30">
                        <Sticker size={32} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white">Travel Memories</h2>
                        <p className="text-zinc-400">Your Decentralized Sticker Book (POAPs)</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 relative z-10">
                    {memories.map((m) => (
                        <div key={m.id} className="aspect-square bg-white/5 rounded-xl flex flex-col items-center justify-center p-4 border border-white/5 hover:bg-white/10 hover:border-pink-500/50 hover:shadow-[0_0_15px_-5px_rgba(236,72,153,0.5)] transition-all cursor-pointer group">
                            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{m.icon}</div>
                            <p className="text-sm font-bold text-center text-zinc-200">{m.name}</p>
                            <p className="text-xs text-zinc-500 mt-1 font-mono">{m.date}</p>
                        </div>
                    ))}

                    <div className="aspect-square border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center text-zinc-500 text-sm p-4 text-center hover:border-white/20 hover:text-zinc-400 transition-colors cursor-default">
                        <span className="text-2xl mb-2 opacity-50">+</span>
                        Explore to unlock
                    </div>
                </div>
            </div>
        </div>
    )
}
