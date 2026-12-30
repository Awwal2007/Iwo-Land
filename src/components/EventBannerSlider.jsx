import React from "react";
import Slider from "react-slick";
import "./css/EventBannerSlider.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNews } from "../hooks/useNews";
import { Link } from "react-router-dom";

const EventBannerSlider = () => {
  const { news, loading } = useNews();

  const settings = {
    dots: true,
    infinite: news.length > 1,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 5000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  if (loading) {
    return (
      <div className="skeleton-banner-wrapper">
        <div className="skeleton-banner">
          <div className="skeleton-banner-image" />
          <div className="skeleton-banner-content">
            <div className="skeleton-line title" />
            <div className="skeleton-line short" />
          </div>
        </div>
      </div>
    );
  }

  if (!loading && news.length === 0) {
    return (
      <div className="no-banner">
        <p>No featured news stories available yet.</p>
      </div>
    );
  }

  return (
    <Slider {...settings} className="event-slider">
      {news.slice(0, 6).map((slide) => (
        <div key={slide._id}>
          <Link to={`/news/${slide.slug || slide._id}`} className="event-banner">
            <img
              loading="lazy"
              src={slide.mainImage}
              alt={slide.title}
              className="banner-image"
            />
            <div className="banner-overlay">
              <span className="banner-tag">Featured Story</span>
              <h2 className="banner-title">{slide.title}</h2>
              <div className="banner-meta">
                <span>
                  {new Date(slide.date).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </Slider>
  );
};

export default EventBannerSlider;
