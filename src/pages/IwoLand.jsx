import React from 'react';
import { SlPeople } from 'react-icons/sl';
import { FaLandmark, FaGraduationCap } from 'react-icons/fa';
import ImageCarousel from '../components/ImageCarousel';
import ImageCarousel2 from '../components/ImageCarousel2';
import SideBar from '../components/SideBar';
import SEO from '../components/SEO';

const ABOUT_VALUES = [
  {
    icon: FaLandmark,
    title: 'ANCESTRAL PRIDE',
    desc: 'Honoring the legacy of Adekola Telu and our royal Yoruba lineage.',
  },
  {
    icon: SlPeople,
    title: 'CULTURAL UNITY',
    desc: 'A harmonious blend of traditions, faiths, and hospitable people.',
  },
  {
    icon: FaGraduationCap,
    title: 'MODERN PROGRESS',
    desc: 'Leading Iwoland into a future of education, enterprise, and growth.',
  },
];

const IwoLand = () => {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "mainEntity": {
      "@type": "GovernmentOrganization",
      "name": "Iwo Kingdom",
      "description": "The ancient crown of Iwo Kingdom, a prominent Yoruba town in Osun State, Nigeria."
    }
  };

  return (
    <div>
      <SEO
        title="About Iwoland - History, Culture & Heritage"
        description="Learn about the rich history of Iwoland, the descendants of Adekola Telu, and the cultural significance of one of Yorubaland's most prominent kingdoms."
        schema={aboutSchema}
      />

      <div className="home-container">
        <div className="page-header-inner">
          <span className="page-eyebrow">History &amp; Heritage</span>
          <h1 className="home-title">About Iwo Land</h1>
        </div>
      </div>

      <div className="home-content">
        <main className="first-side">
          <div className="image-carousel-container">
            <ImageCarousel />
          </div>

          <div className="about-text-section" style={{ marginTop: '14px' }}>
            <p className="lead-paragraph">
              Iwo is a prominent Yoruba town in Osun State, southwestern Nigeria. Rich in cultural,
              spiritual, and historical heritage, Iwo has long been an important center of Yoruba
              civilization. It was founded by Adekola Telu, the son of Luwo Gbagida, a female Ooni
              of Ife — one of the few female traditional rulers in Yoruba history.
            </p>

            <h4>The Official Gateway to Iwo Heritage</h4>
            <p>
              This is the <strong>official digital authority</strong> for Iwoland. Our mission is to
              preserve the authentic history of the Iwo Kingdom and provide a verified platform for
              royal announcements, cultural education, and community updates.
            </p>

            <h4>Discover the Iwo People</h4>
            <p>
              The people of Iwo are predominantly Yoruba-speaking, culturally rich, religiously
              diverse, and proud of their deep-rooted heritage. They are widely respected for their
              resilience, hospitality, and contributions to religion, education, and culture in
              Nigeria.
            </p>

            <h4>The Royal Institution</h4>
            <p>
              Iwo is the ancestral home of the <strong>Oluwo of Iwo</strong>, one of the most
              revered monarchs in Yorubaland. The royal palace stands as a symbol of authority,
              tradition, and the enduring pride of Yoruba royalty. As a kingdom that blends
              deep-rooted Islamic heritage, vibrant Christian institutions, and traditional beliefs,
              Iwo remains a beacon of religious harmony and spiritual history.
            </p>
          </div>

          <section className="values-container" aria-label="Core values of Iwo Land">
            {ABOUT_VALUES.map((val, index) => {
              const IconComponent = val.icon;
              return (
                <div className="people-container" key={index}>
                  <div className="value-icon-wrap" aria-hidden="true">
                    <IconComponent className="people-icon" size={26} />
                  </div>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </div>
              );
            })}
          </section>

          <div className="secondary-carousel-section">
            <h2 className="secondary-carousel-title">The Iwo People in Pictures</h2>
            <div className="image-carousel-container">
              <ImageCarousel2 />
            </div>
          </div>
        </main>

        <div className="second-side">
          <SideBar />
        </div>
      </div>
    </div>
  );
};

export default IwoLand;
