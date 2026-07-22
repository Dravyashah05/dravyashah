import { useRef, useEffect, useState } from 'react'
import './Projects.css'

const projects = [
  {
    title: 'Shopify E-Commerce Store',
    type: 'Industrial Project',
    link: 'https://925silvercatalogue.myshopify.com/',
    description:
      'A responsive Shopify storefront built with Liquid templates, custom product filters, dynamic cart behavior, and optimized assets for faster page loads.',
    stack: ['Shopify', 'Liquid', 'Responsive UI', 'Performance'],
  },
  {
    title: 'Silver Price Finder',
    type: 'Tool / API Project',
    link: 'https://service-925-silver-price-finder-972799320161.asia-east1.run.app',
    description:
      'A utility tool for tracking and finding 925 silver prices, deployed on Google Cloud Run.',
    stack: ['Cloud Run', 'API', 'GCP', 'Utility'],
  },
  {
    title: 'B2B Bulk Order Management System',
    type: 'Industrial Project',
    link: 'https://b2b-order-management-system-226670039796.asia-southeast1.run.app/',
    description:
      'A B2B order management system for DB Assediya, handling bulk orders with streamlined workflows.',
    stack: ['Cloud Run', 'GCP', 'B2B', 'Order Management'],
  },
    {
      title: 'Personal Developer Portfolio',
      type: 'Personal Project',
      link: 'https://dravyshah.github.io',
      description:
        'A clean, mobile-friendly portfolio landing page with interactive navigation and components built with modern HTML, CSS, and JavaScript.',
      stack: ['HTML', 'CSS Grid', 'JavaScript', 'Mobile UI'],
    },
    {
      title: 'Expense Tracker',
      type: 'Full-Stack Project',
      link: 'https://expence-tracker-theta-six.vercel.app/login',
      description:
        'A full-stack expense tracking application with user authentication, transaction management, and data visualization.',
      stack: ['React', 'Node.js', 'MongoDB', 'Authentication'],
    },
]

export default function Projects() {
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
    <section className="section project-section" id="projects" ref={ref}>
      <div className={`section-heading-inline${visible ? ' section-heading-inline--visible' : ''}`}>
        <p className="eyebrow">Projects</p>
        <h2>Selected work across Shopify and responsive front-end design.</h2>
      </div>
      <div className={`project-grid${visible ? ' project-grid--visible' : ''}`}>
        {projects.map((project, index) => (
          <article
            className="project-card"
            key={project.title}
            style={{ transitionDelay: `${index * 0.15}s` }}
          >
            <div>
              <p className="project-type">{project.type}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <div className="project-footer">
              <div className="chip-list">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <a href={project.link} target="_blank" rel="noreferrer">
                View Project &rarr;
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

