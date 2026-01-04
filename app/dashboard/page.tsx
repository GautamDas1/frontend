'use client'

import { HeritagePassView } from "../../components/HeritagePassView"
import { EscrowBookingView } from "../../components/EscrowBookingView"
import { MemoriesView } from "../../components/MemoriesView"
import { useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { User, Plane, Sticker, Wallet, ChevronLeft } from 'lucide-react'
import clsx from 'clsx'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Dashboard() {
    const searchParams = useSearchParams()
    const viewParam = searchParams.get('view')

    const [activeTab, setActiveTab] = useState('identity')

    useEffect(() => {
        if (viewParam) {
            setActiveTab(viewParam)
        }
    }, [viewParam])

    const tabs = [
        { id: 'identity', label: 'Identity', icon: User, component: HeritagePassView },
        { id: 'booking', label: 'Booking', icon: Plane, component: EscrowBookingView },
        { id: 'memories', label: 'Memories', icon: Sticker, component: MemoriesView },
        { id: 'marketplace', label: 'Marketplace', icon: Wallet, component: () => <div className="p-8 glass-panel rounded-2xl text-center text-zinc-500">Marketplace Module Loading...</div> },
    ]

    return (
        <main className="min-h-screen text-white p-4 md:p-8 pt-12 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
                <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-900/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-6xl mx-auto relative z-10 w-full">
                <header className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2 rounded-full glass-panel hover:bg-white/10 transition-colors">
                            <ChevronLeft size={20} />
                        </Link>
                        <h1 className="text-2xl font-bold tracking-tight">Dashboard <span className="text-zinc-500 font-normal">/ {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</span></h1>
                    </div>
                    <div className="text-sm font-mono text-zinc-500">TourChain v1.0</div>
                </header>

                <div className="grid md:grid-cols-[240px_1fr] gap-8 h-full">

                    {/* Sidebar Tabs */}
                    <div className="space-y-2">
                        {tabs.map((tab) => {
                            const Icon = tab.icon
                            const isActive = activeTab === tab.id
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={clsx(
                                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 border",
                                        isActive
                                            ? "bg-blue-600/20 border-blue-500/50 text-blue-300 shadow-[0_0_15px_-3px_rgba(37,99,235,0.3)]"
                                            : "border-transparent text-zinc-400 hover:bg-white/5 hover:text-white"
                                    )}
                                >
                                    <Icon size={18} />
                                    {tab.label}
                                </button>
                            )
                        })}
                    </div>

                    {/* Content Area */}
                    <div className="relative min-h-[500px]">
                        {tabs.map((tab) => (
                            activeTab === tab.id && (
                                <motion.div
                                    key={tab.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="w-full h-full"
                                >
                                    <tab.component />
                                </motion.div>
                            )
                        ))}
                    </div>
                </div>
            </div>
        </main>
    )
}
