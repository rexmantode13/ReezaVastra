import { useCart } from '../context/CartContext'

const IG_URL = 'https://www.instagram.com/reeza_vastra/'

function buildIgMessage(items) {
  const lines = items.map(i => `• ${i.name} (Size: ${i.size}, Qty: ${i.qty}) — ₹${(i.price * i.qty).toLocaleString('en-IN')}`)
  return encodeURIComponent(`Hi Reeza Vastra! I'd like to order:\n${lines.join('\n')}\n\nTotal: ₹${items.reduce((s,i)=>s+i.price*i.qty,0).toLocaleString('en-IN')}`)
}

export default function CartDrawer() {
  const { items, removeItem, updateQty, total, open, setOpen, clearCart } = useCart()

  const handleOrder = () => {
    window.open(IG_URL, '_blank')
  }

  return (
    <>
      <div className={`cart-overlay${open ? ' open' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`cart-drawer${open ? ' open' : ''}`} id="cart-drawer">
        <div className="cart-header">
          <h2 className="serif">Your Bag ({items.length})</h2>
          <button className="cart-close" onClick={() => setOpen(false)} aria-label="Close cart">✕</button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
              <p>Your bag is empty.</p>
              <p style={{fontSize:'13px',marginTop:'8px'}}>Add some beautiful pieces!</p>
            </div>
          ) : items.map(item => (
            <div className="cart-item" key={item.key}>
              <img className="cart-item-img" src={item.image} alt={item.name} onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/600x800/fdfbf9/5a4f4f?text=Unavailable'; }} />
              <div>
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-meta">Size: {item.size}</div>
                <div className="cart-item-price">₹{(item.price * item.qty).toLocaleString('en-IN')}</div>
                <div className="cart-item-qty">
                  <button className="qty-btn" onClick={() => updateQty(item.key, item.qty - 1)}>−</button>
                  <span style={{fontSize:'14px',minWidth:'20px',textAlign:'center'}}>{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(item.key, item.qty + 1)}>+</button>
                </div>
              </div>
              <button className="cart-remove" onClick={() => removeItem(item.key)} aria-label="Remove">✕</button>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span style={{fontSize:'13px',letterSpacing:'0.06em',textTransform:'uppercase'}}>Total</span>
              <span className="cart-total-amt">₹{total.toLocaleString('en-IN')}</span>
            </div>
            <button className="btn-instagram" onClick={handleOrder} id="order-instagram-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              Order via Instagram
            </button>
            <button onClick={clearCart} style={{width:'100%',marginTop:'10px',fontSize:'12px',color:'var(--text-muted)',letterSpacing:'0.06em',textTransform:'uppercase',padding:'8px'}}>
              Clear Bag
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
