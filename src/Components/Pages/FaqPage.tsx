import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PublicHeader from '../Common/PublicHeader';
import Footer, { CONTACT_EMAIL } from '../Common/Footer';

const FAQS = [
  {
    q: 'Is this app free to use?',
    a: 'Yes. Creating an account, making groups, tracking expenses, recording settlements, and exporting PDF statements are completely free.',
  },
  {
    q: 'Does this app transfer real money or link to my bank?',
    a: 'No. It is purely an expense-tracking and balance-calculation ledger. You pay each other using your preferred app (UPI, bank transfer, cash, etc.) and then click "Mark settled" to update the balance.',
  },
  {
    q: 'How are uneven splits like 100 ÷ 3 calculated?',
    a: 'All splits are computed in integer cents. Any remaining cents are distributed (+0.01 each) across the first participants so the total owed always matches the exact expense amount with zero rounding drift.',
  },
  {
    q: 'Can I log an expense that someone else paid for?',
    a: 'Yes. Any member of an active group can record an expense paid by any other member of that same group using the "Paid by" selector.',
  },
  {
    q: 'What happens if I mark a settlement as paid by mistake?',
    a: 'The person who recorded that settlement can click "Undo" in the Settlement history list (as long as the group is not archived) to remove it and restore the previous balance.',
  },
  {
    q: 'Who can rename, archive, or restore a group?',
    a: 'Only the creator of a group has permission to rename, archive, or restore it. This is enforced both in the interface and by database Row Level Security policies.',
  },
  {
    q: 'Can members add expenses while a group is archived?',
    a: 'No. Archived groups are locked as read-only at both the UI and database levels. Past expenses, settlements, and PDF reports remain viewable anytime.',
  },
  {
    q: 'Who can see my group data?',
    a: 'Only the authenticated members belonging to that group. Supabase Row Level Security prevents unauthorized access to groups you do not belong to.',
  },
];

export default function FaqPage() {
  useEffect(() => {
    document.title = 'FAQ — Ekvaro';
  }, []);

  return (
    <div className="app-shell page-with-footer">
      <PublicHeader />
      <main className="page-content info-page">
        <Link to="/" className="back-link">← Back to home</Link>
        <section className="info-hero">
          <p className="eyebrow landing-eyebrow">FAQ</p>
          <h1 className="page-title">Frequently asked questions</h1>
          <p className="page-description">
            Clear answers about splits, settlements, privacy, and managing your groups.
          </p>
        </section>

        <section className="landing-faq-grid info-grid">
          {FAQS.map((item) => (
            <div key={item.q} className="landing-faq-item">
              <strong>{item.q}</strong>
              <p>{item.a}</p>
            </div>
          ))}
        </section>

        <section className="landing-cta-banner info-cta">
          <div>
            <p className="eyebrow landing-eyebrow">Still have a question?</p>
            <h2>Reach out directly and we&rsquo;ll be happy to help.</h2>
          </div>
          <div className="landing-hero-actions">
            <a href={`mailto:${CONTACT_EMAIL}`} className="landing-btn-gold">Email support →</a>
            <Link to="/signup" className="landing-btn-ghost">Create account</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
