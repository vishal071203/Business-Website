
import React from 'react'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <motion.section className="container" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.4 }}>
      <h1>About Us</h1>
      <p>We are a team of developers passionate about modern frontend design and accessibility.</p>
    </motion.section>
  )
}
