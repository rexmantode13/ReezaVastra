import { useParams, Link } from 'react-router-dom'
import products, { categories } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function CategoryPage() {
  const { slug } = useParams()
  const cat = categories.find(c => c.slug === slug)
  const items = products.filter(p => p.category === slug)

  if (!cat) return (
    <div className="container section" style={{textAlign:'center'}}>
      <h2>Category not found.</h2>
      <Link to="/" className="btn-primary" style={{marginTop:'24px',display:'inline-flex'}}>Go Home</Link>
    </div>
  )

  return (
    <main>
      <section className="category-page-hero">
        <div className="container">
          <p style={{fontSize:'11px',letterSpacing:'0.15em',textTransform:'uppercase',color:'var(--accent)',marginBottom:'10px'}}>{cat.sub}</p>
          <h1>{cat.label}</h1>
          <p>{items.length} pieces in this collection</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Breadcrumb */}
          <div className="breadcrumb" style={{marginBottom:'40px'}}>
            <Link to="/">Home</Link>
            <span>›</span>
            <span>{cat.label}</span>
          </div>

          <div className="products-grid">
            {items.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
    </main>
  )
}
