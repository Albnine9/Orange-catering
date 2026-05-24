import OrangeLogo from './OrangeLogo'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <a href="#hero" className={styles.logoLink}>
            <OrangeLogo size="small" />
          </a>
          <p className={styles.tagline}>
            Premium catering for life's most memorable moments.<br />
            Capital Homes, B.R.T.S Road, India.
          </p>
        </div>

        <div className={styles.links}>
          <div className={styles.linkGroup}>
            <div className={styles.linkGroupTitle}>Navigate</div>
            {['About', 'Services', 'Menu', 'Gallery', 'Testimonials', 'Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className={styles.link}>{l}</a>
            ))}
          </div>
          <div className={styles.linkGroup}>
            <div className={styles.linkGroupTitle}>Events</div>
            {['Weddings', 'Corporate', 'Private Parties', 'Festivals', 'Custom'].map(l => (
              <a key={l} href="#contact" className={styles.link}>{l}</a>
            ))}
          </div>
          <div className={styles.linkGroup}>
            <div className={styles.linkGroupTitle}>Connect</div>
            <a href="https://www.instagram.com/orange_caterings_" target="_blank" rel="noopener noreferrer" className={styles.link}>Instagram</a>
            <a href="https://wa.me/919866840427" target="_blank" rel="noopener noreferrer" className={styles.link}>WhatsApp</a>
            <a href="mailto:mustafa@orange-catering.com" className={styles.link}>Email Us</a>
            <a href="tel:+919866840427" className={styles.link}>+91 9866840427</a>
            <a href="tel:+919346495546" className={styles.link}>+91 9346495546</a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Orange Professional Catering. All rights reserved.</span>
        <span className={styles.heart}>Made with 🍊 and care — India.</span>
      </div>
    </footer>
  )
}
