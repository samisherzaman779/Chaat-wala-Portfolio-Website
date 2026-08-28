import { BUSINESS } from "@/data/business";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <span className="brand" style={{ color: "var(--surface)" }}>
              <span className="dot" /> {BUSINESS.name}
            </span>
            <p style={{ fontSize: 14, color: "var(--muted)", maxWidth: 260, marginTop: 16, lineHeight: 1.6 }}>
              Fresh desi street chaat, made to order, every day.
            </p>
          </div>
          <div>
            <h5>Explore</h5>
            <ul>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#story">Story</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#reviews">Reviews</a></li>
            </ul>
          </div>
          <div>
            <h5>Visit</h5>
            <ul>
              <li><a href="#location">Location</a></li>
              <li><a href={BUSINESS.mapsUrl} target="_blank" rel="noopener">Directions</a></li>
              <li><a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phone}</a></li>
            </ul>
          </div>
          <div>
            <h5>Follow</h5>
            <ul>
              <li><a href={BUSINESS.instagramUrl} target="_blank" rel="noopener">Instagram</a></li>
              <li><a href={BUSINESS.facebookUrl} target="_blank" rel="noopener">Facebook</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</span>
          <span>Karachi, Pakistan</span>
        </div>
      </div>
    </footer>
  );
}
