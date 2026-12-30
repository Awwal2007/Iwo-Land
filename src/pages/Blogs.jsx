import React, { useState } from "react";
import { Link } from "react-router-dom";
import CustomMarquee from "../components/CustomMarquee";
import SideBar from "../components/SideBar";
import LatestNews from "../components/LatestNews";
import "./css/Blogs.css";
import EventBannerSlider from "../components/EventBannerSlider";
import { useNews } from "../hooks/useNews";
import { Helmet } from "react-helmet-async";
import MissedArticles from "../components/MissedArticles";
import { FaRegCalendarAlt, FaArrowRight } from "react-icons/fa";

const Blogs = () => {
  const { news, loading, error } = useNews();

  const [currentPage, setCurrentPage] = useState(1);
  const newsPerPage = 8;

  const totalPages = Math.max(1, Math.ceil(news.length / newsPerPage));
  const startIndex = (currentPage - 1) * newsPerPage;
  const currentNews = news.slice(startIndex, startIndex + newsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <Helmet>
        <title>Iwo Land Blog | History & Latest News</title>
        <meta name="robots" content="index, follow" />
        <meta name="description" content="Explore the deep history and culture of Iwo Land. Stay updated with the latest news and stories from Iwo Land, Osun State, Nigeria." />
        <link rel="canonical" href="https://iwoland.com/blogs" />
        <meta name="keywords" content="Iwo Land, Iwo news, Iwo Land news, Oluwo, Iwo, Iwo Osun State, Osun State, History of Iwo, Odidere, Raven, Yoruba Land, Osun Oshogo, Oshogo, Telu 1" />
        <meta property="og:title" content="Iwo Land Blog | Yoruba History & Culture" />
        <meta property="og:description" content="Discover stories, history, and cultural heritage of Iwo Land in Osun State, Nigeria." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://iwoland.com/blogs" />
        <meta property="og:image" content="https://iwoland.com/favicon.png" />
      </Helmet>

      <div>
        <div className="marquee-container">
          <div className="latest-news">Latest News</div>
          <div className="marquee-wrapper">
            <CustomMarquee />
          </div>
        </div>

        <div className="hero-section">
          <div className="carousel">
            <EventBannerSlider />
          </div>
          <div className="latest-section">
            <LatestNews />
          </div>
        </div>

        <div className="home-container">
          <div className="page-header-inner">
            <span className="page-eyebrow">Palace &amp; Community Press</span>
            <h1 className="home-title">News &amp; Updates</h1>
          </div>
        </div>

        <div className="home-content">
          <main className="blogs-main-column">
            {loading && (
              <div className="skeleton-news-list">
                {[...Array(4)].map((_, index) => (
                  <div key={index} className="skeleton-event-card">
                    <div className="skeleton-event-image" />
                    <div className="skeleton-event-content">
                      <div className="skeleton-line title" />
                      <div className="skeleton-line" />
                      <div className="skeleton-line short" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {error && (
              <div className="blogs-state-box error">
                Unable to load news right now. Please try again shortly.
              </div>
            )}

            {!loading && !error && news.length === 0 && (
              <div className="blogs-state-box">No news articles available yet.</div>
            )}

            <div className="blogs-list">
              {!loading &&
                currentNews.map((item) => {
                  const truncatedHead =
                    item.title?.length > 75 ? item.title.slice(0, 75) + "..." : item.title;
                  const truncatedSubHead =
                    item.description?.length > 150
                      ? item.description.slice(0, 150) + "..."
                      : item.description;

                  return (
                    <Link
                      aria-label={`Read more about ${item.title}`}
                      to={`/news/${item?.slug || item?._id}`}
                      key={item?._id}
                      className="event-card-container"
                    >
                      <article className="event-card">
                        <div className="event-image-container">
                          <img
                            loading="lazy"
                            src={item.mainImage}
                            alt={item.title}
                            className="event-image"
                          />
                        </div>
                        <div className="event-content">
                          <div className="event-meta">
                            <span className="meta-item">
                              <FaRegCalendarAlt aria-hidden="true" />
                              {new Date(item.date).toLocaleDateString(undefined, {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                            </span>
                          </div>
                          <h2 className="event-title">{truncatedHead}</h2>
                          <p className="event-description">{truncatedSubHead}</p>
                          <span className="read-article-cta">
                            Read Full Story <FaArrowRight size={12} />
                          </span>
                        </div>
                      </article>
                    </Link>
                  );
                })}
            </div>

            {!loading && news.length > newsPerPage && (
              <div className="pagination">
                <button
                  type="button"
                  className="page-btn"
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                >
                  &larr; Previous
                </button>
                <span className="page-info">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  type="button"
                  className="page-btn"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                >
                  Next &rarr;
                </button>
              </div>
            )}
          </main>

          <div className="second-side">
            <SideBar />
          </div>
        </div>
      </div>

      <MissedArticles />
    </>
  );
};

export default Blogs;
