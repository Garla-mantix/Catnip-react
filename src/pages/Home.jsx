import { Link } from 'react-router-dom';
import '../styles/home.css';

export default function Home() {
  return (
    <>
      {/*  Hero Section. */}
      <section className="hero">
        <h1><span>Catnip</span></h1>
        <p className="hero-slogan">We're crazy about cats</p>
        <p>Explore our selection of breeds from around the world and find your new best friend.</p>
        <Link
          to="/cats"
          className="btn btn-primary"
          onClick={() => window.scrollTo(0, 0)}
        >
          Explore our cats
        </Link>
      </section>

      {/* Feature Cards. */}
      <section className="features">
        <article className="feature-card">
          <div className="feature-icon" aria-hidden="true">🐱</div>
          <h2>Wide selection</h2>
          <p>We offer a wide selection of cat breeds from around the world, all with unique personalities.</p>
        </article>
        <article className="feature-card">
          <div className="feature-icon" aria-hidden="true">🚚</div>
          <h2>Fast delivery</h2>
          <p>Your new cat is delivered safely and securely straight to your door.</p>
        </article>
        <article className="feature-card">
          <div className="feature-icon" aria-hidden="true">💛</div>
          <h2>Happy-cat guarantee</h2>
          <p>We guarantee that both you and your new cat will be happy with your new life together.</p>
        </article>
      </section>
    </>
  );
}
