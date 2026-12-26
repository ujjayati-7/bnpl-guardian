'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Activity,
  ShieldCheck,
  Users,
  ArrowUpRight,
  Zap,
  Sparkles,
  Loader2,
} from 'lucide-react'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import type { RiskAssessment } from '@/lib/riskEngine'

const mockApplications = [
  {
    applicantId: 'APP001',
    applicantName: 'Sarah Johnson',
    monthlyIncome: 5000,
    existingDebts: [{ provider: 'Klarna', amount: 300, monthlyPayment: 75 }],
    requestedAmount: 500,
    creditHistoryMonths: 24,
    missedPayments: 0,
  },
  {
    applicantId: 'APP002',
    applicantName: 'Mike Chen',
    monthlyIncome: 4000,
    existingDebts: [
      { provider: 'Klarna', amount: 800, monthlyPayment: 200 },
      { provider: 'Affirm', amount: 1200, monthlyPayment: 300 },
      { provider: 'Afterpay', amount: 400, monthlyPayment: 100 },
    ],
    requestedAmount: 1000,
    creditHistoryMonths: 12,
    missedPayments: 2,
  },
  {
    applicantId: 'APP003',
    applicantName: 'Emily Davis',
    monthlyIncome: 6000,
    existingDebts: [{ provider: 'Affirm', amount: 500, monthlyPayment: 125 }],
    requestedAmount: 800,
    creditHistoryMonths: 36,
    missedPayments: 0,
  },
]

function generateDots() {
  return Array.from({ length: 20 }, () => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
  }))
}

export default function LenderDashboard() {
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentAssessment, setCurrentAssessment] =
    useState<RiskAssessment | null>(null)
  const [processedCount, setProcessedCount] = useState(0)
  const [dots, setDots] = useState<{ left: string; top: string }[]>([])

  useEffect(() => {
    setDots(generateDots())
  }, [])

  const simulateFlashSale = async () => {
    setIsProcessing(true)
    setProcessedCount(0)
    setCurrentAssessment(null)

    for (let i = 0; i < mockApplications.length; i++) {
      try {
        const response = await fetch('/api/assess-risk', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(mockApplications[i]),
        })

        const assessment: RiskAssessment = await response.json()
        setCurrentAssessment(assessment)
        setProcessedCount(i + 1)

        await new Promise((resolve) => setTimeout(resolve, 2500)) // 2.5s to read
      } catch (error) {
        console.error('Error processing application:', error)
      }
    }

    setIsProcessing(false)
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
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-5 w-5 text-blue-400" />
            <span className="text-sm font-medium text-blue-400">
              Lender Command Center
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-white via-blue-100 to-white/70 bg-clip-text text-transparent">
            Real-Time Risk Assessment
          </h1>
          <p className="mt-2 text-white/60">
            Monitor applications, detect debt-stacking, and prevent
            over-lending.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={simulateFlashSale}
          disabled={isProcessing}
          className="relative rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition-all hover:shadow-xl hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="relative flex items-center gap-2">
            {isProcessing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Processing...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> Simulate Flash Sale
              </>
            )}
          </span>
        </motion.button>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          {
            title: 'Applications Processed',
            value: processedCount,
            suffix: ` / ${mockApplications.length}`,
            icon: Activity,
            color: 'text-blue-400',
            bg: 'bg-blue-500/10',
          },
          {
            title: 'Current Risk Score',
            value: currentAssessment ? currentAssessment.riskScore : '--',
            suffix: currentAssessment ? '/ 100' : '',
            icon: ShieldCheck,
            color: 'text-green-400',
            bg: 'bg-green-500/10',
          },
          {
            title: 'Decision',
            value: currentAssessment?.decision || '--',
            suffix: '',
            icon: Users,
            color: 'text-purple-400',
            bg: 'bg-purple-500/10',
            isText: true,
          },
          {
            title: 'Processing Time',
            value: currentAssessment
              ? currentAssessment.processingTimeMs
              : '--',
            suffix: currentAssessment ? 'ms' : '',
            icon: Zap,
            color: 'text-cyan-400',
            bg: 'bg-cyan-500/10',
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * (i + 1), duration: 0.5 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-white/60">{stat.title}</p>
              <div className={`rounded-lg ${stat.bg} p-2`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span
                className={`text-3xl font-bold ${
                  stat.isText
                    ? stat.value === 'APPROVE'
                      ? 'text-green-400'
                      : stat.value === 'REVIEW'
                        ? 'text-amber-400'
                        : stat.value === 'REJECT'
                          ? 'text-red-400'
                          : 'text-white/40'
                    : 'text-white'
                }`}
              >
                {typeof stat.value === 'number' && !stat.isText ? (
                  <AnimatedCounter value={stat.value} duration={1} />
                ) : (
                  stat.value
                )}
              </span>
              {stat.suffix && (
                <span className="text-sm text-white/60">{stat.suffix}</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Live Assessment Display */}
      <AnimatePresence mode="wait">
        {currentAssessment && (
          <motion.div
            key={currentAssessment.riskScore}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg shadow-xl overflow-hidden"
          >
            <div className="border-b border-white/10 px-6 py-4 bg-gradient-to-r from-white/5 to-blue-500/5">
              <h2 className="font-semibold text-white">
                Latest Risk Assessment
              </h2>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <p className="text-sm font-medium text-white/60 mb-2">Reason</p>
                <p className="text-white">{currentAssessment.reason}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-white/60 mb-3">
                  Key Factors
                </p>
                <div className="grid gap-2">
                  {currentAssessment.factors.map((factor, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-2 text-sm text-white/80"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                      <span>{factor}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-white/60 mb-3">
                  Recommendations
                </p>
                <div className="grid gap-2">
                  {currentAssessment.recommendations.map((rec, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-2 text-sm text-white/80 bg-white/5 rounded-lg p-3 border border-white/5"
                    >
                      <ArrowUpRight className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
                      <span>{rec}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      {!currentAssessment && !isProcessing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg shadow-xl overflow-hidden"
        >
          <div className="border-b border-white/10 px-6 py-4">
            <h2 className="font-semibold text-white">Live Application Feed</h2>
          </div>
          <div className="relative h-80 bg-gradient-to-br from-white/[0.02] to-blue-500/[0.05] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0">
              {dots.map((dot, i) => (
                <motion.div
                  key={i}
                  className="absolute h-1 w-1 rounded-full bg-blue-400/40"
                  style={{ left: dot.left, top: dot.top }}
                  animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>
            <div className="relative text-center z-10">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Activity className="mx-auto h-16 w-16 text-blue-400" />
              </motion.div>
              <p className="mt-4 text-xl font-semibold text-white">
                Ready to Assess Risk
              </p>
              <p className="mt-2 text-sm text-white/60">
                Click "Simulate Flash Sale" to see AI-powered risk assessment in
                action
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
