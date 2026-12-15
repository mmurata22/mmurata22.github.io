import React from 'react';
import { Link } from 'react-router-dom';

import screenHome from '../assets/bi-screen-1.jpg';
import screenProviders from '../assets/bi-screen-2.jpg';
import screenProfile from '../assets/bi-screen-3.jpg';
import screenDetails from '../assets/bi-screen-4.jpg';
import screenConfirm from '../assets/bi-screen-5.jpg';

const FIGMA_PROTOTYPE = 'https://www.figma.com/proto/Sk5cq4xrK33n0Aa78fDsku/Final-Project?node-id=0-1&t=GmEy57H69ivTk4bg-1';

const phoneStyle = { width: '100%', borderRadius: '16px', boxShadow: '0 6px 18px rgba(0,0,0,0.12)' };
const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '2rem', alignItems: 'start' };

const PatientPortal = () => {
  return (
    <div className="container page-content">

      {/* --- 0. DISCLAIMER --- */}
      <div className="disclaimer-banner" style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', borderLeft: '4px solid #666' }}>
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#555' }}>
          <strong>Note:</strong> This is a student concept created for Introduction to UX Tools at Dallas College, based on a
          fictional freelance brief. It is not affiliated with or endorsed by Beth Israel. All patient and provider details are fictional.
        </p>
      </div>

      {/* --- 1. HEADER --- */}
      <header className="case-study-hero">
        <span className="client-name">Dallas College / Intro to UX Tools</span>
        <h1 className="page-title">Mobile Patient Portal</h1>
        <p className="lead-text">
          A mobile-first patient portal concept that lets patients find a provider, pick an open time, and book an
          appointment in a few taps, without calling the office.
        </p>
      </header>

      {/* --- 2. SPECS GRID --- */}
      <div className="project-specs">
        <div className="spec-item">
          <h4>Role</h4>
          <p>UX/UI Designer</p>
        </div>
        <div className="spec-item">
          <h4>Tools</h4>
          <p>Figma (Prototyping, Components)</p>
        </div>
        <div className="spec-item">
          <h4>Context</h4>
          <p>Course Final Project, Fall 2026</p>
        </div>
        <div className="spec-item">
          <h4>Platform</h4>
          <p>iPhone 16 Pro Max</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
        <a href={FIGMA_PROTOTYPE} target="_blank" rel="noopener noreferrer" className="cta-button" style={{ background: '#5e7a6a', color: '#fff' }}>
          View Figma Prototype →
        </a>
      </div>

      <div className="case-study-body">

        {/* --- 3. PROBLEM --- */}
        <section className="cs-section">
          <h2>The Problem</h2>
          <p>
            Harry, 30, needs to book his yearly cardiology check (EKG). He has a family history of heart problems and is
            pre-diabetic, so he's already juggling quarterly blood work and exercise classes. He lives on his iPhone:
            if he can't book it from his phone, it doesn't happen.
          </p>
          <p>
            <strong>Business objective:</strong> get patients booking on their own, which means fewer phone calls and fewer missed checkups.
          </p>
        </section>

        {/* --- 4. SOLUTION --- */}
        <section className="cs-section">
          <h2>The Solution</h2>
          <p>
            A mobile web portal where patients can see all their providers and book from real open times. I designed it to:
          </p>
          <ul>
            <li>Show previous providers up front, so Harry can rebook with someone he already knows.</li>
            <li>Show open times without calling the office.</li>
            <li>Let him add notes for his doctor before confirming.</li>
            <li>Keep the whole flow to a few taps, ending with a clear confirmation.</li>
          </ul>
          <p>
            <strong>User flow:</strong> Home → Schedule Now → Pick a provider → Pick a time → Review details & add notes → Confirm → Booked!
          </p>
        </section>

        {/* --- 5. SCREENS --- */}
        <section className="cs-section">
          <h2>Home & Finding a Provider</h2>
          <div style={gridStyle}>
            <div className="img-container">
              <img src={screenHome} alt="Portal home dashboard with upcoming appointment and quick actions" style={phoneStyle} />
              <p className="caption">Home dashboard with upcoming appointments and quick actions.</p>
            </div>
            <div className="img-container">
              <img src={screenProviders} alt="List of previous providers with search and filter" style={phoneStyle} />
              <p className="caption">Previous providers first, with search and filters.</p>
            </div>
            <div className="img-container">
              <img src={screenProfile} alt="Provider profile with available appointment times" style={phoneStyle} />
              <p className="caption">Provider profile with open time slots by day.</p>
            </div>
          </div>
        </section>

        <section className="cs-section">
          <h2>Booking & Confirmation</h2>
          <div style={gridStyle}>
            <div className="img-container">
              <img src={screenDetails} alt="Appointment details form with concern, insurance, and notes" style={phoneStyle} />
              <p className="caption">Review details: concern, insurance, records, and optional notes.</p>
            </div>
            <div className="img-container">
              <img src={screenConfirm} alt="Booking confirmation screen" style={phoneStyle} />
              <p className="caption">Clear confirmation with "Add to Calendar."</p>
            </div>
          </div>
        </section>

        {/* --- 6. PROTOTYPE --- */}
        <section className="cs-section">
          <h2>Prototype & Interaction Details</h2>
          <p>The interactive Figma prototype starts on the Home screen and includes:</p>
          <ul>
            <li>Hover states on buttons and provider cards.</li>
            <li>Time slots built as components with default, hover, and selected states.</li>
            <li>A carousel for previous providers.</li>
            <li>An animated checkmark when the appointment is booked.</li>
          </ul>
        </section>

        {/* --- 7. CONCLUSION --- */}
        <section className="cs-section">
          <h2>Outcome</h2>
          <p>
            Harry can now book from his phone in a few taps: see his past providers, pick an open time, and leave notes
            for his doctor before confirming. The clinic, in turn, gets more patients booking on their own without tying
            up the phone lines.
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

export default PatientPortal;
