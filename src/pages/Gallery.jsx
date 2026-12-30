import React, { useEffect, useState } from 'react';
import './css/Gallery.css';
import SideBar from '../components/SideBar';
import { Helmet } from 'react-helmet-async';
import MissedArticles from '../components/MissedArticles';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  const [galleryLoading, setGalleryLoading] = useState(false);

  const ITEMS_PER_PAGE = 8;
  const [currentPage, setCurrentPage] = useState(1);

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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const totalPages = Math.max(1, Math.ceil(galleryImages.length / ITEMS_PER_PAGE));
  const paginatedImages = galleryImages.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <>
      <Helmet>
        <title>Gallery | Iwo Land</title>
        <meta name="robots" content="index, follow" />
        <meta name="description" content="Explore stunning photos capturing the culture, people, and heritage of Iwo Land." />
        <link rel="canonical" href="https://iwoland.com/gallery" />
      </Helmet>

      <div className="home-container">
        <div className="page-header-inner">
          <span className="page-eyebrow">Visual Archive</span>
          <h1 className="home-title">Iwo Land Gallery</h1>
        </div>
      </div>

      <div className="home-content">
        <main className="gallery-container">
          {!galleryLoading && galleryImages.length === 0 ? (
            <div className="gallery-empty">No gallery images uploaded yet.</div>
          ) : (
            <div className="gallery-grid">
              {galleryLoading
                ? Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="gallery-item skeleton">
                      <div className="gallery-skeleton-box" />
                    </div>
                  ))
                : paginatedImages.map((img) => (
                    <div
                      role="button"
                      tabIndex={0}
                      key={img._id}
                      className="gallery-item"
                      onClick={() => setSelectedImage(img)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedImage(img);
                        }
                      }}
                    >
                      <img
                        loading="lazy"
                        src={img.gallery}
                        alt={img.title}
                        className="gallery-image"
                      />
                      <div className="gallery-caption-overlay">
                        <span>{img.title}</span>
                      </div>
                    </div>
                  ))}
            </div>
          )}

          {!galleryLoading && totalPages > 1 && (
            <div className="pagination">
              <button
                type="button"
                className="page-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                &larr; Prev
              </button>

              <span className="page-info">
                Page {currentPage} of {totalPages}
              </span>

              <button
                type="button"
                className="page-btn"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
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

      {selectedImage && (
        <div
          className="image-modal"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
        >
          <button
            type="button"
            className="close-btn"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            &times;
          </button>
          <img
            src={selectedImage.gallery}
            alt={selectedImage.title}
            className="modal-image"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="modal-caption">{selectedImage.title}</p>
        </div>
      )}

      <MissedArticles />
    </>
  );
};

export default Gallery;
