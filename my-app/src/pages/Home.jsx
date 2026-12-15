import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SocialLinks from '../components/SocialLinks';
import { initGradient } from '../js/gradient-animation';

// --- ASSETS ---
import ssiThumb from '../assets/GrayWhiteUI.png'; 
import seraThumb from '../assets/seradashboard.png'; 

const caseStudies = [
  {
    id: 'sera',
    title: 'Sera Financial',
    category: 'Frontend Architecture • Data Viz',
    image: seraThumb, 
    link: '/work/sera',
    color: '#ebf4ff'
  },
  {
    id: 'ssi',
    title: 'Stereotyping Social Interactions',
    category: 'VR Development • UI Design',
    image: ssiThumb,
    link: '/work/ssi',
    color: '#e3e3e3'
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

        <div className="timeline-wrapper" style={{ marginBottom: '6rem' }}>
          <div className="timeline-track-gray"></div>
          <div className="timeline-track-blue"></div>

          {/* Sera.io */}
          <div className="timeline-item">
            <div className="timeline-marker"><div className="timeline-dot"></div></div>
            <div className="timeline-content">
                <div className="project-card">
                  <h3 style={{ marginBottom: '0.2rem' }}>Sera.io</h3>
                  <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '1rem', marginTop: 0 }}>Frontend Web Developer</p>
                  <p>- Developed and maintained responsive front-end features using React, TypeScript, Tailwind CSS, and Node.js, contributing to a smart budgeting platform that analyzes financial history to automate debt reduction.</p>
                  <p>- Implemented mobile-first UI components and integrated third-party libraries (Recharts, Sonner) to support interactive tours, data visualization (e.g. pie charts), and real-time toast notifications.</p>
                  <p>- Delivered key product features including onboarding flows, influencer analytics dashboards, and landing page redesigns, while resolving UI/UX bugs to improve application performance and usability.</p>
                  
                  <Link to="/work/sera" style={subtleLinkStyle}>Read Case Study →</Link>
                </div>
            </div>
          </div>

          {/* NHI */}
          <div className="timeline-item">
            <div className="timeline-marker"><div className="timeline-dot"></div></div>
            <div className="timeline-content">
                <div className="project-card">
                  <h3 style={{ marginBottom: '0.2rem' }}>Nano|Human Interfaces Laboratory (NHI) @ Lehigh University</h3>
                  <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '1rem', marginTop: 0 }}>VR Software Engineer & Co-Lab Manager</p>
                  <p>- Co-managed lab operations, establishing standard operating procedures (SOPs) for version control and asset organization to streamline workflows for a multi-developer team.</p>
                  <p>- Developed a self-guided Mixed Reality (MR) training simulation on Microsoft HoloLens for FIB and TEM microscopes, replacing manual instruction with interactive spatial lessons to reduce training overhead.</p>
                  <p>- Created AR visualization tools using Adobe Aero to render complex atomic structures (e.g., Ni6W6C) and biological models, directly supporting successful faculty grant applications.</p>
                  <p>- Executed end-to-end photogrammetry pipelines to digitize artifacts, applying mesh optimization techniques to convert high-poly scans into performance-ready assets for mobile AR.</p>
                </div>
            </div>
          </div>

          {/* SSI */}
          <div className="timeline-item">
            <div className="timeline-marker"><div className="timeline-dot"></div></div>
            <div className="timeline-content">
                <div className="project-card">
                  <h3 style={{ marginBottom: '0.2rem' }}>Stereotyping Social Interactions Laboratory (SSI)</h3>
                  <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '1rem', marginTop: 0 }}>VR Software Engineer & Researcher</p>
                  <p>- Served as a software developer during the project's foundational phase, building high-fidelity environments ("VR Coffee Shop," "VR Dorm") in Unity (C#) to facilitate psychological research on several socially stereotyped scenarios.</p>
                  <p>- Engineered immersive mechanics to optimize user comfort, implementing "fade-to-black" transitions to mitigate motion sickness and designing animated spatial UI for intuitive navigation.</p>
                  <p>- Directed motion capture sessions and utilized Reallusion Character Creator to populate scenes with realistic, diverse avatars essential for valid racial study data.</p>
                  <p>- Optimized assets for cross-platform performance, successfully deploying builds to both HTC Vive and Meta Quest 2 hardware.</p>
                  
                  <Link to="/work/ssi" style={subtleLinkStyle}>Read Case Study →</Link>
                </div>
            </div>
          </div>

          {/* RiVR */}
          <div className="timeline-item">
            <div className="timeline-marker"><div className="timeline-dot"></div></div>
            <div className="timeline-content">
                <div className="project-card">
                  <h3 style={{ marginBottom: '0.2rem' }}>Research in Virtual Reality Laboratory (RiVR)</h3>
                   <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '1rem', marginTop: 0 }}>VR Educational Simulation Developer</p>
                  <p>- Aided the technical modernization of the "Lehigh Gap Story" simulation, refactoring legacy code to ensure forward compatibility from Oculus Quest 1 to Quest 3 standards.</p>
                  <p>- Diagnosed and resolved critical errors in the PC-to-VR port of "Watershed Explorers," restoring full immersive functionality for environmental education tools.</p>
                  <p>- Managed source control workflows via PlasticSCM, establishing data integrity protocols for distributed collaboration.</p>
                  <p>- Maintained the lab’s digital presence via Drupal and assisted in data collection pipelines using REDCap.</p>
                </div>
            </div>
          </div>

          {/* FUKUSHIMA */}
          <div className="timeline-item">
            <div className="timeline-marker"><div className="timeline-dot"></div></div>
            <div className="timeline-content">
                <div className="project-card">
                  <h3 style={{ marginBottom: '0.2rem' }}>FUKUSHIMA Laboratory</h3>
                   <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '1rem', marginTop: 0 }}>International Computer Graphics Researcher</p>
                  <p>- Translated existing C++ implementations of Gaussian Fourier Pyramids and Local Laplacian Pyramids into MATLAB, verifying that mathematical outputs were preserved accurately across both implementations.</p>
                  <p>- Utilized MATLAB to validate the mathematical structures of Gaussian and Local Laplacian Pyramid algorithms, confirming correctness of underlying graphics rendering techniques.</p>
                  <p>- Presented findings to multiple research labs, communicating complex multi-scale image processing concepts to diverse academic audiences in a cross-cultural, international environment.</p>
                  <p>- Studied a range of multi-scale image processing methods (including Gaussian Pyramids, Laplacian Pyramids, Local Laplacian Filters, and Fast Local Laplacian Pyramids) as foundational context for the validation work.</p>
                </div>
            </div>
          </div>
        </div>

        {/* PROJECTS */}
        <h3 style={{ textAlign: 'center', fontSize: '1.8rem', marginBottom: '3rem', fontFamily: 'Mukta, sans-serif', textTransform: 'uppercase', letterSpacing: '2px', color: '#333' }}>
          Selected Projects
        </h3>

        <div className="timeline-wrapper" style={{ marginBottom: '6rem' }}>
          <div className="timeline-track-gray"></div>
          <div className="timeline-track-blue"></div>

          {/* Project Fantasy */}
          <div className="timeline-item">
            <div className="timeline-marker"><div className="timeline-dot"></div></div>
            <div className="timeline-content">
                <div className="project-card">
                  <h3 style={{ marginBottom: '0.2rem' }}>Project Fantasy</h3>
                  <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '1rem', marginTop: 0 }}>Game UI & Technical Art (Unreal Engine)</p>
                  <p>- Designed gamepad/keyboard settings screens and an ability HUD for a team-built Unreal Engine action game.</p>
                  <p>- Painted character skin weights, retextured an enemy to match the art style, and built a master decal material system for environments.</p>
                  <p>- Collaborated across art, programming, production, and game design teams through a shared GitHub workflow.</p>

                  <Link to="/work/project-fantasy" style={subtleLinkStyle}>View Project →</Link>
                </div>
            </div>
          </div>

          {/* Book-It Wayfinding Kiosk */}
          <div className="timeline-item">
            <div className="timeline-marker"><div className="timeline-dot"></div></div>
            <div className="timeline-content">
                <div className="project-card">
                  <h3 style={{ marginBottom: '0.2rem' }}>Book-It: Library Wayfinding Kiosk</h3>
                  <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '1rem', marginTop: 0 }}>UX Research & UI Design</p>
                  <p>- Conducted an on-site observation study and competitor analysis to identify how visitors search for books.</p>
                  <p>- Created a user journey map, iterated wireframes through critique, and designed the Book-It brand and style guide.</p>
                  <p>- Delivered a high-fidelity kiosk prototype in Figma with shelf highlighting and a "Call a Librarian" feature.</p>

                  <Link to="/work/wayfinding-kiosk" style={subtleLinkStyle}>Read Case Study →</Link>
                </div>
            </div>
          </div>

          {/* Patient Portal */}
          <div className="timeline-item">
            <div className="timeline-marker"><div className="timeline-dot"></div></div>
            <div className="timeline-content">
                <div className="project-card">
                  <h3 style={{ marginBottom: '0.2rem' }}>Mobile Patient Portal</h3>
                  <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '1rem', marginTop: 0 }}>UX/UI Design & Prototyping</p>
                  <p>- Designed a mobile-first appointment booking flow for a healthcare portal concept, built around a user persona.</p>
                  <p>- Built an interactive Figma prototype with component states, a provider carousel, and an animated confirmation.</p>

                  <Link to="/work/patient-portal" style={subtleLinkStyle}>Read Case Study →</Link>
                </div>
            </div>
          </div>

          {/* Ourion */}
          <div className="timeline-item">
            <div className="timeline-marker"><div className="timeline-dot"></div></div>
            <div className="timeline-content">
                <div className="project-card">
                  <h3 style={{ marginBottom: '0.2rem' }}>Ourion</h3>
                  <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '1rem', marginTop: 0 }}>Computer Vision Startup</p>
                  <p>- Developed a machine learning software solution designed to automate the identification and categorization of recyclable materials to improve waste management efficiency.</p>
                  <p>- Built real-time recognition models using Python and OpenCV to accurately identify plastics (PET, HDPE), paper, glass, and aluminum.</p>
                  <p>- Designed and hosted a frontend web app to allow users to check recycling information for free.</p>
                </div>
            </div>
          </div>

          {/* uniSource */}
          <div className="timeline-item">
            <div className="timeline-marker"><div className="timeline-dot"></div></div>
            <div className="timeline-content">
                <div className="project-card">
                  <h3 style={{ marginBottom: '0.2rem' }}>uniSource</h3>
                  <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '1rem', marginTop: 0 }}>Full Stack Web Platform</p>
                  <p>- Developed a centralized web platform to unify fragmented course and curriculum data for the Computer Science department.</p>
                  <p>- Established a "single source of truth" for all academic program information, to eliminate data inconsistencies across systems.</p>
                  <p>- Engineered features to automatically generate HTML fragments for public-facing web pages, streamlining content updates.</p>
                  <p>- Built logic to detect and report discrepancies between local data and institutional databases.</p>
                  <p>- Implemented secure authentication and role-based authorization for staff and administrators.</p>
                </div>
            </div>
          </div>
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