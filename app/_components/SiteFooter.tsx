export default function SiteFooter() {
  return (
    <footer aria-label="Chris Marvel Davis site footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-brand-name">Chris <span>Marvel</span></div>
            <p className="footer-brand-tagline">
              Chris Marvel Davis. Human performance strategist, keynote speaker and author. Ideas that move the conversation forward.
            </p>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/chrismarvel" target="_blank" rel="noopener noreferrer" aria-label="Chris Marvel on LinkedIn">in</a>
              <a href="https://www.instagram.com/chrismarvel/" target="_blank" rel="noopener noreferrer" aria-label="Chris Marvel on Instagram">ig</a>
              <a href="https://youtu.be/AAAURVaEE48?si=4LKNwd9qRLYzhkNp" target="_blank" rel="noopener noreferrer" aria-label="Chris Marvel speaker reel on YouTube">yt</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Who Chris Serves</h4>
            <ul>
              <li><a href="/corporate">Corporate &amp; Enterprise</a></li>
              <li><a href="/education">Education</a></li>
              <li><a href="/sports">Sports &amp; Athletics</a></li>
              <li><a href="/media">Media &amp; Partnerships</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><a href="/about">About Chris</a></li>
              <li><a href="/#keynotes">Signature Keynotes</a></li>
              <li><a href="/book">Books</a></li>
              <li><a href="/downloads/chris-marvel-enterprise-one-sheet.pdf" target="_blank" rel="noopener">Enterprise One-Sheet (PDF)</a></li>
              <li><a href="/downloads/chris-marvel-talent-portfolio.pdf" target="_blank" rel="noopener">Talent Portfolio (PDF)</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Booking</h4>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">&#9993;</span>
              <a href="mailto:booking@chrismarvelspeaks.com">booking@chrismarvelspeaks.com</a>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">&#9679;</span>
              <span>Atlanta, GA &bull; Cleveland, OH</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; 2026 Chris Marvel Davis. All rights reserved. | <strong>Human Performance Strategist</strong> &bull; <strong>Keynote Speaker</strong> &bull; <strong>Author</strong>
        </div>
      </div>
    </footer>
  )
}
