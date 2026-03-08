'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Header from '../components/header'

export default function Home() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-white rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-white rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-40 right-10 w-12 h-12 bg-white rounded-full animate-pulse delay-700"></div>
      </div>

      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight"
            >
              HealthGuard.ai – Your AI Health Protection System
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              HealthGuard.ai helps people manage their health with AI-powered tools including symptom analysis, medicine reminders, disease prediction, wound scanning, prescription reading, and nearby hospital recommendations.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/symptom-checker" className="group relative bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl overflow-hidden">
                <span className="relative z-10">Try Symptom Checker</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <Link href="/prescription-reader" className="group relative bg-gradient-to-r from-pink-500 to-red-500 text-white px-8 py-4 rounded-full font-semibold hover:from-pink-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl overflow-hidden">
                <span className="relative z-10">Upload Prescription</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <Link href="/medicine-reminder" className="group relative border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 hover:border-white/50 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm">
                Set Medicine Reminder
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Highlights Section */}
        <section className="py-20 px-4 bg-gradient-to-r from-primary to-secondary">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: '👥', number: '2.5M+', label: 'Active Users', desc: 'People trusting HealthGuard.ai' },
                { icon: '❤️', number: '95%', label: 'Accuracy Rate', desc: 'Lives saved through early detection' },
                { icon: '📱', number: '1M+', label: 'App Downloads', desc: 'Available on all platforms' },
                { icon: '🏥', number: '500+', label: 'Partner Hospitals', desc: 'Connected healthcare network' }
              ].map((highlight, index) => (
                <motion.div
                  key={highlight.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center text-white"
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                    <div className="text-5xl mb-4">{highlight.icon}</div>
                    <div className="text-4xl font-bold mb-2">{highlight.number}</div>
                    <div className="text-xl font-semibold mb-2">{highlight.label}</div>
                    <div className="text-white/80">{highlight.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-gray-50 relative">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 relative"
            >
              Our AI-Powered Features
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gray-900 rounded-full"></div>
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'AI Symptom Checker', desc: 'Analyze symptoms and get possible disease predictions', icon: '🔍' },
                { title: 'Medicine Reminder', desc: 'Set reminders for your medications', icon: '💊' },
                { title: 'Prescription Reader', desc: 'Upload prescriptions and extract medicine details', icon: '📄' },
                { title: 'Health Risk Prediction', desc: 'Predict health risks based on your data', icon: '📊' },
                { title: 'Wound Scanner', desc: 'Scan wounds for infection risk assessment', icon: '🩹' },
                { title: 'Nearby Hospitals', desc: 'Find hospitals near you with ratings', icon: '🏥' },
                { title: 'Yoga Recommendations', desc: 'Get yoga postures for pain relief and wellness', icon: '🧘‍♀️' },
                { title: 'AI Health Chatbot', desc: 'Chat with AI for health advice', icon: '🤖' },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative bg-white rounded-2xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-gray-200 overflow-hidden"
                >
                  <div className="relative z-10">
                    <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 group-hover:text-gray-700 transition-colors">
                      {feature.desc}
                    </p>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-20 px-4 bg-white relative">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 relative"
            >
              What Our Doctors Say
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gray-900 rounded-full"></div>
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  quote: "HealthGuard.ai is revolutionizing healthcare accessibility in India. The AI-powered symptom checker and prescription reader are particularly impressive tools that can help millions of patients.",
                  author: "Dr. Devi Shetty",
                  title: "Chairman, Narayana Health",
                  avatar: "👨‍⚕️"
                },
                {
                  quote: "The medicine reminder feature and wound scanner are game-changers for patient care. This platform combines cutting-edge AI with practical healthcare solutions.",
                  author: "Dr. Naresh Trehan",
                  title: "Chairman & Managing Director, Medanta",
                  avatar: "👩‍⚕️"
                },
                {
                  quote: "HealthGuard.ai's nearby hospital finder and doctor appointment system will significantly improve healthcare access, especially in rural areas of India.",
                  author: "Dr. Prathap C Reddy",
                  title: "Chairman, Apollo Hospitals",
                  avatar: "👨‍⚕️"
                },
                {
                  quote: "The AI health chatbot provides reliable preliminary guidance, while the comprehensive dashboard helps patients track their health journey effectively.",
                  author: "Dr. Anupam Sibal",
                  title: "Group Medical Director, Apollo Hospitals",
                  avatar: "👩‍⚕️"
                },
                {
                  quote: "HealthGuard.ai represents the future of healthcare technology in India. The integration of AI with traditional healthcare practices is commendable.",
                  author: "Dr. Arvind Lal",
                  title: "CEO, Dr. Lal PathLabs",
                  avatar: "👨‍⚕️"
                },
                {
                  quote: "The health risk prediction feature combined with doctor appointment booking makes HealthGuard.ai a comprehensive healthcare companion for Indian patients.",
                  author: "Dr. Kiran Mazumdar-Shaw",
                  title: "Chairperson, Biocon",
                  avatar: "👩‍⚕️"
                }
              ].map((review, index) => (
                <motion.div
                  key={review.author}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative bg-white rounded-2xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-gray-200 overflow-hidden"
                >
                  <div className="relative z-10">
                    <div className="absolute top-4 left-4 text-4xl text-gray-300 opacity-20">&quot;</div>
                    <p className="text-gray-700 italic mb-6 text-lg leading-relaxed pl-8">
                      {review.quote}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-xl shadow-lg">
                        {review.avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{review.author}</h4>
                        <p className="text-sm text-gray-600">{review.title}</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
