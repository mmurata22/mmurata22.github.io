import React from 'react';
import { Link } from 'react-router-dom';

import kioskHero from '../assets/kiosk-hero.jpg';
import kioskObservations from '../assets/kiosk-observations.jpg';
import kioskJourneyMap from '../assets/kiosk-journey-map.jpg';
import kioskStyleGuide from '../assets/kiosk-style-guide.jpg';
import kioskHifiScreens from '../assets/kiosk-hifi-screens.jpg';

const imgStyle = { width: '100%', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' };

const WayfindingKiosk = () => {
  return (
    <div className="container page-content">

      {/* --- 0. DISCLAIMER --- */}
      <div className="disclaimer-banner" style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', borderLeft: '4px solid #666' }}>
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#555' }}>
          <strong>Note:</strong> Book-It is a student concept created for User Interface Design I at Dallas College.
          It is not affiliated with or endorsed by the Duncanville Public Library.
        </p>
      </div>

      {/* --- 1. HEADER --- */}
      <header className="case-study-hero">
        <span className="client-name">Dallas College / UI Design I</span>
        <h1 className="page-title">Book-It: Library Wayfinding Kiosk</h1>
        <p className="lead-text">
          A touchscreen kiosk that helps visitors find a book and see exactly which shelf it's on.
          I took it from on-site observation and competitor research through wireframes, branding,
          and a high-fidelity prototype.
        </p>
      </header>

      {/* --- 2. SPECS GRID --- */}
      <div className="project-specs">
        <div className="spec-item">
          <h4>Role</h4>
          <p>UX Researcher & UI Designer</p>
        </div>
        <div className="spec-item">
          <h4>Tools</h4>
          <p>Figma, Illustrator</p>
        </div>
        <div className="spec-item">
          <h4>Context</h4>
          <p>Course Project, Fall 2026</p>
        </div>
        <div className="spec-item">
          <h4>Format</h4>
          <p>1920 × 1080 Kiosk</p>
        </div>
      </div>

      {/* --- 3. FULL SCOPE --- */}
      <div className="scope-section" style={{ marginBottom: '4rem', padding: '2rem', background: '#fff', border: '1px solid #eee', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
        <h3 style={{ marginTop: 0, fontFamily: 'Mukta, sans-serif' }}>Full Design Process</h3>
        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', paddingLeft: '1.2rem' }}>
          <li><strong>Research:</strong> On-site behavior study at the library, plus a competitor analysis of one direct and two indirect competitors.</li>
          <li><strong>Synthesis:</strong> A user journey map built around a first-time visitor, used to surface pain points and opportunities.</li>
          <li><strong>Wireframing:</strong> Home screen and full user-flow wireframes, revised after critique.</li>
          <li><strong>Visual Design:</strong> The Book-It logo, a style guide, and high-fidelity screens for the complete flow.</li>
        </ul>
      </div>

      <div className="case-study-body">

        <section className="cs-section">
          <img src={kioskHero} alt="Book-It kiosk mockup showing the library map home screen" style={imgStyle} />
          <p className="caption">The Book-It kiosk home screen: library map, icon key, search, and "Call a Librarian."</p>
        </section>

        {/* --- 4. PROBLEM --- */}
        <section className="cs-section">
          <h2>The Problem</h2>
          <p>
            Visitors to the Duncanville Library need to find a specific book and the shelf it lives on, but shelf signage
            alone makes that slow, especially for first-time visitors. Getting help often means walking back and forth
            to the front desk.
          </p>
          <p>
            <strong>The solution:</strong> a wayfinding kiosk that searches the catalog and highlights the exact shelf on
            a map of the library, so users can walk straight to their book.
          </p>
        </section>

        {/* --- 5. RESEARCH --- */}
        <section className="cs-section">
          <h2>Observation Study & Key Insights</h2>
          <p>
            I observed visitors in the library and turned each behavior into an insight and a design decision:
          </p>
          <ul>
            <li><strong>The Topic Seeker:</strong> scanned the shelf-end signs for a topic or author. → Selected books now highlight their bookshelf on the map.</li>
            <li><strong>The Casual Browser:</strong> sampled the first few pages of several books with nothing specific in mind. → Search includes genre, not just title.</li>
            <li><strong>The Help Seeker:</strong> walked back and forth between the shelves and the librarian. → A "Call a Librarian" button brings help to the kiosk.</li>
          </ul>
          <img src={kioskObservations} alt="Observation study cards with insights and design decisions" style={{ ...imgStyle, marginTop: '1.5rem' }} />
        </section>

        {/* --- 6. JOURNEY MAP --- */}
        <section className="cs-section">
          <h2>User Journey Map</h2>
          <p>
            The journey follows Sarah, an 18-year-old high school student visiting the library for the first time to find
            <em> Lord of the Flies</em> for a school project. Mapping her path, from getting a library card to learning
            the book was checked out and finding it on the Libby app instead, surfaced several opportunities:
          </p>
          <ul>
            <li>Place kiosks where there are no computers or librarians nearby.</li>
            <li>Match the kiosk's map labels to the physical signage on the shelves.</li>
            <li>Reset the interface after inactivity so it's ready for the next visitor.</li>
            <li>Show amenities beyond books, like restrooms, water fountains, the seed library, and craft rooms.</li>
          </ul>
          <img src={kioskJourneyMap} alt="User journey map for Sarah, a first-time library visitor" style={{ ...imgStyle, marginTop: '1.5rem' }} />
        </section>

        {/* --- 7. STYLE GUIDE --- */}
        <section className="cs-section">
          <h2>Branding & Style Guide</h2>
          <p>
            I designed the Book-It logo and a style guide built on a deep navy (Arabian Blue #0A4372) for trust and
            readability, a fluorescent red (#FF1523) reserved for "You Are Here" and shelf highlights, and soft blue-grays
            for the map. Signika and Assistant keep type legible at kiosk viewing distance.
          </p>
          <img src={kioskStyleGuide} alt="Book-It style guide with color palette and typography" style={{ ...imgStyle, marginTop: '1.5rem' }} />
        </section>

        {/* --- 8. HIGH FIDELITY --- */}
        <section className="cs-section">
          <h2>High-Fidelity Screens & User Flow</h2>
          <p>
            The final flow goes from the home screen, to search results, to a selected book with its shelf highlighted in red
            on the map. Each search result shows the call number and section, and the map updates as the user switches
            between editions.
          </p>
          <img src={kioskHifiScreens} alt="High-fidelity kiosk screens showing the search and shelf highlight flow" style={{ ...imgStyle, marginTop: '1.5rem' }} />
        </section>

        {/* --- 9. REFLECTION --- */}
        <section className="cs-section">
          <h2>Reflection</h2>
          <p>
            Watching real visitors changed the product more than any competitor did. The most useful features, like shelf
            highlighting and calling a librarian, came straight from small behaviors I saw in the library. Iterating through
            critique at each stage, from wireframe to high fidelity, taught me to treat feedback as part of the design process
            rather than a final check.
          </p>
        </section>

      </div>

      {/* --- FOOTER --- */}
      <div className="case-study-footer">
        <Link to="/work" className="back-link">← Back to Selected Work</Link>
      </div>

    </div>
  );
};

export default WayfindingKiosk;
