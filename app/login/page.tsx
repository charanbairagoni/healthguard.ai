'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Login() {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState<'phone' | 'otp'>('phone')

  const handleSendOTP = () => {
    // Placeholder for sending OTP
    console.log('Sending OTP to', phone)
    setStep('otp')
  }

  const handleVerifyOTP = () => {
    // Placeholder for verifying OTP
    console.log('Verifying OTP', otp)
    // Redirect to dashboard
    window.location.href = '/dashboard'
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <h1 className="text-8xl md:text-9xl font-bold text-primary">HealthGuard.ai</h1>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-8 w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h1>
          <p className="text-foreground/70">Sign in to your HealthGuard.ai account</p>
        </div>

        {step === 'phone' ? (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 123-4567"
                className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button
              onClick={handleSendOTP}
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/80 transition-colors"
            >
              Send OTP
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Enter OTP
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter 6-digit code"
                className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                maxLength={6}
              />
            </div>
            <button
              onClick={handleVerifyOTP}
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/80 transition-colors"
            >
              Verify & Login
            </button>
            <button
              onClick={() => setStep('phone')}
              className="w-full text-primary hover:text-primary/80 transition-colors"
            >
              Change Phone Number
            </button>
          </div>
        )}

        <div className="mt-8 text-center">
          <p className="text-foreground/70">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-primary hover:text-primary/80 font-semibold">
              Sign up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}