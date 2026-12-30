import React from "react";
import { Link } from "react-router-dom";
import { useNews } from "../hooks/useNews";
import "./css/LatestNews.css";

const LatestNews = () => {
  const { news, loading } = useNews();

  const truncateText = (text = "", length) =>
    text.length > length ? text.slice(0, length) + "..." : text;

  return (
    <div className="latest-news-container">
      <div className="latest-news-header">
        <h2 className="latest-news-title">Latest News</h2>
        <Link to="/blogs" className="latest-news-view-all">
          View all &rarr;
        </Link>
      </div>

      {loading && (
        <div className="latest-news-grid">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="news-card">
              <div className="skeleton-image" />
              <div className="news-content">
                <div className="skeleton-line title" />
                <div className="skeleton-line" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && news.length === 0 && (
        <div className="latest-news-empty">
          No news stories published yet. Check back soon for palace updates.
        </div>
      )}

      <div className="latest-news-box-container">
        {!loading &&
          news.slice(0, 3).map((item) => {
            const truncatedHead = truncateText(item.title, 60);
            const truncatedSubHead = truncateText(item.description, 80);

            return (
              <Link
                aria-label={item.title}
                to={`/news/${item.slug || item._id}`}
                key={item._id}
                className="news-card"
              >
                <div className="news-image">
                  <img src={item.mainImage} alt={item.title} loading="lazy" />
                </div>
                <div className="news-content">
                  {item.date && (
                    <span className="news-date">
                      {new Date(item.date).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  )}
                  <div className="news-title">{truncatedHead}</div>
                  <div className="news-subhead">{truncatedSubHead}</div>
                </div>
              </Link>
            );
          })}
      </div>
    </div>
  );
};

export default LatestNews;
