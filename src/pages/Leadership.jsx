import React from 'react';
import SEO from '../components/SEO';
import SideBar from '../components/SideBar';
import './css/Leadership.css';

const Leadership = () => {
  const leadershipSchema = {
    "@context": "https://schema.org",
    "@type": "GovernmentOrganization",
    "name": "The Royal Institution of Iwoland",
    "mainEntity": {
      "@type": "Person",
      "name": "HIM Oba (Dr.) Abdulrosheed Adewale Akanbi",
      "jobTitle": "Oluwo of Iwoland",
      "alternateName": "Telu I"
    }
  };

  return (
    <div>
      <SEO
        title="Leadership & Royal Institution - Iwoland Official"
        description="Meet the leadership of Iwoland. Learn about HIM Oba (Dr.) Abdulrosheed Adewale Akanbi and the traditional governance of the Iwo Kingdom."
        schema={leadershipSchema}
      />

      <div className="home-container">
        <div className="page-header-inner">
          <span className="page-eyebrow">The Throne of Telu I</span>
          <h1 className="home-title">Leadership &amp; Royal Institution</h1>
        </div>
      </div>

      <div className="home-content">
        <main className="first-side">
          <div className="royal-banner">
            <span className="royal-crown-label">His Imperial Majesty</span>
            <h2 className="royal-title">Oba (Dr.) Abdulrosheed Adewale Akanbi</h2>
            <p className="royal-subtitle">The Oluwo of Iwoland &bull; Telu I</p>
          </div>

          <div className="leadership-text-section">
            <h3 className="sub-header-line">The Traditional Governance</h3>
            <p>
              The leadership of Iwoland is centered around the <strong>Oluwo of Iwoland</strong>, a
              position of supreme traditional authority and spiritual leadership. The current
              monarch, HIM Oba (Dr.) Abdulrosheed Adewale Akanbi, is a visionary leader dedicated to
              the modernization of Iwo while preserving its ancient traditions.
            </p>

            <h4 className="editorial-subhead">The Council of Chiefs</h4>
            <p>
              Assisting the Oluwo is the <strong>Iwo Council of Chiefs</strong>, a body of respected
              elders and community leaders who represent different quarters and interests within the
              kingdom. They play a vital role in local administration, dispute resolution, and
              cultural preservation.
            </p>

            <h4 className="editorial-subhead">Modern Leadership</h4>
            <p>
              Beyond traditional roles, Iwoland is home to prominent leaders in education, business,
              and politics. This synergy between the royal institution and modern professional
              sectors ensures that Iwoland continues to thrive as a hub of progress in Osun State.
            </p>
          </div>

          <div className="official-inquiry-box">
            <h4>Official Correspondence</h4>
            <p>
              For official inquiries regarding the Royal Institution or leadership matters, please
              reach out via the contact details provided in the footer of this official website.
            </p>
          </div>
        </main>

        <div className="second-side">
          <SideBar />
        </div>
      </div>
    </div>
  );
};

export default Leadership;
