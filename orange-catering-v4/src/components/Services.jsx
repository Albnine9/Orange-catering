import styles from './Services.module.css'

const services = [
  {
    icon: '💍',
    title: 'Weddings',
    desc: 'Make your most important day unforgettable with a bespoke menu crafted just for you and your guests. From intimate ceremonies to grand receptions.',
    features: ['Custom menu design', 'Wedding cake coordination', 'Full bar service', 'Elegant table styling'],
    color: '#E85D04',
  },
  {
    icon: '🏢',
    title: 'Corporate Events',
    desc: 'Impress clients and energise your team with professional catering solutions. From working lunches to gala dinners and product launches.',
    features: ['Breakfast & lunch buffets', 'Cocktail receptions', 'Conference catering', 'Dietary accommodations'],
    color: '#F48C06',
  },
  {
    icon: '🎉',
    title: 'Private Parties',
    desc: 'Birthdays, anniversaries, baby showers — whatever the occasion, Orange brings the flavour and handles every detail so you can enjoy the moment.',
    features: ['Themed menus', 'Live cooking stations', 'Dessert tables', 'Customised packages'],
    color: '#FAA307',
  },
  {
    icon: '🎪',
    title: 'Festivals & Outdoor',
    desc: 'High-volume event catering done right. From street food stalls to elegant outdoor banquets, we keep the quality high and the queues short.',
    features: ['Large-scale logistics', 'Mobile kitchen units', 'Multiple stations', 'Weather contingency'],
    color: '#FFBA08',
  },
]

export default function Services() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.header}>
        <p className="section-label">What We Do</p>
        <h2 className="section-title">
          Catering for<br />Every Occasion
        </h2>
        <p className={styles.headerSub}>
          Whatever the event, Orange delivers excellence. We tailor every experience
          to your vision, your guests, and your taste.
        </p>
      </div>

      <div className={styles.grid}>
        {services.map((s, i) => (
          <div className={styles.card} key={s.title} style={{ '--accent': s.color }}>
            <div className={styles.cardTop}>
              <span className={styles.icon}>{s.icon}</span>
              <span className={styles.num}>0{i + 1}</span>
            </div>
            <h3 className={styles.cardTitle}>{s.title}</h3>
            <p className={styles.cardDesc}>{s.desc}</p>
            <ul className={styles.features}>
              {s.features.map(f => (
                <li key={f}>
                  <span className={styles.check}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <a href="#contact" className={styles.cardCta}>
              Enquire Now →
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
