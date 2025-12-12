
import React from 'react'
import { motion } from 'framer-motion'

export default function Services() {
  return (
    <motion.section className="container" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
      <h1>Services</h1>
      <ul>
        <li>Custom Web Development</li>
        <li>Progressive Web Apps</li>
        <li>Performance Optimization</li>
        <li>Accessibility Audits</li>
      </ul>
    </motion.section>
  )
}
