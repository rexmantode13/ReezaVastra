import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import products, { categories } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

const IG = 'https://www.instagram.com/reeza_vastra/'

export default function ProductDetail() {
  const { id } = useParams()
  const { addItem } = useCart()
  const product = products.find(p => p.id === id)
  const [selectedSize, setSelectedSize] = useState(null)

  if (!product) return (
    <div className="container section" style={{textAlign:'center'}}>
      <h2>Product not found.</h2>
      <Link to="/" className="btn-primary" style={{marginTop:'24px',display:'inline-flex'}}>Go Home</Link>
    </div>
  )

  const cat = categories.find(c => c.slug === product.category)
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  const size = selectedSize || product.sizes?.[0] || 'Free Size'

  const handleOrder = () => {
    const msg = encodeURIComponent(`Hi! I'd like to order:\n• ${product.name}\n  Size: ${size}\n  Price: ₹${product.price.toLocaleString('en-IN')}\n\nPlease let me know availability. Thank you!`)
    window.open(IG, '_blank')
  }

  const handleAddCart = () => {
    addItem(product, size)
  }

  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = 'https://placehold.co/600x800/fdfbf9/5a4f4f?text=Image+Unavailable';
  }

  return (
    <main>
      <section className="product-detail">
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <Link to={`/category/${product.category}`}>{cat?.label}</Link>
            <span>›</span>
            <span style={{color:'var(--text)'}}>{product.name}</span>
          </nav>

          <div className="product-detail-grid">
            {/* Images */}
            <div className="product-detail-images">
              <div className="main-img">
                <img src={product.image} alt={product.name} onError={handleImgError} />
              </div>
              {product.image2 && (
                <img src={product.image2} alt={product.name + ' image 2'} style={{aspectRatio:'1',objectFit:'cover'}} onError={handleImgError} />
              )}
              {product.image3 && (
                <img src={product.image3} alt={product.name + ' image 3'} style={{aspectRatio:'1',objectFit:'cover'}} onError={handleImgError} />
              )}
              {product.image4 && (
                <img src={product.image4} alt={product.name + ' image 4'} style={{aspectRatio:'1',objectFit:'cover'}} onError={handleImgError} />
              )}
              {product.image5 && (
                <img src={product.image5} alt={product.name + ' image 5'} style={{aspectRatio:'1',objectFit:'cover'}} onError={handleImgError} />
              )}
              {product.image6 && (
                <img src={product.image6} alt={product.name + ' image 6'} style={{aspectRatio:'1',objectFit:'cover'}} onError={handleImgError} />
              )}
              {!product.image2 && product.image.includes('pexels') && (
                <>
                  <img src={product.image.replace('h=800','h=500')} alt={product.name + ' detail'} style={{aspectRatio:'1',objectFit:'cover'}} onError={handleImgError} />
                  <img src={product.image.replace('w=600','w=500').replace('h=800','h=500')} alt={product.name + ' detail 2'} style={{aspectRatio:'1',objectFit:'cover'}} onError={handleImgError} />
                </>
              )}
            </div>

            {/* Info */}
            <div className="product-detail-info animate-fade">
              {product.badge && <p className="product-detail-tag">{product.badge}</p>}
              <h1 className="product-detail-name">{product.name}</h1>
              <p className="product-detail-price">₹{product.price.toLocaleString('en-IN')}</p>
              <p className="product-detail-desc">{product.desc}</p>

              <div className="product-detail-meta">
                <div className="product-detail-meta-row">
                  <span className="product-detail-meta-label">Fabric</span>
                  <span className="product-detail-meta-val">{product.fabric}</span>
                </div>
                <div className="product-detail-meta-row">
                  <span className="product-detail-meta-label">Colors</span>
                  <span className="product-detail-meta-val">{product.colors}</span>
                </div>
              </div>

              {product.sizes && product.sizes.length > 1 && (
                <>
                  <p style={{fontSize:'11px',letterSpacing:'0.1em',textTransform:'uppercase',color:'var(--text-muted)',marginBottom:'10px'}}>Select Size</p>
                  <div className="size-chips">
                    {product.sizes.map(s => (
                      <button key={s} className={`size-chip${size === s ? ' active' : ''}`} onClick={() => setSelectedSize(s)}>{s}</button>
                    ))}
                  </div>
                </>
              )}

              <div className="cart-add-row">
                <button className="btn-outline" onClick={handleAddCart} id={`detail-add-${product.id}`}>
                  Add to Bag
                </button>
              </div>

              <button className="btn-instagram" onClick={handleOrder} id={`order-ig-${product.id}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                Order via Instagram
              </button>

              <p style={{fontSize:'12px',color:'var(--text-muted)',marginTop:'14px',lineHeight:'1.8'}}>
                Click to open our Instagram — DM us with the product name and size to place your order. We respond within hours!
              </p>
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div style={{marginTop:'80px'}}>
              <div className="section-header">
                <h2>You May Also Like</h2>
                <div className="section-divider" />
              </div>
              <div className="products-grid">
                {related.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
