import React from 'react';
import './css/MissedArticle.css';
import { Link } from 'react-router-dom';
import { useNews } from '../hooks/useNews';

const MissedArticles = () => {
  const { news } = useNews();
  const articles = news.slice(3, 7);

  if (!articles.length) return null;

  return (
    <section className="missed-section-outer" aria-label="More Stories">
      <div className="missed-container">
        <div className="missed-header">
          <div>
            <span className="missed-eyebrow">In Case You Missed It</span>
            <h2>More from Iwoland</h2>
          </div>
          <Link to="/blogs" className="missed-all-link">
            Explore all news &rarr;
          </Link>
        </div>

        <div className="missed-grid">
          {articles.map((article) => (
            <Link
              to={`/news/${article?.slug || article?._id}`}
              key={article?._id}
              className="missed-card"
            >
              <div
                className="missed-image"
                style={{ backgroundImage: `url(${article.mainImage})` }}
              >
                <div className="image-overlay" />
              </div>
              <div className="missed-content">
                {article.date && (
                  <span className="missed-date">
                    {new Date(article.date).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                )}
                <h3>{article.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissedArticles;
