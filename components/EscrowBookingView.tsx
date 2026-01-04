'use client'

import { useAccount, useWriteContract } from 'wagmi'
import { ESCROW_WALLET_ADDRESS, MOCK_USDC_ADDRESS } from '../config/contracts'
import EscrowWalletABI from '../utils/abis/EscrowWallet.json'
import MockUSDCABI from '../utils/abis/MockUSDC.json'
import { useState } from 'react'
import { Loader2, Plane, CreditCard, Lock, AlertTriangle, ShieldCheck } from 'lucide-react'
import { parseUnits } from 'viem'

export function EscrowBookingView() {
    const { address } = useAccount()
    const [amount, setAmount] = useState("100")
    const [isBooking, setIsBooking] = useState(false)
    const [isCreditBooking, setIsCreditBooking] = useState(false)
    const [isInsuranceTriggering, setIsInsuranceTriggering] = useState(false)

    const { writeContractAsync } = useWriteContract()

    // 1. Standard Booking
    const handleBook = async () => {
        if (!address) return
        try {
            setIsBooking(true)
            const parsedAmount = parseUnits(amount, 18)

            console.log("Approving...")
            await writeContractAsync({
                address: MOCK_USDC_ADDRESS as `0x${string}`,
                abi: MockUSDCABI.abi,
                functionName: 'approve',
                args: [ESCROW_WALLET_ADDRESS, parsedAmount],
            })

            console.log("Booking...")
            const mockProvider = "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"

            await writeContractAsync({
                address: ESCROW_WALLET_ADDRESS as `0x${string}`,
                abi: EscrowWalletABI.abi,
                functionName: 'createBooking',
                args: [mockProvider, parsedAmount],
            })

            alert("Booking Successful! Funds are now in escrow.")

        } catch (e) {
            console.error(e)
            alert("Booking Failed.")
        } finally {
            setIsBooking(false)
        }
    }

    // 2. Credit Booking (DeFi Lending)
    const handleCreditBook = async () => {
        if (!address) return
        try {
            setIsCreditBooking(true)

            // Step A: Risk Analysis
            const riskRes = await fetch('http://localhost:5000/api/risk-analysis', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ address })
            }).then(r => r.json())

            if (riskRes.status !== 'APPROVED') {
                alert("Credit Denied: Risk Score too low.")
                return
            }

            // Step B: Book with Credit
            const bookRes = await fetch('http://localhost:5000/api/book-with-credit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    traveler: address,
                    amount: "50", // Demo amount
                    provider: "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"
                })
            }).then(r => r.json())

            if (bookRes.success) {
                alert(`Credit Booking Successful! Tx: ${bookRes.tx_hash}`)
            } else {
                alert("Credit Booking Failed: " + bookRes.error)
            }

        } catch (e) {
            console.error(e)
        } finally {
            setIsCreditBooking(false)
        }
    }

    // 3. Insurance Trigger
    const handleInsurance = async () => {
        if (!address) return
        try {
            setIsInsuranceTriggering(true)
            const res = await fetch('http://localhost:5000/api/trigger-insurance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ recipient: address })
            }).then(r => r.json())

            if (res.success) {
                alert(`Oracle Detected Delay! Refund Payout: ${res.payout} Credits.`)
            } else {
                alert("Insurance Trigger Failed")
            }
        } finally {
            setIsInsuranceTriggering(false)
        }
    }

    return (
        <div className="w-full max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Booking Column */}
            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden text-left h-fit">
                <div className="absolute bottom-0 left-0 p-32 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none" />

                <div className="flex items-center gap-4 mb-8 relative z-10">
                    <div className="p-4 bg-purple-500/20 rounded-xl text-purple-400 border border-purple-500/30">
                        <Plane size={32} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white">Escrow Booking</h2>
                        <p className="text-zinc-400">Secure Payments</p>
                    </div>
                </div>

                <div className="space-y-6 relative z-10">
                    <div>
                        <label className="block text-sm font-medium mb-2 text-zinc-300">Amount (USDC)</label>
                        <div className="relative">
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="w-full p-4 pl-12 bg-black/20 text-white rounded-xl border border-white/10 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 outline-none transition-all placeholder:text-zinc-600"
                            />
                            <span className="absolute left-4 top-4 text-zinc-500">$</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={handleBook}
                            disabled={isBooking || isCreditBooking}
                            className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold shadow-lg shadow-purple-900/20 flex flex-col items-center justify-center gap-1 transition-all transform hover:scale-[1.02] disabled:opacity-50"
                        >
                            {isBooking ? <Loader2 className="animate-spin" /> : <Lock size={20} />}
                            <span className="text-sm">Pay & Lock</span>
                        </button>

                        <button
                            onClick={handleCreditBook}
                            disabled={isBooking || isCreditBooking}
                            className="w-full py-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-bold border border-white/10 flex flex-col items-center justify-center gap-1 transition-all transform hover:scale-[1.02] disabled:opacity-50"
                        >
                            {isCreditBooking ? <Loader2 className="animate-spin" /> : <CreditCard size={20} className="text-blue-400" />}
                            <span className="text-sm">Pay Later (Credit)</span>
                        </button>
                    </div>

                    <p className="text-center text-xs text-zinc-500 mt-2">
                        "Pay Later" checks your Heritage Pass reputation score via Backend Risk Analysis.
                    </p>
                </div>
            </div>

            {/* Active Trips / Management */}
            <div className="space-y-6">
                <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border-l-4 border-l-green-500">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Plane size={18} className="text-green-400" /> Active Trip: Jaipur Safari
                    </h3>
                    <div className="space-y-2 text-sm text-zinc-400 mb-6">
                        <p>Booking ID: #4721</p>
                        <p>Status: <span className="text-green-400 bg-green-400/10 px-2 py-0.5 rounded">Confirmed</span></p>
                        <p>Date: 12 Oct 2025 • Train 12002</p>
                    </div>

                    <div className="space-y-3">
                        <button
                            onClick={handleInsurance}
                            disabled={isInsuranceTriggering}
                            className="w-full py-3 bg-blue-900/20 hover:bg-blue-900/30 border border-blue-500/30 text-blue-300 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                        >
                            {isInsuranceTriggering ? <Loader2 className="animate-spin" size={16} /> : <AlertTriangle size={16} />}
                            Simulate Train Delay (Oracle)
                        </button>

                        <button className="w-full py-3 bg-red-900/20 hover:bg-red-900/30 border border-red-500/30 text-red-300 rounded-lg text-sm font-medium transition-colors">
                            Cancel Booking (Refund)
                        </button>
                    </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <ShieldCheck size={18} className="text-blue-400" /> Insurance Policy
                    </h3>
                    <p className="text-zinc-400 text-sm mb-4">
                        Your trip is automatically insured against delays &gt; 3 hours.
                    </p>
                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full w-full bg-blue-500/20 relative">
                            <div className="absolute top-0 left-0 h-full w-2/3 bg-blue-500 animate-pulse"></div>
                        </div>
                    </div>
                    <p className="text-xs text-right mt-1 text-blue-400">Monitoring Train API...</p>
                </div>
            </div>
        </div>
    )
}
