import { Link } from 'react-router-dom';
import PublicHeader from '../Common/PublicHeader';
import Footer from '../Common/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="app-shell page-with-footer">
      <PublicHeader />
      <main className="page-content legal-page">
        <Link to="/" className="back-link">← Back to home</Link>
        <article className="surface-card legal-card">
          <div className="legal-header">
            <p className="eyebrow">Legal</p>
            <h1 className="page-title">Privacy Policy</h1>
            <p className="legal-updated">Last updated: December 31, 2026</p>
          </div>

          <div className="legal-body">
            <section>
              <h2>1. Information We Collect</h2>
              <p>
                When you create an account, we store your email address, display name, and
                optional profile details. When you use the app, we store the groups you create
                or join, group memberships, expenses, participant splits, and recorded settlements.
              </p>
            </section>

            <section>
              <h2>2. How We Use Your Information</h2>
              <p>
                Your data is used solely to operate the expense-splitting service: authenticating
                your account, allowing group members to add you by email, calculating shared
                balances and settlements, and generating PDF reports inside your browser.
              </p>
            </section>

            <section>
              <h2>3. Data Storage &amp; Security</h2>
              <p>
                Account authentication and database storage are powered by Supabase (PostgreSQL)
                with Row Level Security (RLS) enabled so that groups, expenses, and settlements
                are accessible only to members of the respective group.
              </p>
            </section>

            <section>
              <h2>4. Sharing of Data</h2>
              <p>
                We do not sell or rent your personal information to third parties. Information
                about shared expenses and settlements is visible only to the other members of
                the groups you belong to.
              </p>
            </section>

            <section>
              <h2>5. Cookies &amp; Local Storage</h2>
              <p>
                Essential browser storage is used to keep you signed in across sessions. We do
                not use third-party advertising trackers.
              </p>
            </section>

            <section>
              <h2>6. Your Rights &amp; Contact</h2>
              <p>
                You can update your display name at any time from your Profile page. If you
                would like your account and personal data removed, contact us at{' '}
                <a href="mailto:hirnaxiv10@gmail.com">hirnaxiv10@gmail.com</a>.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
