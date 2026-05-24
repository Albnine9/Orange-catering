import { useState } from 'react'
import styles from './Testimonials.module.css'

const reviews = [
  {
    name: 'Ravi Kumar',
    event: 'Wedding Reception — 400 guests',
    text: 'Orange Catering made our wedding truly unforgettable. The biryani was absolutely outstanding — every single guest came back for seconds. The service was impeccable, the presentation was stunning, and the team handled everything flawlessly. Highly recommend to anyone in India!',
    rating: 5,
    avatar: 'RK',
  },
  {
    name: 'Sunitha Reddy',
    event: 'Birthday Celebration — 150 guests',
    text: 'I booked Orange for my husband\'s 50th birthday and they exceeded every expectation. The variety of dishes was incredible and the biryani was the star of the evening. Everyone kept asking who the caterer was. Will absolutely book again!',
    rating: 5,
    avatar: 'SR',
  },
  {
    name: 'Venkat Rao',
    event: 'Corporate Annual Dinner — 300 guests',
    text: 'We\'ve used Orange Catering for our company events for two years now. Their professionalism is unmatched in India. Food is always hot, fresh, and delicious. The biryani and starters are always a huge hit with our employees and clients.',
    rating: 5,
    avatar: 'VR',
  },
  {
    name: 'Priya & Arjun',
    event: 'Engagement Ceremony — 200 guests',
    text: 'From the first call to the last dish served, the Orange team was warm, professional, and genuinely passionate about their work. Our families are still talking about the food months later. The biryani was out of this world. Thank you Mustafa bhai and team!',
    rating: 5,
    avatar: 'PA',
  },
  {
    name: 'Mohammed Farhan',
    event: 'House Warming — 100 guests',
    text: 'Excellent catering service at a very reasonable price. The food quality was top notch — fresh ingredients, rich flavours, and perfectly cooked. The biryani is their specialty and you can taste the difference. Punctual, clean, and very professional staff.',
    rating: 5,
    avatar: 'MF',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  const prev = () => setActive(a => (a - 1 + reviews.length) % reviews.length)
  const next = () => setActive(a => (a + 1) % reviews.length)

  const r = reviews[active]

  return (
    <section className={styles.testimonials} id="testimonials">
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className="section-label" style={{ color: 'var(--orange-warm)' }}>Testimonials</p>
          <h2 className="section-title" style={{ color: 'var(--cream)', marginTop: '0.75rem' }}>
            What Our Clients Say
          </h2>
        </div>

        <div className={styles.featured}>
          <div className={styles.quoteIcon}>"</div>
          <p className={styles.quoteText}>{r.text}</p>

          <div className={styles.reviewer}>
            <div className={styles.avatar}>{r.avatar}</div>
            <div>
              <div className={styles.reviewerName}>{r.name}</div>
              <div className={styles.reviewerEvent}>{r.event}</div>
              <div className={styles.stars}>{'★'.repeat(r.rating)}</div>
            </div>
          </div>

          <div className={styles.controls}>
            <button className={styles.ctrl} onClick={prev} aria-label="Previous">←</button>
            <div className={styles.dots}>
              {reviews.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Review ${i + 1}`}
                />
              ))}
            </div>
            <button className={styles.ctrl} onClick={next} aria-label="Next">→</button>
          </div>
        </div>

        <div className={styles.strip}>
          {reviews.map((rev, i) => (
            <button
              key={i}
              className={`${styles.stripCard} ${i === active ? styles.stripActive : ''}`}
              onClick={() => setActive(i)}
            >
              <span className={styles.stripAvatar}>{rev.avatar}</span>
              <div className={styles.stripInfo}>
                <span className={styles.stripName}>{rev.name}</span>
                <span className={styles.stripEvent}>{rev.event}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
