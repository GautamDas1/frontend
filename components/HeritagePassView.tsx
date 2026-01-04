'use client'

import { useAccount, useReadContract, useWriteContract } from 'wagmi'
import { HERITAGE_PASS_ADDRESS } from '../config/contracts'
import HeritagePassABI from '../utils/abis/HeritagePass.json'
import { useState } from 'react'
import { Loader2, ShieldCheck, User, AlertTriangle } from 'lucide-react'
import { motion } from 'framer-motion'

export function HeritagePassView() {
    const { address } = useAccount()
    const [isMinting, setIsMinting] = useState(false)
    const { writeContractAsync } = useWriteContract()

    // Check balance to see if user has pass
    const { data: balance, refetch: refetchBalance } = useReadContract({
        address: HERITAGE_PASS_ADDRESS as `0x${string}`,
        abi: HeritagePassABI.abi,
        functionName: 'balanceOf',
        args: [address],
    })

    const { data: isDefaulter } = useReadContract({
        address: HERITAGE_PASS_ADDRESS as `0x${string}`,
        abi: HeritagePassABI.abi,
        functionName: 'isDefaulter',
        args: [address],
    })

    const hasPass = balance ? Number(balance) > 0 : false

    const handleMint = async () => {
        if (!address) return
        try {
            setIsMinting(true)
            await writeContractAsync({
                address: HERITAGE_PASS_ADDRESS as `0x${string}`,
                abi: HeritagePassABI.abi,
                functionName: 'safeMint',
                args: [address, "ipfs://QmMyMetadata"], // Placeholder URI
            })
            await refetchBalance()
        } catch (e) {
            console.error(e)
        } finally {
            setIsMinting(false)
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none" />

                <div className="flex items-center gap-4 mb-8 relative z-10">
                    <div className="p-4 bg-blue-500/20 rounded-xl text-blue-400 border border-blue-500/30">
                        <User size={32} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white">Heritage Pass</h2>
                        <p className="text-zinc-400">Your Soulbound Digital Identity</p>
                    </div>
                </div>

                {hasPass ? (
                    <div className="p-6 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-4">
                        <div className="p-3 bg-green-500/20 rounded-full text-green-400">
                            <ShieldCheck size={24} />
                        </div>
                        <div>
                            <p className="font-bold text-green-400 text-lg">Verified Traveler</p>
                            <p className="text-sm text-green-400/70 font-mono">Pass ID: {address?.slice(0, 8)}...{address?.slice(-6)}</p>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <p className="mb-6 text-zinc-400 max-w-md mx-auto">
                            Mint your non-transferable Heritage Pass to unlock exclusive travel perks, simpler check-ins, and reputation building.
                        </p>
                        <button
                            onClick={handleMint}
                            disabled={isMinting}
                            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl font-bold shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 mx-auto transition-all transform hover:scale-105 disabled:opacity-50 disabled:scale-100"
                        >
                            {isMinting && <Loader2 className="animate-spin" size={18} />}
                            {isMinting ? "Minting Identity..." : "Mint Heritage Pass"}
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}
