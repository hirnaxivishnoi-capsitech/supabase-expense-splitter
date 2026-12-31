import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PublicHeader from '../Common/PublicHeader';
import Footer from '../Common/Footer';

export default function HowItWorksPage() {
  useEffect(() => {
    document.title = 'How It Works — Ekvaro';
  }, []);

  return (
    <div className="app-shell page-with-footer">
      <PublicHeader />
      <main className="page-content info-page">
        <Link to="/" className="back-link">← Back to home</Link>
        <section className="info-hero">
          <p className="eyebrow landing-eyebrow">Guide</p>
          <h1 className="page-title">How shared expense splitting works</h1>
          <p className="page-description">
            From setting up a group to exporting your final settled PDF statement, here is
            the complete workflow.
          </p>
        </section>

        <section className="info-steps-stack">
          <article className="surface-card info-step-card">
            <span className="landing-step-num">Step 01</span>
            <h2>Create your group ledger</h2>
            <p>
              Sign in and create a group for your trip, flat, team lunch, or event. You are
              automatically added as the group creator and can rename, archive, or restore
              the group at any time.
            </p>
          </article>

          <article className="surface-card info-step-card">
            <span className="landing-step-num">Step 02</span>
            <h2>Invite members by email</h2>
            <p>
              Add registered users to the group using their account email address. Only
              members inside the group can view expenses, balances, and settlements.
            </p>
          </article>

          <article className="surface-card info-step-card">
            <span className="landing-step-num">Step 03</span>
            <h2>Log shared expenses</h2>
            <p>
              Enter what the expense was for, the total amount, who paid, and check which
              members share the cost. The ledger divides the amount accurately to the last
              cent and recalculates balances instantly.
            </p>
          </article>

          <article className="surface-card info-step-card">
            <span className="landing-step-num">Step 04</span>
            <h2>Review suggested settlements &amp; mark paid</h2>
            <p>
              The simplified settlement list shows the minimum transfers needed to square up.
              After paying each other outside the app, click &ldquo;Mark settled&rdquo; to
              record the repayment and keep the history clean.
            </p>
          </article>

          <article className="surface-card info-step-card">
            <span className="landing-step-num">Step 05</span>
            <h2>Download PDF &amp; archive</h2>
            <p>
              Once everyone is settled at 0.00, preview or download the PDF statement for your
              records. Archive the group to lock it as a read-only record.
            </p>
          </article>
        </section>

        <section className="landing-cta-banner info-cta">
          <div>
            <p className="eyebrow landing-eyebrow">Ready to try it?</p>
            <h2>Keep every trip and monthly bill transparent.</h2>
          </div>
          <div className="landing-hero-actions">
            <Link to="/signup" className="landing-btn-gold">Create free account →</Link>
            <Link to="/faq" className="landing-btn-ghost">Read FAQ</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
