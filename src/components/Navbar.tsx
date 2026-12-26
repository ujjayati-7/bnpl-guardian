'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Shield, User, Building2 } from 'lucide-react'

export default function Navbar() {
  const pathname = usePathname()

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <motion.div
            whileHover={{ rotate: 5, scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20"
          >
            <Shield className="h-5 w-5" />
          </motion.div>
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent group-hover:from-blue-400 group-hover:to-purple-400 transition-all">
            BNPL Guardian
          </span>
        </Link>

        {/* Navigation Tabs */}
        <div className="hidden md:flex items-center gap-1 rounded-lg bg-white/5 p-1 backdrop-blur-sm border border-white/10">
          {[
            { href: '/consumer', label: 'Consumer View', icon: User },
            { href: '/lender', label: 'Lender View', icon: Building2 },
          ].map((tab) => {
            const isActive = pathname === tab.href
            const Icon = tab.icon
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="relative flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white/10 rounded-md border border-white/20"
                    transition={{ type: 'spring', duration: 0.5 }}
                  />
                )}
                <Icon
                  className={`relative z-10 h-4 w-4 ${isActive ? 'text-white' : 'text-white/60'}`}
                />
                <span
                  className={`relative z-10 ${isActive ? 'text-white' : 'text-white/60 hover:text-white'}`}
                >
                  {tab.label}
                </span>
              </Link>
            )
          })}
        </div>

        {/* User Profile */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-sm font-semibold text-white shadow-lg shadow-blue-500/20"
        >
          US
        </motion.div>
      </div>
    </motion.nav>
  )
}
