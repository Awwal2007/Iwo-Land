import React, { useEffect, useRef, useState } from 'react';
import { FaFacebook, FaExternalLinkAlt } from 'react-icons/fa';
import { useNews } from '../hooks/useNews';
import './css/FacebookPosts.css';

const clampWidth = (w) => Math.max(220, Math.min(500, Math.floor(w)));

const buildPagePluginUrl = (pageUrl, width, height = 560) => {
  const params = new URLSearchParams({
    href: pageUrl,
    tabs: 'timeline',
    width: String(width),
    height: String(height),
    small_header: 'false',
    adapt_container_width: 'true',
    hide_cover: 'false',
    show_facepile: 'true',
  });
  return `https://www.facebook.com/plugins/page.php?${params.toString()}`;
};

const buildPostPluginUrl = (postUrl, width) => {
  const params = new URLSearchParams({
    href: postUrl,
    show_text: 'true',
    width: String(width),
  });
  return `https://www.facebook.com/plugins/post.php?${params.toString()}`;
};

const FacebookPosts = () => {
  const { facebookPageUrl, facebookPosts } = useNews();
  const containerRef = useRef(null);
  const [embedWidth, setEmbedWidth] = useState(340);
  const [showAllPinned, setShowAllPinned] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const available = el.clientWidth - 24;
      if (available > 0) {
        setEmbedWidth(clampWidth(available));
      }
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const pageUrl = facebookPageUrl || 'https://www.facebook.com/iwoland';
  const pinnedPosts = Array.isArray(facebookPosts) ? facebookPosts : [];
  const visiblePinned = showAllPinned ? pinnedPosts : pinnedPosts.slice(0, 2);

  return (
    <aside className="fb-sidebar-card" ref={containerRef} aria-label="Facebook Updates">
      {/* Header */}
      <div className="fb-card-header">
        <div className="fb-card-title-group">
          <span className="fb-icon-badge" aria-hidden="true">
            <FaFacebook />
          </span>
          <div>
            <h2 className="fb-card-title">Facebook Updates</h2>
            <p className="fb-card-subtitle">Live feed from our official page</p>
          </div>
        </div>
        <a
          href={pageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="fb-visit-btn"
          title="Open Official Facebook Page"
        >
          <span>Follow</span>
          <FaExternalLinkAlt size={11} />
        </a>
      </div>

      {/* Automatic Facebook Page Timeline Plugin */}
      <div className="fb-page-embed-wrapper">
        <iframe
          key={`${pageUrl}-${embedWidth}`}
          title="Iwoland Official Facebook Page Feed"
          src={buildPagePluginUrl(pageUrl, embedWidth, 560)}
          width={embedWidth}
          height="560"
          style={{ border: 'none', overflow: 'hidden' }}
          scrolling="no"
          frameBorder="0"
          allowFullScreen
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        />
      </div>

      <div className="fb-embed-footer">
        <span>New posts appear here automatically.</span>
        <a href={pageUrl} target="_blank" rel="noopener noreferrer">
          View on Facebook &rarr;
        </a>
      </div>

      {/* Optional Pinned Individual Posts */}
      {visiblePinned.length > 0 && (
        <div className="fb-pinned-section">
          <h3 className="fb-pinned-heading">Featured Posts</h3>
          <div className="fb-pinned-list">
            {visiblePinned.map((post) => (
              <div key={post._id} className="fb-pinned-card">
                <iframe
                  title={`Facebook Post ${post._id}`}
                  src={buildPostPluginUrl(post.facebookLink, Math.min(embedWidth, 350))}
                  width={Math.min(embedWidth, 350)}
                  height="420"
                  style={{ border: 'none', overflow: 'hidden' }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </div>
            ))}
          </div>

          {pinnedPosts.length > 2 && (
            <button
              type="button"
              className="fb-toggle-btn"
              onClick={() => setShowAllPinned((prev) => !prev)}
            >
              {showAllPinned
                ? 'Show fewer posts'
                : `View ${pinnedPosts.length - 2} more featured post${pinnedPosts.length - 2 > 1 ? 's' : ''}`}
            </button>
          )}
        </div>
      )}
    </aside>
  );
};

export default FacebookPosts;
