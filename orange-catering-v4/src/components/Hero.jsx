import OrangeLogo from './OrangeLogo'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.blob1} />
      <div className={styles.blob2} />
      <div className={styles.blob3} />

      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={`section-label animate-fade-up delay-1 ${styles.eyebrow}`}>
            ✦ Premium Catering & Events — India
          </p>

          {/* Logo */}
          <div className={`${styles.logoWrap} animate-fade-up delay-2`}>
            <OrangeLogo size="large" />
          </div>

          {/* Headline brought back */}
          <h1 className={`${styles.headline} animate-fade-up delay-2`}>
            Every Dish<br />
            Tells a<br />
            <em>Story.</em>
          </h1>

          <p className={`${styles.sub} animate-fade-up delay-3`}>
            Orange brings bold flavours, impeccable service, and a touch of warmth
            to weddings, corporate events, and private celebrations across India.
          </p>

          <div className={`${styles.actions} animate-fade-up delay-4`}>
            <a href="#contact" className="btn-primary">
              <span>Book Your Event</span>
              <span>→</span>
            </a>
            <a href="#menu" className="btn-outline">
              Explore Our Menu
            </a>
          </div>

          <div className={`${styles.stats} animate-fade-up delay-4`}>
            <div className={styles.stat}>
              <span className={styles.statNum}>3000+</span>
              <span className={styles.statLabel}>Events Catered</span>
            </div>
            <div className={styles.divider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>12</span>
              <span className={styles.statLabel}>Years of Excellence</span>
            </div>
            <div className={styles.divider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>100%</span>
              <span className={styles.statLabel}>Client Satisfaction</span>
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.imageStack}>
            <div className={`${styles.imgCard} ${styles.imgMain}`}>
              <img
                src="https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&auto=format&fit=crop&q=80"
                alt="Biryani catering spread"
              />
            </div>
            <div className={`${styles.imgCard} ${styles.imgSecondary}`}>
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&auto=format&fit=crop&q=80"
                alt="Fine dining setup"
              />
            </div>
            <div className={styles.badge}>
              <span className={styles.badgeIcon}>★</span>
              <div>
                <div className={styles.badgeNum}>4.9</div>
                <div className={styles.badgeText}>Avg Rating</div>
              </div>
            </div>
            <div className={styles.floatingTag}>
              <span>🍛</span>
              Famous for Biryani
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollHint}>
        <span>Scroll to discover</span>
        <span className={styles.scrollLine} />
      </div>
    </section>
  )
}
