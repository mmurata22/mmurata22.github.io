import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SocialLinks from '../components/SocialLinks';
import { initGradient } from '../js/gradient-animation';

// --- ASSETS ---
import ssiThumb from '../assets/GrayWhiteUI.png'; 
import seraThumb from '../assets/seradashboard.png';
import kioskThumb from '../assets/kiosk-hero.jpg';
import fantasyThumb from '../assets/fantasy-ranger-ingame.jpg';

const caseStudies = [
  {
    id: 'sera',
    title: 'Sera Financial',
    category: 'Frontend Development • Data Viz',
    image: seraThumb,
    link: '/work/sera',
    color: '#ebf4ff'
  },
  {
    id: 'wayfinding-kiosk',
    title: 'Book-It: Library Wayfinding Kiosk',
    category: 'UX Research • UI Design',
    image: kioskThumb,
    link: '/work/wayfinding-kiosk',
    color: '#eeeff4'
  },
  {
    id: 'ssi',
    title: 'Stereotyping Social Interactions',
    category: 'VR Development • UI Design',
    image: ssiThumb,
    link: '/work/ssi',
    color: '#e3e3e3'
  },
  {
    id: 'project-fantasy',
    title: 'Project Fantasy',
    category: 'Game UI • Technical Art',
    image: fantasyThumb,
    link: '/work/project-fantasy',
    color: '#2b2f3a'
  }
];

const experience = [
  {
    org: 'Sera.io',
    role: 'Frontend Web Developer Intern',
    summary: 'Built React/TypeScript features for a smart budgeting platform, including onboarding flows, analytics dashboards, and a landing page redesign.',
    link: '/work/sera'
  },
  {
    org: 'Nano|Human Interfaces Lab @ Lehigh University',
    role: 'VR Software Engineer & Co-Lab Manager',
    summary: 'Built a HoloLens mixed reality training simulation for lab microscopes and AR visualizations that supported faculty grant applications.',
    link: '/work/nhi'
  },
  {
    org: 'Stereotyping Social Interactions Lab (SSI)',
    role: 'VR Software Engineer & Researcher',
    summary: 'Built Unity VR environments for social psychology research and designed the onboarding UI that guides non-gamers through each study.',
    link: '/work/ssi'
  },
  {
    org: 'Research in Virtual Reality Lab (RiVR)',
    role: 'VR Educational Simulation Developer',
    summary: 'Ported environmental education simulations from WebGL and Quest 1 to modern Quest headsets, and maintained the lab website.',
    link: '/work/rivr'
  },
  {
    org: 'FUKUSHIMA Lab, Nagoya Institute of Technology',
    role: 'International Computer Graphics Researcher',
    summary: 'Reproduced and validated Gaussian Fourier Pyramid image-filtering algorithms in MATLAB and presented the findings to research labs in Japan.',
    link: '/work/fukushima'
  }
];

const Home = () => {
  const currentYear = new Date().getFullYear();

  // Define the style for the "Read Case Study" links here
  const subtleLinkStyle = {
    display: 'inline-block', 
    marginTop: '10px', 
    fontSize: '0.9rem', 
    color: '#666', 
    textDecoration: 'underline',
    fontWeight: '500',
    cursor: 'pointer'
  };

  useEffect(() => {
    initGradient();

    let ticking = false;

    const updateTimeline = () => {
      const wrappers = document.querySelectorAll('.timeline-wrapper');

      wrappers.forEach((wrapper) => {
        const blueLine = wrapper.querySelector('.timeline-track-blue');
        const dots = wrapper.querySelectorAll('.timeline-dot');

        if (!blueLine) return;

        const rect = wrapper.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (rect.bottom < 0 || rect.top > windowHeight) return;

        const startOffset = windowHeight * 0.55; 
        const distFromTop = startOffset - rect.top;
        const maxHeight = wrapper.offsetHeight;

        const activeHeight = Math.max(0, Math.min(distFromTop, maxHeight));
        
        blueLine.style.height = `${activeHeight}px`;

        dots.forEach((dot) => {
          const item = dot.closest('.timeline-item');
          if (item) {
            const itemTop = item.offsetTop - 10;
            const box = item.querySelector('.project-card');

            if (activeHeight >= itemTop) {
              if (!dot.classList.contains('active')) {
                dot.classList.add('active');
                if (box) box.classList.add('active');
              }
            } else {
              if (dot.classList.contains('active')) {
                dot.classList.remove('active');
                if (box) box.classList.remove('active');
              }
            }
          }
        });
      });
      
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateTimeline);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll);
    updateTimeline();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header 
        className="hero-header"
        style={{ 
          background: 'linear-gradient(135deg, #7C9ED9 0%, #E3F988 100%)',
          position: 'relative',
          width: '100%',
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          marginBottom: '4rem'
        }}
      >
        <canvas id="fluid-canvas" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, opacity: 0, transition: 'opacity 2.0s ease' }}></canvas>
        <div className="hero-content" style={{ position: 'relative', zIndex: 2, color: 'white', textAlign: 'center' }}>
          <h1>Hello, I'm Michele Murata!</h1>
          <p>Frontend Developer & VR Engineer: Focused on Human Factors, Simulation, and UI/UX.</p>
        </div>
        <div className="webgl-badge" aria-hidden="true">
          <span>Header rendered with WebGL</span>
        </div>
      </header>

      <div className="container">
        
        <section style={{ maxWidth: '800px', margin: '0 auto 4rem auto', textAlign: 'center' }}>
           <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontFamily: 'Mukta, sans-serif' }}>About Me</h2>
           <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: '#555' }}>
             I'm studying Computer Science at Lehigh, with a Graphic Design minor because I care as much about how things feel as 
             how they work. Right now I'm obsessed with finding real uses for emerging tech.
           </p>
        </section>

        {/* --- FEATURED WORK SECTION --- */}
        <section className="featured-work-section" style={{ marginBottom: '6rem' }}>
          <h3 style={{ textAlign: 'center', fontSize: '1.8rem', marginBottom: '3rem', fontFamily: 'Mukta, sans-serif', textTransform: 'uppercase', letterSpacing: '2px', color: '#333' }}>
            Featured Case Studies
          </h3>
          
          <div className="portfolio-grid">
            {caseStudies.map((project) => (
              <Link to={project.link} key={project.id} className="portfolio-card">
                <div className="portfolio-image-wrapper" style={{ backgroundColor: project.color }}>
                  {project.image ? (
                    <img src={project.image} alt={project.title} className="portfolio-image" />
                  ) : (
                    <div className="portfolio-placeholder">
                      <span>{project.title} Preview</span>
                    </div>
                  )}
                </div>
                <div className="portfolio-info">
                  <h3 className="portfolio-title">{project.title}</h3>
                  <p className="portfolio-category">{project.category}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>


        <h3 style={{ textAlign: 'center', fontSize: '1.8rem', marginBottom: '3rem', fontFamily: 'Mukta, sans-serif', textTransform: 'uppercase', letterSpacing: '2px', color: '#333' }}>
          Experience
        </h3>

        <div className="timeline-wrapper" style={{ marginBottom: '4rem' }}>
          <div className="timeline-track-gray"></div>
          <div className="timeline-track-blue"></div>

          {experience.map((job) => (
            <div className="timeline-item" key={job.org}>
              <div className="timeline-marker"><div className="timeline-dot"></div></div>
              <div className="timeline-content">
                <div className="project-card">
                  <h3 style={{ marginBottom: '0.2rem' }}>{job.org}</h3>
                  <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '0.75rem', marginTop: 0 }}>{job.role}</p>
                  <p style={{ margin: 0 }}>{job.summary}</p>
                  {job.link && <Link to={job.link} style={subtleLinkStyle}>Read More →</Link>}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
          <Link to="/work" className="cta-button" style={{ background: '#7C9ED9', color: '#fff' }}>
            View All Work →
          </Link>
        </div>

        {/* Call-To-Action & Footer */}
        <div className="container footer-cta-container">
          <div className="cta-card" style={{ background: '#7C9ED9', boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}>
            <div className="cta-content">
              <h2>Get in Touch</h2>
              <p>
                I'm currently looking for new opportunities in software engineering and VR.
                Have a project in mind or just want to say hi? My inbox is open.
              </p>
              <a href="mailto:michele.h.murata@gmail.com" className="cta-button">
                Shoot an Email
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-grid">
            <div className="footer-col brand-col">
              <h3>Michele Murata</h3>
              <p className="footer-tagline">Crafting immersive web & VR experiences.</p>
            </div>
            <div className="footer-col links-col">
              <h4>Explore</h4>
              <nav>
                <Link to="/">Home</Link>
                <Link to="/work">Work</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
              </nav>
            </div>
            <div className="footer-col social-col">
              <h4>Connect</h4>
              <div className="footer-socials">
                <SocialLinks />
              </div>
            </div>
          </div>
          <div className="container copyright-row">
            <p>© {currentYear} Michele Murata. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;