import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PublicHeader from '../Common/PublicHeader';
import Footer from '../Common/Footer';

export default function FeaturesPage() {
  useEffect(() => {
    document.title = 'Features — Ekvaro';
  }, []);

  return (
    <div className="app-shell page-with-footer">
      <PublicHeader />
      <main className="page-content info-page">
        <Link to="/" className="back-link">← Back to home</Link>
        <section className="info-hero">
          <p className="eyebrow landing-eyebrow">Features</p>
          <h1 className="page-title">Built for exact, stress-free group accounting</h1>
          <p className="page-description">
            Every feature is designed to keep shared costs transparent, balanced to the cent,
            and easy to review anytime.
          </p>
        </section>

        <section className="landing-features info-grid">
          <div className="landing-feature-card">
            <span className="landing-feature-index">01</span>
            <h3>Exact cent-level splitting</h3>
            <p>
              Dividing uneven bills like 100 across 3 people no longer leaves a missing cent.
              Amounts are calculated in integer cents so participant shares always add up to
              the exact bill total.
            </p>
          </div>
          <div className="landing-feature-card">
            <span className="landing-feature-index">02</span>
            <h3>Simplified settlement plans</h3>
            <p>
              Instead of messy back-and-forth transfers, the ledger automatically computes the
              fewest payments needed to bring everyone back to zero.
            </p>
          </div>
          <div className="landing-feature-card">
            <span className="landing-feature-index">03</span>
            <h3>Recorded settlements &amp; history</h3>
            <p>
              Click &ldquo;Mark settled&rdquo; once someone pays you back. Every recorded payment
              is saved with its date, updates group balances immediately, and can be undone by
              the person who logged it on active groups.
            </p>
          </div>
          <div className="landing-feature-card">
            <span className="landing-feature-index">04</span>
            <h3>Executive PDF statements</h3>
            <p>
              Preview and download polished Navy &amp; Gold PDF reports containing expenses,
              members, individual splits, balances, and suggested settlements.
            </p>
          </div>
          <div className="landing-feature-card">
            <span className="landing-feature-index">05</span>
            <h3>Group archive &amp; creator controls</h3>
            <p>
              Group creators can rename, archive, or restore groups. Archived groups preserve
              full history in read-only mode so no accidental edits happen after a trip ends.
            </p>
          </div>
          <div className="landing-feature-card">
            <span className="landing-feature-index">06</span>
            <h3>Database-level security</h3>
            <p>
              Backed by PostgreSQL Row Level Security (RLS), ensuring only verified members
              of a group can view its expenses, members, and settlements.
            </p>
          </div>
        </section>

        <section className="landing-cta-banner info-cta">
          <div>
            <p className="eyebrow landing-eyebrow">Get started</p>
            <h2>Start your first group ledger in under a minute.</h2>
          </div>
          <div className="landing-hero-actions">
            <Link to="/signup" className="landing-btn-gold">Create free account →</Link>
            <Link to="/how-it-works" className="landing-btn-ghost">See how it works</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
