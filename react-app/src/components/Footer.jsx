export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="foot-logo">☁️ Cloudberry</div>
            <p style={{ color: '#B9B6D6', fontSize: 14, lineHeight: 1.7, maxWidth: 260 }}>
              Premium, safety-first toys designed to grow with your child's imagination.
            </p>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><a href="#">New Arrivals</a></li>
              <li><a href="#">Building &amp; Blocks</a></li>
              <li><a href="#">Ride-Ons</a></li>
              <li><a href="#">Plush &amp; Comfort</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Cloudberry</a></li>
              <li><a href="#">Safety Standards</a></li>
              <li><a href="#">Sustainability</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Shipping &amp; Returns</a></li>
              <li><a href="#">Size &amp; Age Guide</a></li>
              <li><a href="#">FAQs</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Cloudberry Kids. All rights reserved.</span>
          <span>Made with ☁️ for little dreamers.</span>
        </div>
      </div>
    </footer>
  );
}
