
import React from 'react'
import { motion } from 'framer-motion'
import FeatureCard from '../components/FeatureCard'

const features = [
  { id: 1, title: 'Responsive Design', icon: '📱' },
  { id: 2, title: 'Fast Performance', icon: '⚡' },
  { id: 3, title: 'SEO Optimized', icon: '🔍' },
  { id: 4, title: 'Accessibility', icon: '♿' }
]

export default function Home() {
  return (
    <div>
      <motion.section className="hero container" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <h1>Welcome to Our Business</h1>
        <p className="lead">Providing exceptional services with modern web solutions.</p>
      </motion.section>

      <section className="container">
        <h2>Our Features</h2>
        <motion.div className="features-grid" initial="hidden" animate="visible" variants={{
          hidden: {}, visible: { transition: { staggerChildren: 0.12 } }
        }}>
          {features.map(f => (
            <motion.div key={f.id} whileHover={{ y: -6 }}>
              <FeatureCard {...f} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  )
}
