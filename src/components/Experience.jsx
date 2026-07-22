import './Experience.css'

export default function Experience() {
  return (
    <section className="exp-section" id="experience">
      <div className="exp-container">
        <div className="exp-header">
          <span className="exp-label">Experience</span>
          <h2 className="exp-title">Shopify Developer at DB Assediya Jwellery.</h2>
        </div>
        <div className="exp-card">
          <div className="exp-card-inner">
            <div className="exp-icon">
              <img src="https://img.icons8.com/?size=100&id=uSHYbs6PJfMT&format=png&color=000000" alt="Shopify" />
            </div>
            <div className="exp-content">
              <span className="exp-date">2024 — 2025</span>
              <h3 className="exp-role">Shopify Developer</h3>
              <p className="exp-desc">
                Managed Shopify store customization, theme optimization, and e-commerce
                configurations to enhance user experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

