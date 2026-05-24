import styles from './Gallery.module.css'

const photos = [
  { url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&auto=format&fit=crop&q=80', alt: 'Wedding reception setup', span: 'wide' },
  { url: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&auto=format&fit=crop&q=80', alt: 'Plated starter', span: '' },
  { url: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&auto=format&fit=crop&q=80', alt: 'Chef at work', span: '' },
  { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80', alt: 'Buffet spread', span: '' },
  { url: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&auto=format&fit=crop&q=80', alt: 'Dessert table', span: '' },
  { url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&auto=format&fit=crop&q=80', alt: 'Pizza making', span: '' },
  { url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=700&auto=format&fit=crop&q=80', alt: 'Cocktail event', span: 'wide' },
]

export default function Gallery() {
  return (
    <section className={styles.gallery} id="gallery">
      <div className={styles.header}>
        <p className="section-label">Our Work</p>
        <h2 className="section-title">
          Moments We've<br />Made Special
        </h2>
      </div>

      <div className={styles.grid}>
        {photos.map((p, i) => (
          <div
            key={i}
            className={`${styles.cell} ${p.span === 'wide' ? styles.wide : ''}`}
          >
            <img src={p.url} alt={p.alt} loading="lazy" />
            <div className={styles.overlay}>
              <span>{p.alt}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
