import { Link } from 'react-router-dom';
import PublicHeader from '../Common/PublicHeader';
import Footer from '../Common/Footer';

export default function TermsOfService() {
  return (
    <div className="app-shell page-with-footer">
      <PublicHeader />
      <main className="page-content legal-page">
        <Link to="/" className="back-link">← Back to home</Link>
        <article className="surface-card legal-card">
          <div className="legal-header">
            <p className="eyebrow">Legal</p>
            <h1 className="page-title">Terms &amp; Conditions</h1>
            <p className="legal-updated">Last updated: December 31, 2026</p>
          </div>

          <div className="legal-body">
            <section>
              <h2>1. Acceptance of Terms</h2>
              <p>
                By creating an account or using this application, you agree to these Terms &amp;
                Conditions and our Privacy Policy. If you do not agree, please do not use the
                service.
              </p>
            </section>

            <section>
              <h2>2. Nature of the Service</h2>
              <p>
                This application is an expense-tracking and balance-calculation tool. It does
                not process real money, hold funds, or initiate bank transfers. Recording a
                settlement only updates the shared ledger inside a group.
              </p>
            </section>

            <section>
              <h2>3. Accounts &amp; Accuracy</h2>
              <p>
                You are responsible for keeping your login credentials secure and for ensuring
                that the expenses, splits, and settlements you record are accurate and agreed
                upon with your group members.
              </p>
            </section>

            <section>
              <h2>4. Acceptable Use</h2>
              <p>
                You agree not to misuse the service, attempt to bypass security or Row Level
                Security rules, harass other users, or store unlawful content in group names,
                descriptions, or notes.
              </p>
            </section>

            <section>
              <h2>5. Group Ownership &amp; Archiving</h2>
              <p>
                Only the creator of a group can rename, archive, or restore that group. While
                a group is archived, its history remains readable, but new members, expenses,
                and settlements cannot be added until the group is restored.
              </p>
            </section>

            <section>
              <h2>6. Limitation of Liability</h2>
              <p>
                The service is provided &ldquo;as is&rdquo; without warranties of any kind. We
                are not liable for any financial disputes, calculation misunderstandings, or
                indirect damages arising from your use of the application.
              </p>
            </section>

            <section>
              <h2>7. Changes to These Terms</h2>
              <p>
                We may update these Terms &amp; Conditions from time to time. Continued use of
                the application after updates are posted constitutes acceptance of the revised
                terms.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
