'use client'

import { Sticker, Loader2, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAccount, useReadContracts, useWriteContract } from 'wagmi'
import { TRAVEL_LOYALTY_ADDRESS } from '../config/contracts'
import TravelLoyaltyABI from '../utils/abis/TravelLoyalty.json'
import { useState } from 'react'

export function MemoriesView() {
    const { address } = useAccount()
    const { writeContractAsync } = useWriteContract()
    const [isMinting, setIsMinting] = useState(false)

    // Check balances for ID 0 (Taj Mahal) and 1 (Eiffel Tower)
    const { data: balances, refetch } = useReadContracts({
        contracts: [
            {
                address: TRAVEL_LOYALTY_ADDRESS as `0x${string}`,
                abi: TravelLoyaltyABI.abi,
                functionName: 'balanceOf',
                args: [address, 0n], // Taj Mahal
            },
            {
                address: TRAVEL_LOYALTY_ADDRESS as `0x${string}`,
                abi: TravelLoyaltyABI.abi,
                functionName: 'balanceOf',
                args: [address, 1n], // Eiffel Tower
            }
        ]
    })

    // safe access
    const tajBalance = balances?.[0]?.result ? Number(balances[0].result) : 0
    const EiffelBalance = balances?.[1]?.result ? Number(balances[1].result) : 0

    // Metadata map
    const memoriesData = [
        { id: 0, name: "Taj Mahal", icon: "🕌", balance: tajBalance },
        { id: 1, name: "Eiffel Tower", icon: "🗼", balance: EiffelBalance },
    ]

    const handleVisit = async (id: number) => {
        if (!address) return
        try {
            setIsMinting(true)
            await writeContractAsync({
                address: TRAVEL_LOYALTY_ADDRESS as `0x${string}`,
                abi: TravelLoyaltyABI.abi,
                functionName: 'visitLocation',
                args: [BigInt(id)],
            })
            await refetch()
        } catch (e) {
            console.error(e)
        } finally {
            setIsMinting(false)
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto space-y-8">
            {/* Collection */}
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
                    {memoriesData.map((m) => (
                        <div key={m.id} className={`aspect-square rounded-xl flex flex-col items-center justify-center p-4 border transition-all cursor-pointer group ${m.balance > 0 ? 'bg-white/10 border-pink-500/50 shadow-[0_0_15px_-5px_rgba(236,72,153,0.5)]' : 'bg-white/5 border-white/5 opacity-50 grayscale'}`}>
                            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{m.icon}</div>
                            <p className="text-sm font-bold text-center text-zinc-200">{m.name}</p>
                            <p className="text-xs text-zinc-500 mt-1 font-mono">Count: {m.balance}</p>
                        </div>
                    ))}

                    <div className="aspect-square border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center text-zinc-500 text-sm p-4 text-center hover:border-white/20 hover:text-zinc-400 transition-colors cursor-default">
                        <span className="text-2xl mb-2 opacity-50">+</span>
                        Explore more
                    </div>
                </div>
            </div>

            {/* Simulation Actions */}
            <div className="glass-panel p-6 rounded-2xl">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <MapPin size={18} className="text-blue-400" /> Admin / Simulation Actions
                </h3>
                <div className="flex gap-4">
                    <button
                        onClick={() => handleVisit(0)}
                        disabled={isMinting}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium flex items-center gap-2"
                    >
                        {isMinting ? <Loader2 className="animate-spin" size={16} /> : "📍"}
                        Visit Taj Mahal (Mint POAP)
                    </button>

                    <button
                        onClick={() => handleVisit(1)}
                        disabled={isMinting}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium flex items-center gap-2"
                    >
                        {isMinting ? <Loader2 className="animate-spin" size={16} /> : "📍"}
                        Visit Eiffel Tower (Mint POAP)
                    </button>
                </div>
                <p className="text-xs text-zinc-500 mt-2">Minting a POAP increases your reputation score for credit checks.</p>
            </div>
        </div>
    )
}
