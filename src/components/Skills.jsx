import { useRef, useEffect, useState } from 'react'
import './Skills.css'

const skills = [
  {
    title: 'Front-End',
    items: ['HTML5', 'CSS3', 'JavaScript ES6+', 'React.js', 'Responsive Design'],
  },
  {
    title: 'E-Commerce',
    items: ['Shopify Development', 'Liquid Templating', 'Shopify Admin', 'Theme Customization'],
  },
  {
    title: 'Workflow',
    items: ['Git', 'GitHub', 'VS Code', 'Browser DevTools', 'Debugging'],
  },
  {
    title: 'Product Thinking',
    items: ['Basic UI/UX Principles', 'REST API Integration', 'Performance Optimization'],
  },
]

export default function Skills() {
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
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="skills" ref={ref}>
      <div className={`section-heading${visible ? ' section-heading--visible' : ''}`}>
        <p className="eyebrow">Technical Skills</p>
        <h2>A front-end foundation with Shopify store-building focus.</h2>
      </div>
      <div className={`skill-grid${visible ? ' skill-grid--visible' : ''}`}>
        {skills.map((skill, index) => (
          <article className="skill-card" key={skill.title} style={{ transitionDelay: `${index * 0.1}s` }}>
            <h3>{skill.title}</h3>
            <div className="chip-list">
              {skill.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

