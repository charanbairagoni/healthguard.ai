'use client'

import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import Header from '../../components/header'
import Link from 'next/link'

const healthData = [
  { day: 'Mon', bp: 120, heartRate: 72 },
  { day: 'Tue', bp: 118, heartRate: 75 },
  { day: 'Wed', bp: 122, heartRate: 70 },
  { day: 'Thu', bp: 119, heartRate: 73 },
  { day: 'Fri', bp: 121, heartRate: 71 },
  { day: 'Sat', bp: 117, heartRate: 74 },
  { day: 'Sun', bp: 120, heartRate: 72 },
]

const riskData = [
  { name: 'Low Risk', value: 60, color: '#10b981' },
  { name: 'Medium Risk', value: 30, color: '#f59e0b' },
  { name: 'High Risk', value: 10, color: '#ef4444' },
]

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-foreground mb-8"
          >
            Your Health Dashboard
          </motion.h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Today's Medicines */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass rounded-xl p-6"
            >
              <h2 className="text-xl font-semibold text-foreground mb-4">Today&apos;s Medicines</h2>
              <div className="space-y-3">
                {[
                  { name: 'Aspirin', time: '8:00 AM', taken: true },
                  { name: 'Metformin', time: '2:00 PM', taken: false },
                  { name: 'Lisinopril', time: '8:00 PM', taken: false },
                ].map((med) => (
                  <div key={med.name} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-foreground">{med.name}</p>
                      <p className="text-sm text-foreground/70">{med.time}</p>
                    </div>
                    <div className={`w-4 h-4 rounded-full ${med.taken ? 'bg-secondary' : 'bg-primary/30'}`}></div>
                  </div>
                ))}
              </div>
              <Link href="/medicine-reminder" className="mt-4 inline-block text-primary hover:text-primary/80 font-semibold">
                Manage Medicines →
              </Link>
            </motion.div>

            {/* Health Risk */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-xl p-6"
            >
              <h2 className="text-xl font-semibold text-foreground mb-4">Health Risk Assessment</h2>
              <div className="flex items-center justify-center mb-4">
                <ResponsiveContainer width={120} height={120}>
                  <PieChart>
                    <Pie
                      data={riskData}
                      cx="50%"
                      cy="50%"
                      innerRadius={30}
                      outerRadius={50}
                      dataKey="value"
                    >
                      {riskData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-secondary">Low Risk</p>
                <p className="text-sm text-foreground/70">Overall Health Score: 85/100</p>
              </div>
              <Link href="/health-risk" className="mt-4 inline-block text-primary hover:text-primary/80 font-semibold">
                View Details →
              </Link>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-xl p-6"
            >
              <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Link href="/symptom-checker" className="block bg-primary text-white px-4 py-2 rounded-lg text-center hover:bg-primary/80 transition-colors">
                  Check Symptoms
                </Link>
                <Link href="/prescription-reader" className="block bg-secondary text-white px-4 py-2 rounded-lg text-center hover:bg-secondary/80 transition-colors">
                  Upload Prescription
                </Link>
                <Link href="/nearby-hospitals" className="block border border-primary text-primary px-4 py-2 rounded-lg text-center hover:bg-primary hover:text-white transition-colors">
                  Find Hospitals
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Health Trends */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-xl p-6 mb-8"
          >
            <h2 className="text-xl font-semibold text-foreground mb-4">Health Trends (Last 7 Days)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={healthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                <XAxis dataKey="day" stroke="currentColor" />
                <YAxis stroke="currentColor" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--background)',
                    border: '1px solid rgba(0,0,0,0.1)',
                    borderRadius: '8px'
                  }}
                />
                <Line type="monotone" dataKey="bp" stroke="#3b82f6" strokeWidth={2} name="Blood Pressure" />
                <Line type="monotone" dataKey="heartRate" stroke="#10b981" strokeWidth={2} name="Heart Rate" />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-xl p-6"
          >
            <h2 className="text-xl font-semibold text-foreground mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {[
                { action: 'Symptom check completed', time: '2 hours ago', type: 'symptom' },
                { action: 'Prescription uploaded', time: '1 day ago', type: 'prescription' },
                { action: 'Medicine reminder set', time: '2 days ago', type: 'reminder' },
                { action: 'Health risk assessment updated', time: '3 days ago', type: 'risk' },
              ].map((activity, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-primary/10 last:border-b-0">
                  <div>
                    <p className="text-foreground">{activity.action}</p>
                    <p className="text-sm text-foreground/70">{activity.time}</p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${
                    activity.type === 'symptom' ? 'bg-primary' :
                    activity.type === 'prescription' ? 'bg-secondary' :
                    activity.type === 'reminder' ? 'bg-accent' : 'bg-primary'
                  }`}></div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}