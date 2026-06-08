import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const navigate = useNavigate()
  const { addItem } = useCart()

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product.id}`)} id={`product-${product.id}`}>
      <div className="product-card-image">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={e => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = `https://placehold.co/600x800/fdfbf9/5a4f4f?text=Image+Unavailable`
          }}
        />
        {product.badge && <span className="product-card-badge">{product.badge}</span>}
        <div className="product-card-actions" onClick={e => e.stopPropagation()}>
          <button
            className="btn-outline"
            style={{fontSize:'11px',padding:'8px 16px'}}
            onClick={() => { addItem(product, product.sizes?.[0] || 'Free Size') }}
            id={`add-cart-${product.id}`}
          >
            Add to Bag
          </button>
          <button
            className="btn-primary"
            style={{fontSize:'11px',padding:'8px 16px'}}
            onClick={() => navigate(`/product/${product.id}`)}
          >
            View
          </button>
        </div>
      </div>
      <div className="product-card-body">
        <div className="product-card-name">{product.name}</div>
        <div className="product-card-price">₹{product.price.toLocaleString('en-IN')}</div>
        <div className="product-card-sub">{product.fabric}</div>
      </div>
    </div>
  )
}
