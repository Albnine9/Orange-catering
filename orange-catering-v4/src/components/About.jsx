import styles from './About.module.css'

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.inner}>
        <div className={styles.imageCol}>
          <div className={styles.imgWrap}>
            <img
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&auto=format&fit=crop&q=80"
              alt="Chef preparing food"
            />
          </div>
          <div className={styles.accentCard}>
            <div className={styles.accentIcon}>🍽️</div>
            <div className={styles.accentText}>
              <strong>Handcrafted</strong>
              <span>Every menu tailored to you</span>
            </div>
          </div>
          <div className={styles.yearBadge}>
            <span className={styles.yearNum}>2012</span>
            <span className={styles.yearLabel}>Est.</span>
          </div>
        </div>

        <div className={styles.textCol}>
          <p className="section-label">Our Story</p>
          <h2 className="section-title" style={{ marginTop: '0.75rem', marginBottom: '1.5rem' }}>
            Food Made With<br /><em style={{ fontStyle: 'italic', color: 'var(--orange-vivid)' }}>Passion &amp; Purpose</em>
          </h2>
          <p className={styles.body}>
            Orange was founded on a simple belief — that great food has the power
            to bring people together and make moments unforgettable. For over a
            decade, we've been crafting exceptional culinary experiences for events
            of every size and style.
          </p>
          <p className={styles.body}>
            From intimate dinner parties to grand wedding receptions, our team of
            expert chefs and event specialists work closely with every client to
            deliver a bespoke experience. We source the freshest local ingredients
            and prepare everything with genuine care.
          </p>

          <div className={styles.pillars}>
            {[
              { icon: '🌿', title: 'Farm to Table', desc: 'Locally sourced, seasonal ingredients' },
              { icon: '👨‍🍳', title: 'Expert Chefs', desc: 'Award-winning culinary professionals' },
              { icon: '✨', title: 'White-Glove Service', desc: 'Attentive staff at every event' },
            ].map(p => (
              <div className={styles.pillar} key={p.title}>
                <span className={styles.pillarIcon}>{p.icon}</span>
                <div>
                  <div className={styles.pillarTitle}>{p.title}</div>
                  <div className={styles.pillarDesc}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-flex' }}>
            <span>Work With Us</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
