'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Sparkles,
  Shield,
  Loader2,
  ArrowRight,
} from 'lucide-react'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { AnimatedCircle } from '@/components/ui/AnimatedCircle'
import type { RiskAssessment } from '@/lib/riskEngine'

// Mock current user data
const currentUserData = {
  applicantId: 'USER001',
  applicantName: 'Ujjayati Sikder',
  monthlyIncome: 5000,
  existingDebts: [
    { provider: 'Klarna', amount: 180, monthlyPayment: 45 },
    { provider: 'Affirm', amount: 320, monthlyPayment: 80 },
    { provider: 'Afterpay', amount: 80, monthlyPayment: 20 },
  ],
  creditHistoryMonths: 24,
  missedPayments: 0,
}

export default function ConsumerDashboard() {
  const [newLoanAmount, setNewLoanAmount] = useState('')
  const [isChecking, setIsChecking] = useState(false)
  const [prediction, setPrediction] = useState<RiskAssessment | null>(null)

  const handleCheckImpact = async () => {
    if (!newLoanAmount || isNaN(Number(newLoanAmount))) return

    setIsChecking(true)
    setPrediction(null)

    try {
      // Add the hypothetical loan to existing debts for the AI to evaluate
      const hypotheticalApplication = {
        ...currentUserData,
        existingDebts: [
          ...currentUserData.existingDebts,
          {
            provider: 'New Loan',
            amount: Number(newLoanAmount),
            monthlyPayment: Number(newLoanAmount) / 4,
          }, // Assume 4 payments
        ],
        requestedAmount: Number(newLoanAmount),
      }

      const response = await fetch('/api/assess-risk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(hypotheticalApplication),
      })

      const data: RiskAssessment = await response.json()
      setPrediction(data)
    } catch (error) {
      console.error('Error checking impact:', error)
    } finally {
      setIsChecking(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8 text-white"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-5 w-5 text-blue-400" />
          <span className="text-sm font-medium text-blue-400">
            Financial Wellness Hub
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-white via-blue-100 to-white/70 bg-clip-text text-transparent">
          Welcome back, {currentUserData.applicantName.split(' ')[0]}
        </h1>
        <p className="mt-2 text-white/60">
          Your financial health is stable. Use the simulator below before taking
          on new debt.
        </p>
      </motion.div>

      {/* Top Stats Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Health Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -4 }}
          className="rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-6 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/60">
                Current Health Score
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-5xl font-bold text-white">B+</span>
                <span className="flex items-center text-sm font-medium text-green-400">
                  <TrendingUp className="mr-1 h-4 w-4" /> Stable
                </span>
              </div>
            </div>
            <AnimatedCircle
              percentage={82}
              size={100}
              strokeWidth={10}
              color="#60a5fa"
            />
          </div>
        </motion.div>

        {/* Total Exposure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -4 }}
          className="rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-6 shadow-xl"
        >
          <p className="text-sm font-medium text-white/60">
            Total Active Exposure
          </p>
          <p className="mt-3 text-4xl font-bold text-white">
            $<AnimatedCounter value={580} duration={2} />
          </p>
          <div className="mt-4">
            <div className="flex justify-between text-xs text-white/60 mb-1">
              <span>11.6% of monthly income</span>
              <span>Target: &lt;40%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '11.6%' }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
            </div>
          </div>
        </motion.div>

        {/* Next Payment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ y: -4 }}
          className="rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-6 shadow-xl"
        >
          <p className="text-sm font-medium text-white/60">Next Payment Due</p>
          <p className="mt-3 text-4xl font-bold text-white">
            $<AnimatedCounter value={45} duration={1.5} />
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm text-white/60">
            <Calendar className="h-4 w-4" />
            <span>
              Due in <span className="font-semibold text-white">12 days</span>
            </span>
          </div>
        </motion.div>
      </div>

      {/* WHAT IF SIMULATOR (The Magic Feature) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-purple-500/5 p-6 backdrop-blur-lg"
      >
        <div className="flex items-center gap-2 mb-4">
          <Shield className="h-5 w-5 text-blue-400" />
          <h2 className="text-lg font-semibold text-white">
            "What If?" Loan Simulator
          </h2>
        </div>
        <p className="text-sm text-white/60 mb-4">
          Wondering if you can afford that flash sale purchase? Enter the amount
          below, and our AI will instantly predict how it impacts your financial
          health.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 font-semibold">
              $
            </span>
            <input
              type="number"
              placeholder="Enter new loan amount (e.g., 500)"
              value={newLoanAmount}
              onChange={(e) => setNewLoanAmount(e.target.value)}
              className="w-full bg-black/30 border border-white/10 rounded-xl py-3 pl-8 pr-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCheckImpact}
            disabled={isChecking || !newLoanAmount}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium px-6 py-3 rounded-xl shadow-lg shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isChecking ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                <span>Check Impact</span> <ArrowRight className="h-4 w-4" />
              </>
            )}
          </motion.button>
        </div>

        {/* AI Prediction Result */}
        <AnimatePresence mode="wait">
          {prediction && (
            <motion.div
              key={prediction.decision}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className={`mt-6 p-5 rounded-xl border ${
                prediction.decision === 'APPROVE'
                  ? 'bg-green-500/10 border-green-500/20'
                  : prediction.decision === 'REVIEW'
                    ? 'bg-amber-500/10 border-amber-500/20'
                    : 'bg-red-500/10 border-red-500/20'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    prediction.decision === 'APPROVE'
                      ? 'bg-green-500/20'
                      : prediction.decision === 'REVIEW'
                        ? 'bg-amber-500/20'
                        : 'bg-red-500/20'
                  }`}
                >
                  {prediction.decision === 'APPROVE' ? (
                    <CheckCircle2 className="h-5 w-5 text-green-400" />
                  ) : prediction.decision === 'REVIEW' ? (
                    <AlertTriangle className="h-5 w-5 text-amber-400" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-red-400" />
                  )}
                </div>
                <div className="flex-1">
                  <h3
                    className={`font-semibold ${
                      prediction.decision === 'APPROVE'
                        ? 'text-green-300'
                        : prediction.decision === 'REVIEW'
                          ? 'text-amber-300'
                          : 'text-red-300'
                    }`}
                  >
                    AI Prediction:{' '}
                    {prediction.decision === 'APPROVE'
                      ? 'Safe to Borrow'
                      : prediction.decision === 'REVIEW'
                        ? 'Proceed with Caution'
                        : 'High Risk - Not Recommended'}
                  </h3>
                  <p className="mt-2 text-sm text-white/80 leading-relaxed">
                    {prediction.reason}
                  </p>

                  <div className="mt-4 grid gap-2">
                    {prediction.factors.slice(0, 2).map((factor, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-sm text-white/60"
                      >
                        <div className="h-1.5 w-1.5 rounded-full bg-white/40 mt-1.5 shrink-0" />
                        <span>{factor}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Active Plans List (Simplified for space) */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-white mb-4">Active Plans</h2>
        {currentUserData.existingDebts.map((plan, i) => (
          <motion.div
            key={plan.provider}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            whileHover={{ scale: 1.01 }}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 font-bold text-white">
                {plan.provider[0]}
              </div>
              <div>
                <p className="font-semibold text-white">{plan.provider}</p>
                <p className="text-sm text-white/60">
                  ${plan.monthlyPayment}/mo · ${plan.amount} total
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm font-medium text-green-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>On Track</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
