import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import PublicHeader from '../Common/PublicHeader';
import Footer, { CONTACT_EMAIL } from '../Common/Footer';

export default function LandingPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="empty-state" style={{ margin: '80px auto', maxWidth: 420 }}>
        <p>Loading…</p>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="landing-page">
      <PublicHeader />

      <section className="landing-hero">
        <div className="landing-hero-inner">
          <div className="landing-hero-copy">
            <p className="eyebrow landing-eyebrow">Shared Expense Ledger</p>
            <h1>Track every shared expense with clarity and precision.</h1>
            <p className="landing-subtitle">
              Organize trips, roommates, and team costs in one structured ledger.
              Exact cent-level splits, real-time balances, one-click settlements, and PDF statements.
            </p>
            <div className="landing-hero-actions">
              <Link to="/signup" className="landing-btn-gold">Create free account →</Link>
              <Link to="/login" className="landing-btn-ghost">Sign in to ledger</Link>
            </div>
          </div>

          <div className="landing-preview" aria-label="Sample group ledger summary">
            <div className="landing-preview-head">
              <span>SAMPLE LEDGER · GOA TRIP</span>
              <span className="landing-preview-badge">Balanced</span>
            </div>
            <div className="landing-preview-row">
              <div>
                <strong>Villa booking</strong>
                <small>Paid by Aarav · Split 3 ways</small>
              </div>
              <span className="tabular-num">9,000.00</span>
            </div>
            <div className="landing-preview-row">
              <div>
                <strong>Airport cabs</strong>
                <small>Paid by Meera · Split 3 ways</small>
              </div>
              <span className="tabular-num">1,500.00</span>
            </div>
            <div className="landing-preview-row">
              <div>
                <strong>Dinner by the beach</strong>
                <small>Paid by Rohan · Split 3 ways</small>
              </div>
              <span className="tabular-num">2,400.00</span>
            </div>
            <div className="landing-preview-footer">
              <span>Suggested settlement</span>
              <strong className="tabular-num">Meera pays Aarav · 2,800.00</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="landing-metrics-bar" aria-label="Highlights">
        <div className="landing-metrics-inner">
          <div>
            <strong>0.00</strong>
            <span>Rounding drift across splits</span>
          </div>
          <div>
            <strong>RLS</strong>
            <span>Row-level database security</span>
          </div>
          <div>
            <strong>PDF</strong>
            <span>Instant group statements</span>
          </div>
          <div>
            <strong>Free</strong>
            <span>No ads or hidden fees</span>
          </div>
        </div>
      </section>

      <main className="landing-main">
        <section id="features" className="landing-section">
          <div className="landing-section-head">
            <p className="eyebrow">Built for accuracy</p>
            <h2>Everything you need to keep shared accounts clean</h2>
          </div>
          <div className="landing-features">
            <div className="landing-feature-card">
              <span className="landing-feature-index">01</span>
              <h3>Exact cent-level splits</h3>
              <p>
                No missing pennies or rounding drift. Every expense divides in integer cents
                so participant totals always match the bill exactly.
              </p>
            </div>
            <div className="landing-feature-card">
              <span className="landing-feature-index">02</span>
              <h3>Recorded settlements</h3>
              <p>
                Mark suggested repayments as settled with one click, keep full payment history,
                and undo mistakes anytime while a group is active.
              </p>
            </div>
            <div className="landing-feature-card">
              <span className="landing-feature-index">03</span>
              <h3>Executive PDF statements</h3>
              <p>
                Preview and download clean Navy &amp; Gold PDF reports covering expenses, members,
                balances, and settlements whenever you close out a trip.
              </p>
            </div>
            <div className="landing-feature-card">
              <span className="landing-feature-index">04</span>
              <h3>Group archive &amp; control</h3>
              <p>
                Group creators can rename, archive, or restore groups. Archived ledgers stay
                read-only and protected at the database level.
              </p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="landing-how">
          <div className="landing-section-head">
            <p className="eyebrow">How it works</p>
            <h2>Three steps to zero confusion</h2>
          </div>
          <div className="landing-steps">
            <div className="landing-step">
              <span className="landing-step-num">01</span>
              <strong>Create a group</strong>
              <p>Start a dedicated ledger for a trip, flat, or team event and add registered members by email.</p>
            </div>
            <div className="landing-step">
              <span className="landing-step-num">02</span>
              <strong>Log expenses as they happen</strong>
              <p>Record who paid, the total amount, and exactly which members share each cost.</p>
            </div>
            <div className="landing-step">
              <span className="landing-step-num">03</span>
              <strong>Settle up &amp; export</strong>
              <p>Follow the simplified repayment plan, mark payments settled, and download your final PDF statement.</p>
            </div>
          </div>
        </section>

        <section className="landing-section">
          <div className="landing-section-head">
            <p className="eyebrow">Use cases</p>
            <h2>Made for every kind of shared spending</h2>
          </div>
          <div className="landing-usecases">
            <div className="landing-usecase-card">
              <strong>Trips &amp; Vacations</strong>
              <p>Keep hotels, cabs, flights, and dinners organized across friends from day one to checkout.</p>
            </div>
            <div className="landing-usecase-card">
              <strong>Roommates &amp; Flats</strong>
              <p>Track rent, groceries, utilities, and Wi-Fi each month without messy spreadsheets.</p>
            </div>
            <div className="landing-usecase-card">
              <strong>Team &amp; Office Lunches</strong>
              <p>Rotate who pays for coffee or lunch and settle up cleanly at the end of the week.</p>
            </div>
            <div className="landing-usecase-card">
              <strong>Events &amp; Celebrations</strong>
              <p>Coordinate gifts, decorations, and group bookings with transparent balances for everyone.</p>
            </div>
          </div>
        </section>

        <section id="faq" className="landing-section">
          <div className="landing-section-head">
            <p className="eyebrow">FAQ</p>
            <h2>Common questions</h2>
          </div>
          <div className="landing-faq-grid">
            <div className="landing-faq-item">
              <strong>Does this app transfer real money?</strong>
              <p>No. It is a shared ledger that tracks expenses and calculates who owes whom. You pay each other using your preferred app and click &ldquo;Mark settled&rdquo;.</p>
            </div>
            <div className="landing-faq-item">
              <strong>How are uneven splits handled?</strong>
              <p>Splits are calculated in integer cents, and any leftover cents are distributed so the total owed always equals the exact expense amount.</p>
            </div>
            <div className="landing-faq-item">
              <strong>Who can see my group expenses?</strong>
              <p>Only members added to that group. Supabase Row Level Security blocks unauthorized access at the database level.</p>
            </div>
            <div className="landing-faq-item">
              <strong>Who can rename or archive a group?</strong>
              <p>Only the creator of the group can rename, archive, or restore it. Archived groups remain readable for history and PDF exports.</p>
            </div>
          </div>
        </section>

        <section className="landing-cta-banner">
          <div>
            <p className="eyebrow landing-eyebrow">Ready to start?</p>
            <h2>Bring order to your shared expenses today.</h2>
            <p>Create your free account in seconds and start your first group ledger.</p>
          </div>
          <div className="landing-hero-actions">
            <Link to="/signup" className="landing-btn-gold">Create free account →</Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="landing-btn-ghost">Contact us</a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
