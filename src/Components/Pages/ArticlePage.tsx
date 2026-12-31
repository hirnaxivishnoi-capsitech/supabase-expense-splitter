import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import PublicHeader from '../Common/PublicHeader';
import Footer from '../Common/Footer';
import { ARTICLES, getArticleBySlug } from '../../data/articles';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug);

  useEffect(() => {
    document.title = article
      ? `${article.title} — Ekvaro`
      : 'Article not found — Ekvaro';
  }, [article]);

  if (!article) {
    return (
      <div className="app-shell page-with-footer">
        <PublicHeader />
        <main className="page-content info-page">
          <div className="empty-state">
            <strong>Article not found</strong>
            <p>The guide you are looking for does not exist or may have moved.</p>
            <div style={{ marginTop: 16 }}>
              <Link to="/guides" className="primary-action">Browse all guides</Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const related = ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <div className="app-shell page-with-footer">
      <PublicHeader />
      <main className="page-content legal-page">
        <Link to="/guides" className="back-link">← Back to guides</Link>
        <article className="surface-card legal-card">
          <header className="legal-header">
            <div className="article-meta-top">
              <span className="guide-badge guide-badge-dark">{article.category}</span>
              <span>{article.readTime}</span>
              <span>·</span>
              <span>{article.publishedAt}</span>
            </div>
            <h1 className="page-title article-title">{article.title}</h1>
          </header>

          <div className="legal-body article-body">
            <p className="article-intro">{article.intro}</p>
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="article-list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>

        <section className="related-guides">
          <h3>More guides</h3>
          <div className="guides-grid">
            {related.map((item) => (
              <Link key={item.slug} to={`/guides/${item.slug}`} className="guide-card">
                <div className="guide-card-meta">
                  <span className="guide-badge">{item.category}</span>
                  <span>{item.readTime}</span>
                </div>
                <h2>{item.title}</h2>
                <span className="guide-read-link">Read article →</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
