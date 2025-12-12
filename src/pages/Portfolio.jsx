import React from 'react'
import { motion } from 'framer-motion'

export default function Portfolio() {
  return (
    <motion.section className="container" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <h1>Portfolio</h1>
      <p>Examples of responsive and accessible projects.</p>
      <div className="portfolio-grid">
        {Array.from({ length: 6 }).map((_, i) => {
          const idx = i + 1;
          const src400 = `/images/project-${idx}-400.jpg`;
          const src800 = `/images/project-${idx}-800.jpg`;

          return (
            <article key={i} className="portfolio-card" tabIndex={0}>
              <div className="thumb">
                <img
                  src={src800}
                  srcSet={`${src400} 400w, ${src800} 800w`}
                  sizes="(max-width: 600px) 100vw, 33vw"
                  alt={`Screenshot of Project ${idx}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3>Project {idx}</h3>
              <p>Responsive build with filtering and interactive details.</p>
            </article>
          )
        })}
      </div>
    </motion.section>
  )
}
