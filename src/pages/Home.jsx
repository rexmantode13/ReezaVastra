import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import products, { categories } from '../data/products'
import ProductCard from '../components/ProductCard'

// Local images (The user MUST place the uploaded images in the public folder with these exact names)
const HERO_IMAGES = [
  '/hero-1.png',
  '/hero-2.png',
  '/hero-3.png'
]

// Remote image placeholder for the owner's photo (guarantees no Vercel errors)
const ABOUT_IMG = '/about-founder.jpeg?v=2'

const IGIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
)

export default function Home() {
  const navigate = useNavigate()
  const featured = products.filter(p => p.badge === 'Bestseller').slice(0, 4)
  const [currentHeroIdx, setCurrentHeroIdx] = useState(0)

  // Rotate hero images every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIdx(prev => (prev + 1) % HERO_IMAGES.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <main>

      {/* ── HERO — IMAGE SLIDESHOW ── */}
      <section className="hero-video-section">
        {HERO_IMAGES.map((imgSrc, idx) => (
          <img
            key={imgSrc}
            src={imgSrc}
            alt={`Hero Slide ${idx + 1}`}
            className={`hero-slide-img ${idx === currentHeroIdx ? 'active' : ''}`}
            onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/1200x800/fdfbf9/5a4f4f?text=Reeza+Vastra'; }}
          />
        ))}
        <div className="hero-overlay" />
        <div className="hero-center-content animate-fade">
          <Link to="/category/kurta-set" className="hero-shop-btn" style={{ marginLeft: '4px' }}>Explore Collection</Link>
        </div>
      </section>

      {/* ── CATEGORIES — compact minimal row ── */}
      <section id="collections" className="section" style={{ paddingTop: '56px', paddingBottom: '56px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '28px' }}>
            <h2 style={{ fontSize: 'clamp(22px, 3vw, 34px)' }}>Collections</h2>
            <p style={{ fontSize: '13px' }}>Explore every style we curate for you</p>
            <div className="section-divider" />
          </div>
          <div className="cat-minimal-grid">
            {categories.map(cat => (
              <div
                key={cat.slug}
                className="cat-minimal-tile"
                onClick={() => navigate(`/category/${cat.slug}`)}
                id={`cat-${cat.slug}`}
              >
                <div className="cat-minimal-img">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    loading="lazy"
                    onError={e => { 
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = `https://placehold.co/600x800/fdfbf9/5a4f4f?text=Image+Unavailable`;
                    }}
                  />
                  <div className="cat-minimal-overlay" />
                </div>
                <p className="cat-minimal-label">{cat.label}</p>
                <p className="cat-minimal-sub">{cat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BESTSELLERS ── */}
      <section className="section" style={{ background: 'var(--bg-secondary)', paddingTop: '56px', paddingBottom: '56px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '32px' }}>
            <h2>Bestsellers</h2>
            <p>Pieces our customers love the most</p>
            <div className="section-divider" />
          </div>
          <div className="products-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/category/short-kurti" className="btn-outline">View All Kurtis</Link>
          </div>
        </div>
      </section>

      {/* ── INSTAGRAM STRIP ── */}
      <section className="ig-strip">
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="ig-strip-quote serif">"Where tradition meets contemporary elegance"</p>
          <p className="ig-strip-brand">— Reeza Vastra</p>
          <a
            href="https://www.instagram.com/reeza_vastra/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline ig-strip-btn"
          >
            <IGIcon /> Follow @reeza_vastra
          </a>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="section about-section" id="about">
        <div className="container">
          <div className="about-inner">
            <div className="about-img">
              <img
                src={ABOUT_IMG}
                alt="About Reeza Vastra"
                onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/600x800/fdfbf9/5a4f4f?text=About+Us'; }}
              />
            </div>
            <div className="about-text-col">
              <p className="about-tag">Our Story</p>
              <h2 className="about-title">Crafted with Love,<br />Worn with Pride</h2>
              <p className="about-text">
                Reeza Vastra was born from a deep love of Indian textiles and a desire to make authentic handcrafted ethnic wear accessible to every woman. Every piece in our collection is thoughtfully designed, inspired by the rich craft traditions of India.
              </p>
              <p className="about-text">
                From delicate chikankari kurtis to elegant kurta sets and artisan home décor — we believe beauty lies in the details. Our fabrics are carefully sourced, and our garments are crafted to be worn, loved, and passed down.
              </p>
              <p className="about-text">
                We operate through Instagram, keeping things personal and intimate. DM us to place your order, ask questions, or share how you styled your Reeza Vastra piece!
              </p>
              <a
                href="https://www.instagram.com/reeza_vastra/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ display: 'inline-flex', gap: '8px', marginTop: '8px' }}
              >
                Connect on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS (STORYBOARD) ── */}
      <section className="section how-it-works-section" style={{ backgroundColor: '#fdfbf9', paddingTop: '60px', paddingBottom: '80px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '48px', textAlign: 'center' }}>
            <h2 style={{ fontSize: 'clamp(22px, 3vw, 34px)' }}>How to Order</h2>
            <div className="section-divider" style={{ margin: '16px auto' }} />
          </div>

          <div className="process-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '40px',
            textAlign: 'center'
          }}>
            {/* Step 1 */}
            <div className="process-step">
              <div className="icon-wrapper" style={{
                margin: '0 auto 20px', width: '70px', height: '70px',
                borderRadius: '50%', backgroundColor: '#f5efef',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5a4f4f" strokeWidth="1.5">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                  <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
              </div>
              <h3 style={{ fontSize: '18px', marginBottom: '8px', fontWeight: '500' }}>1. Choose Product</h3>
              <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}>Browse our collections and select the outfit you love.</p>
            </div>

            {/* Step 2 */}
            <div className="process-step">
              <div className="icon-wrapper" style={{
                margin: '0 auto 20px', width: '70px', height: '70px',
                borderRadius: '50%', backgroundColor: '#f5efef',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5a4f4f" strokeWidth="1.5">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </div>
              <h3 style={{ fontSize: '18px', marginBottom: '8px', fontWeight: '500' }}>2. DM Us</h3>
              <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}>Send us a direct message on Instagram to get started.</p>
            </div>

            {/* Step 3 */}
            <div className="process-step">
              <div className="icon-wrapper" style={{
                margin: '0 auto 20px', width: '70px', height: '70px',
                borderRadius: '50%', backgroundColor: '#f5efef',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5a4f4f" strokeWidth="1.5">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
              </div>
              <h3 style={{ fontSize: '18px', marginBottom: '8px', fontWeight: '500' }}>3. Ask Queries</h3>
              <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}>Tell us the product you want and ask any Questions with other queries.</p>
            </div>

            {/* Step 4 */}
            <div className="process-step">
              <div className="icon-wrapper" style={{
                margin: '0 auto 20px', width: '70px', height: '70px',
                borderRadius: '50%', backgroundColor: '#f5efef',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5a4f4f" strokeWidth="1.5">
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
              </div>
              <h3 style={{ fontSize: '18px', marginBottom: '8px', fontWeight: '500' }}>4. Safe Delivery</h3>
              <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}>We will securely deliver your selected product right to you.</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}
