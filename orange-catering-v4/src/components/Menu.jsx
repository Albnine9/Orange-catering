import { useState } from 'react'
import styles from './Menu.module.css'

const categories = ['All', 'Biryani', 'Starters', 'Mains', 'Desserts', 'Beverages']

const menuItems = [
  { cat: 'Biryani', name: 'Hyderabadi Dum Biryani', desc: 'Our signature slow-cooked dum biryani with fragrant basmati, whole spices, and tender meat', tag: 'Signature' },
  { cat: 'Biryani', name: 'Chicken Biryani', desc: 'Succulent chicken marinated overnight in yoghurt and spices, layered with saffron rice', tag: 'Bestseller' },
  { cat: 'Biryani', name: 'Mutton Biryani', desc: 'Slow-cooked tender mutton with caramelised onions and aromatic whole spices', tag: 'Signature' },
  { cat: 'Biryani', name: 'Veg Dum Biryani', desc: 'Fresh seasonal vegetables and paneer layered with fragrant basmati and saffron', tag: 'Vegetarian' },
  { cat: 'Biryani', name: 'Prawns Biryani', desc: 'Coastal-style biryani with tiger prawns, coconut, and South Indian spices', tag: 'Seasonal' },
  { cat: 'Starters', name: 'Chicken 65', desc: 'Crispy deep-fried chicken tossed in South Indian spices and curry leaves', tag: 'Bestseller' },
  { cat: 'Starters', name: 'Paneer Tikka', desc: 'Tandoor-grilled cottage cheese marinated in yoghurt and spices', tag: 'Vegetarian' },
  { cat: 'Starters', name: 'Seekh Kebab', desc: 'Minced mutton with herbs and spices, grilled on skewers over charcoal', tag: 'Signature' },
  { cat: 'Starters', name: 'Veg Spring Rolls', desc: 'Crispy golden rolls stuffed with seasoned vegetables and glass noodles', tag: 'Vegan' },
  { cat: 'Mains', name: 'Butter Chicken', desc: 'Tender chicken in a rich tomato and cream gravy, mildly spiced', tag: '' },
  { cat: 'Mains', name: 'Mutton Rogan Josh', desc: 'Slow-cooked mutton in a bold Kashmiri spice gravy with whole aromatics', tag: 'Signature' },
  { cat: 'Mains', name: 'Dal Makhani', desc: 'Black lentils slow-cooked overnight with butter and cream', tag: 'Vegetarian' },
  { cat: 'Mains', name: 'Fish Curry', desc: 'Andhra-style spicy fish curry with tamarind, tomatoes and coconut', tag: 'Local Favourite' },
  { cat: 'Desserts', name: 'Double Ka Meetha', desc: 'Hyderabadi bread pudding soaked in sugar syrup, garnished with dry fruits and cream', tag: 'Signature' },
  { cat: 'Desserts', name: 'Qubani Ka Meetha', desc: 'Apricot halwa served with fresh cream — a Hyderabadi classic', tag: '' },
  { cat: 'Desserts', name: 'Gulab Jamun', desc: 'Soft milk dumplings soaked in rose-flavoured sugar syrup, served warm', tag: 'Bestseller' },
  { cat: 'Beverages', name: 'Roohafza Sharbat', desc: 'Chilled rose syrup drink with basil seeds and fresh mint', tag: 'House Special' },
  { cat: 'Beverages', name: 'Masala Chai', desc: 'Freshly brewed tea with ginger, cardamom, and whole spices', tag: '' },
]

const tagColors = {
  Signature: { background: '#FFF3E8', color: '#C84B11' },
  Bestseller: { background: '#FFF8E1', color: '#E65100' },
  Vegetarian: { background: '#E8F5E9', color: '#2E7D32' },
  Vegan: { background: '#E8F5E9', color: '#1B5E20' },
  Seasonal: { background: '#FFF8E1', color: '#F57F17' },
  'House Special': { background: '#FFF3E8', color: '#E85D04' },
  'Local Favourite': { background: '#FCE4EC', color: '#880E4F' },
}

export default function Menu() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? menuItems : menuItems.filter(m => m.cat === active)

  return (
    <section className={styles.menu} id="menu">
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <p className="section-label">Sample Menu</p>
            <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
              Famous for Our<br /><em style={{fontStyle:'italic', color:'var(--orange-vivid)'}}>Biryani & Beyond</em>
            </h2>
          </div>
          <p className={styles.headerNote}>
            All menus are fully customisable. This is a sample of our most loved dishes — we'll build yours from scratch.
          </p>
        </div>

        <div className={styles.tabs}>
          {categories.map(c => (
            <button
              key={c}
              className={`${styles.tab} ${active === c ? styles.tabActive : ''}`}
              onClick={() => setActive(c)}
            >
              {c === 'Biryani' ? '🍛 Biryani' : c}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map(item => (
            <div className={styles.item} key={item.name}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>{item.name}</span>
              </div>
              <p className={styles.itemDesc}>{item.desc}</p>
              {item.tag && (
                <span
                  className={styles.tag}
                  style={tagColors[item.tag] || { background: '#f5f5f5', color: '#555' }}
                >
                  {item.tag}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <p>Want a custom menu for your event?</p>
          <a href="#contact" className="btn-primary">
            <span>Request Custom Menu</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
