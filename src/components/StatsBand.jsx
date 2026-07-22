import { useRef, useEffect, useState } from 'react'
import './StatsBand.css'

const STATS = [
  { value: 2024, suffix: '', label: 'BCA Graduate' },
  { value: 2025, suffix: '', label: 'Shopify Experience' },
  { value: 2, suffix: '+', label: 'Core Stack (React + Liquid)' },
]

function AnimatedStat({ target, suffix, label }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 1200
    const stepTime = 16
    const totalSteps = duration / stepTime
    const increment = target / totalSteps

    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [target])

  return (
    <strong>
      {count}{suffix}
    </strong>
  )
}

export default function StatsBand() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={`stats-band${visible ? ' stats-band--visible' : ''}`} ref={ref} aria-label="Portfolio highlights">
      {STATS.map((stat) => (
        <div key={stat.label}>
          {visible ? <AnimatedStat target={stat.value} suffix={stat.suffix} label={stat.label} /> : <strong>0</strong>}
          <span>{stat.label}</span>
        </div>
      ))}
    </section>
  )
}

