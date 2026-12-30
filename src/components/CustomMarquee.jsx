import React from 'react';
import Marquee from 'react-fast-marquee';
import { Link } from 'react-router-dom';
import { useNews } from '../hooks/useNews';

function CustomMarquee() {
  const { news } = useNews();

  if (!news || news.length === 0) {
    return (
      <div
        style={{
          padding: '10px 16px',
          fontSize: '0.9rem',
          color: 'var(--text-muted)',
          fontWeight: 500,
        }}
      >
        Welcome to the Official Digital Gateway of Iwoland &amp; the Oluwo of Iwo.
      </div>
    );
  }

  return (
    <Marquee
      style={{
        background: 'transparent',
        padding: '10px 0',
        color: 'var(--royal-navy)',
      }}
      pauseOnHover
      speed={60}
      gradient={false}
      className="marquee"
    >
      {news.map((newsItem) => (
        <span
          key={newsItem?._id}
          style={{
            marginRight: '42px',
            fontWeight: 600,
            fontSize: '0.9rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: 'var(--royal-gold)',
              display: 'inline-block',
            }}
          />
          <Link to={`/news/${newsItem?.slug || newsItem?._id}`}>{newsItem?.title}</Link>
        </span>
      ))}
    </Marquee>
  );
}

export default CustomMarquee;
