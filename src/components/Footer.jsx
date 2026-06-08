import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-name">REEZA VASTRA</div>
            <p>Crafted with care, worn with pride. Bringing you the finest Indian ethnic wear — from everyday kurtis to festive sets and beautiful home accents.</p>
            <div className="footer-socials">
              <a href="https://www.instagram.com/reeza_vastra/" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Collections</h4>
            <ul>
              <li><Link to="/category/short-kurti">Short Ladies Kurti</Link></li>
              <li><Link to="/category/kurti-pant">Kurti with Pant</Link></li>
              <li><Link to="/category/coords-set">Co-ords Set</Link></li>
              <li><Link to="/category/kurta-set">Kurta Set</Link></li>
              <li><Link to="/category/cushion-cover">Cushion & Cover</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <li>
                <a href="https://wa.me/917974696307" target="_blank" rel="noopener noreferrer" className="contact-link contact-wa">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.031 0C5.385 0 .004 5.384.004 12.03c0 2.128.554 4.2 1.606 6.03L.044 24l6.084-1.597c1.782.956 3.791 1.46 5.895 1.46h.008c6.645 0 12.025-5.385 12.025-12.032C24.056 5.222 18.677 0 12.031 0zm.008 21.84c-1.802 0-3.567-.484-5.112-1.4l-.367-.218-3.8.997.998-3.705-.24-.381c-1.002-1.593-1.53-3.435-1.53-5.342 0-5.525 4.502-10.027 10.033-10.027 5.527 0 10.028 4.502 10.028 10.027s-4.501 10.027-10.028 10.027zm5.516-7.534c-.302-.152-1.789-.884-2.065-.986-.277-.102-.478-.152-.679.152-.202.304-.78 1.003-.956 1.206-.176.203-.353.228-.654.076-.303-.152-1.278-.471-2.435-1.503-.901-.803-1.507-1.796-1.684-2.1-.176-.304-.019-.469.133-.621.137-.137.303-.355.454-.533.152-.178.203-.304.303-.507.101-.203.051-.38-.025-.533-.076-.152-.679-1.637-.931-2.242-.246-.59-.496-.51-.679-.519-.175-.01-.377-.01-.578-.01-.202 0-.53.076-.807.38-.277.304-1.059 1.036-1.059 2.526 0 1.49 1.084 2.932 1.235 3.135.152.203 2.137 3.262 5.176 4.571 2.527 1.088 3.018 1.054 3.568.99 1.222-.143 2.532-1.018 2.884-1.996.352-.979.352-1.819.246-1.996-.105-.178-.381-.28-.683-.432z" />
                  </svg>
                  +91 7974696307
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/reeza_vastra/" target="_blank" rel="noopener noreferrer" className="contact-link contact-ig">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  @reeza_vastra
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Reeza Vastra. All rights reserved.</span>
          <span>Made with ♥ in India</span>
        </div>
      </div>
    </footer>
  )
}
