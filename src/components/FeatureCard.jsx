
import React from 'react'

export default function FeatureCard({ title, icon }) {
  return (
    <article className="feature-card" tabIndex={0} aria-label={title}>
      <div className="feature-icon" aria-hidden>{icon}</div>
      <h3>{title}</h3>
      <p>Premium quality {title.toLowerCase()} implementation.</p>
    </article>
  )
}
