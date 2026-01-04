'use client'

import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Wallet, Globe, Shield } from 'lucide-react'

export default function Home() {
  const { address, isConnected } = useAccount()
  const { connectors, connect } = useConnect()
  const { disconnect } = useDisconnect()

  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  // Floating animation variants
  const floatingVariant = {
    initial: { y: 0 },
    animate: {
      y: -20,
      transition: {
        duration: 4,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut"
      }
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px]" />
      </div>

      {/* Hero Section */}
      <div className="z-10 text-center space-y-8 max-w-4xl relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-medium tracking-wider uppercase text-blue-300">
            The Future of Travel
          </div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-2">
            <span className="text-gradient">TourChain</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            A decentralized ecosystem unifying identity, payments, and memories.
            Experience the world without friction.
          </p>
        </motion.div>

        {/* Feature Cards - Floating */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 text-left">
          {[
            {
              title: "Heritage Pass",
              desc: "Soulbound Identity",
              href: "/dashboard?view=identity",
              icon: Shield,
              color: "text-blue-400",
              delay: 0
            },
            {
              title: "Escrow Wallet",
              desc: "Secure Payments",
              href: "/dashboard?view=booking",
              icon: Wallet,
              color: "text-purple-400",
              delay: 0.2
            },
            {
              title: "Memories",
              desc: "Collect POAPs",
              href: "/dashboard?view=memories",
              icon: Globe,
              color: "text-cyan-400",
              delay: 0.4
            }
          ].map((item, i) => (
            <Link key={i} href={item.href}>
              <motion.div
                variants={floatingVariant}
                initial="initial"
                animate="animate"
                style={{ animationDelay: `${item.delay}s` }} // Visual offset
                whileHover={{ scale: 1.05, y: -25 }}
                className="glass-panel p-6 rounded-2xl h-full cursor-pointer group hover:bg-white/10 transition-all"
              >
                <div className={`mb-4 p-3 rounded-lg bg-white/5 w-fit ${item.color}`}>
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-1 flex items-center gap-2">
                  {item.title}
                  <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
                </h3>
                <p className="text-sm text-zinc-500 group-hover:text-zinc-300 transition-colors">{item.desc}</p>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Wallet Connect Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 glass-panel px-6 py-3 rounded-full flex items-center gap-4 z-50"
        >
          {mounted && isConnected ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-mono text-zinc-300 relative">
                <span className="absolute -left-3 top-1.5 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </span>
              <button
                onClick={() => disconnect()}
                className="text-xs bg-red-500/10 hover:bg-red-500/20 text-red-500 px-3 py-1.5 rounded-full transition-colors border border-red-500/20"
              >
                Disconnect
              </button>
            </div>
          ) : mounted ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-zinc-400 mr-2">Connect to Start:</span>
              {connectors.map((connector) => (
                <button
                  key={connector.uid}
                  onClick={() => connect({ connector })}
                  className="text-xs bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-full transition-all shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)]"
                >
                  {connector.name}
                </button>
              ))}
            </div>
          ) : null}
        </motion.div>
      </div>
    </main>
  );
}
