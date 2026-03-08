'use client'

import { useTheme } from 'next-themes'
import Link from 'next/link'

export default function Header() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="fixed top-0 w-full bg-background/80 backdrop-blur-md z-50 border-b border-primary/20">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-primary">
          HealthGuard.ai
        </Link>
        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="text-foreground hover:text-primary transition-colors">Home</Link>
          <Link href="/dashboard" className="text-foreground hover:text-primary transition-colors">Dashboard</Link>
          <Link href="/appointment" className="text-foreground hover:text-primary transition-colors">Book Appointment</Link>
          <Link href="/symptom-checker" className="text-foreground hover:text-primary transition-colors">Symptom Checker</Link>
          <Link href="/medicine-reminder" className="text-foreground hover:text-primary transition-colors">Medicine Reminder</Link>
          <Link href="/yoga" className="text-foreground hover:text-primary transition-colors">Yoga Recommendations</Link>
          <Link href="/about" className="text-foreground hover:text-primary transition-colors">About</Link>
          <Link href="/contact" className="text-foreground hover:text-primary transition-colors">Contact</Link>
        </nav>
        <div className="flex items-center space-x-4">
          <Link href="/login" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/80 transition-colors">
            Login
          </Link>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg bg-accent hover:bg-accent/80 transition-colors"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  )
}