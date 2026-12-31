import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PublicHeader from '../Common/PublicHeader';
import Footer from '../Common/Footer';
import { ARTICLES } from '../../data/articles';

export default function GuidesPage() {
  useEffect(() => {
    document.title = 'Guides & Articles — Ekvaro';
  }, []);

  return (
    <div className="app-shell page-with-footer">
      <PublicHeader />
      <main className="page-content info-page">
        <Link to="/" className="back-link">← Back to home</Link>
        <section className="info-hero">
          <p className="eyebrow landing-eyebrow">Guides &amp; Articles</p>
          <h1 className="page-title">Practical advice for managing shared money</h1>
          <p className="page-description">
            Straightforward guides on splitting trip costs, roommate bills, rounding math,
            and settling group balances cleanly.
          </p>
        </section>

        <section className="guides-grid">
          {ARTICLES.map((article) => (
            <Link key={article.slug} to={`/guides/${article.slug}`} className="guide-card">
              <div className="guide-card-meta">
                <span className="guide-badge">{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <h2>{article.title}</h2>
              <p>{article.excerpt}</p>
              <span className="guide-read-link">Read article →</span>
            </Link>
          ))}
        </section>

        <section className="landing-cta-banner info-cta">
          <div>
            <p className="eyebrow landing-eyebrow">Put it into practice</p>
            <h2>Track your next trip or household budget in one clean ledger.</h2>
          </div>
          <div className="landing-hero-actions">
            <Link to="/signup" className="landing-btn-gold">Create free account →</Link>
            <Link to="/features" className="landing-btn-ghost">Explore features</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
