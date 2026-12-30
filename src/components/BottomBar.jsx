import React, { useState, useEffect } from 'react';
import './css/ButtonBar.css';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';
import { useNews } from '../hooks/useNews';

const ButtonBar = () => {
  const [current, setCurrent] = useState(0);
  const [galleryImages, setGalleryImages] = useState([]);
  const [galleryLoading, setGalleryLoading] = useState(false);
  const { facebookPageUrl } = useNews();

  const baseUrl = import.meta.env.VITE_BASE_URL;

  useEffect(() => {
    const fetchGalleryImages = async () => {
      try {
        setGalleryLoading(true);
        const res = await fetch(`${baseUrl}/gallery`);
        if (!res.ok) throw new Error('Failed to fetch gallery images');
        const data = await res.json();
        if (data.status === 'success') {
          setGalleryImages(data.gallery || []);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setGalleryLoading(false);
      }
    };

    fetchGalleryImages();
  }, [baseUrl]);

  const displayedImages = galleryImages.slice(0, 10);

  const nextImage = () => {
    if (!displayedImages.length) return;
    setCurrent((prev) => (prev + 1) % displayedImages.length);
  };

  const prevImage = () => {
    if (!displayedImages.length) return;
    setCurrent((prev) => (prev - 1 + displayedImages.length) % displayedImages.length);
  };

  useEffect(() => {
    if (!displayedImages.length) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % displayedImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [displayedImages.length]);

  const currentImage = displayedImages[current];
  const fbLink = facebookPageUrl || 'https://www.facebook.com/iwoland';

  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Column 1: Gallery Showcase */}
        <div className="footer-section">
          <div className="section-header">
            <h3 className="section-title">Iwoland in Pictures</h3>
          </div>

          {galleryLoading ? (
            <div className="carousel-container">
              <div className="carousel-skeleton-image" />
            </div>
          ) : currentImage ? (
            <div className="carousel-container">
              <div className="carousel">
                <div className="carousel-image-container">
                  <img
                    loading="lazy"
                    src={currentImage.gallery}
                    alt={currentImage.title}
                    className="carousel-image"
                  />
                  <button
                    type="button"
                    className="carousel-btn carousel-prev"
                    onClick={prevImage}
                    aria-label="Previous image"
                  >
                    &#8249;
                  </button>
                  <button
                    type="button"
                    className="carousel-btn carousel-next"
                    onClick={nextImage}
                    aria-label="Next image"
                  >
                    &#8250;
                  </button>
                </div>
                <p className="carousel-caption">{currentImage.title}</p>
                <div className="carousel-dots">
                  {displayedImages.map((_, index) => (
                    <button
                      type="button"
                      key={index}
                      className={`carousel-dot ${current === index ? 'active' : ''}`}
                      onClick={() => setCurrent(index)}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="footer-about-fallback">
              <p>
                Explore the timeless heritage, royal ceremonies, and cultural milestones of the ancient
                Iwo Kingdom in Osun State, Nigeria.
              </p>
              <Link to="/gallery" className="footer-cta-link">
                Visit Gallery &rarr;
              </Link>
            </div>
          )}
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-section">
          <div className="section-header">
            <h3 className="section-title">Quick Links</h3>
          </div>
          <nav className="archives-list" aria-label="Footer Navigation">
            <Link to="/" className="archive-link">Home</Link>
            <Link to="/about-iwoland" className="archive-link">About Iwoland</Link>
            <Link to="/leadership" className="archive-link">Leadership & Royal Institution</Link>
            <Link to="/blogs" className="archive-link">News & Updates</Link>
            <Link to="/gallery" className="archive-link">Photo Gallery</Link>
          </nav>
        </div>

        {/* Column 3: Official Contact */}
        <div className="footer-section">
          <div className="section-header">
            <h3 className="section-title">Official Contact</h3>
          </div>
          <div className="contact-list">
            <p className="contact-item">
              <FaMapMarkerAlt className="contact-icon" aria-hidden="true" />
              <span>Oluwo Palace, Iwo, Osun State, Nigeria.</span>
            </p>
            <p className="contact-item">
              <FaEnvelope className="contact-icon" aria-hidden="true" />
              <a href="mailto:info@iwoland.com">info@iwoland.com</a>
            </p>
            <div className="footer-socials">
              <a
                href={fbLink}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Iwoland on Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://twitter.com/iwoland"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Iwoland on Twitter"
              >
                <FaTwitter />
              </a>
              <a
                href="https://instagram.com/iwoland"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Iwoland on Instagram"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-authority">
          Official Website of Iwoland &amp; the Royal Institution of the Oluwo of Iwo
        </p>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Iwoland Official. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default ButtonBar;
