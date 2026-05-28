import '../styles/about.css';

export default function About() {
  return (
    <>
      {/* Header with page title and description. */}
      <header className="page-header">
        <h1>About Catnip</h1>
        <p>Learn more about the Catnip mission.</p>
      </header>

      {/* About section. */}
      <div className="about-section">
        <section className="about-card">
          <h2>Our story</h2>
          <p>Catnip was founded in 2024 by a passionate cat lover with a dream of connecting wonderful cat breeds with loving homes across Sweden.</p>
          <p>We work with responsible breeders from around the world to offer healthy, well-socialized cats of the highest quality. Every cat sold through us comes with complete health information and breed history.</p>
          <p>Our mission is simple: to help you find your perfect cat and give it a loving home.</p>
        </section>

        {/* Contact info card. */}
        <section className="about-card">
          <h2>Contact us</h2>
          <address>
            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">👤</div>
              <span>Luca Kattson, Founder</span>
            </div>
            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">📧</div>
              <span>info@catnip.se</span>
            </div>
            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">📞</div>
              <span>070-123 45 67</span>
            </div>
            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">📍</div>
              <span>Kattgatan 42, 111 22 Stockholm</span>
            </div>
            <div className="contact-item">
              <div className="contact-icon" aria-hidden="true">🕐</div>
              <span>Mon–Fri: 09:00–18:00</span>
            </div>
          </address>
        </section>
      </div>
    </>
  );
}
