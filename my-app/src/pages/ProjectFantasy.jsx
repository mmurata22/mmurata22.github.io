import React from 'react';
import { Link } from 'react-router-dom';

import uiGamepad from '../assets/fantasy-ui-1.jpg';
import uiKeyboard from '../assets/fantasy-ui-2.jpg';
import uiHud from '../assets/fantasy-ui-3.jpg';
import rangerInGame from '../assets/fantasy-ranger-ingame.jpg';
import rangerBroken from '../assets/fantasy-ranger-broken.jpg';
import rangerWeights from '../assets/fantasy-ranger-weights.jpg';
import slimeBefore from '../assets/fantasy-slime-before.jpg';
import slimeAfter from '../assets/fantasy-slime-after.jpg';
import decalsScene from '../assets/fantasy-decals-scene.jpg';
import decalsBrowser from '../assets/fantasy-decals-browser.jpg';

const imgStyle = { width: '100%', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' };
const pairGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '2rem' };

const ProjectFantasy = () => {
  return (
    <div className="container page-content">

      {/* --- 0. DISCLAIMER --- */}
      <div className="disclaimer-banner" style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', borderLeft: '4px solid #666' }}>
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#555' }}>
          <strong>Note:</strong> Project Fantasy is an internal, multi-semester game developed by Dallas College game design students.
          The project repository and builds are not publicly available. This page covers my own contributions.
        </p>
      </div>

      {/* --- 1. HEADER --- */}
      <header className="case-study-hero">
        <span className="client-name">Dallas College / Game Design & Development</span>
        <h1 className="page-title">Project Fantasy</h1>
        <p className="lead-text">
          A team-built, top-down arcade action game in Unreal Engine, set in a medieval fantasy world with battle,
          campaign, and survival modes. I worked across UI design,
          character art, materials, and level design, collaborating with programming, art, production, and game design
          teams through a shared GitHub workflow.
        </p>
      </header>

      {/* --- 2. SPECS GRID --- */}
      <div className="project-specs">
        <div className="spec-item">
          <h4>Role</h4>
          <p>UI Designer & Technical Artist</p>
        </div>
        <div className="spec-item">
          <h4>Tools</h4>
          <p>Unreal Engine, GitHub, Illustrator</p>
        </div>
        <div className="spec-item">
          <h4>Context</h4>
          <p>Production Team, Fall 2026</p>
        </div>
        <div className="spec-item">
          <h4>Team</h4>
          <p>Multi-department studio</p>
        </div>
      </div>

      {/* --- 3. FULL SCOPE --- */}
      <div className="scope-section" style={{ marginBottom: '4rem', padding: '2rem', background: '#fff', border: '1px solid #eee', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
        <h3 style={{ marginTop: 0, fontFamily: 'Mukta, sans-serif' }}>My Contributions</h3>
        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', paddingLeft: '1.2rem' }}>
          <li><strong>Game UI:</strong> Designed settings and controls screens for gamepad and keyboard, plus an in-game ability HUD.</li>
          <li><strong>Character Rigging:</strong> Painted skin weights on the newly imported Ranger so the mesh deforms cleanly, and flagged a bow/animation mismatch to the animation team.</li>
          <li><strong>Enemy Retexture:</strong> Retextured the Slime enemy, moving it from a glossy finish to a matte PBR look that fits the game's art style.</li>
          <li><strong>Environment Decals:</strong> Built a master decal material and instances (cracks, holes, smudges) for wall and mesh detail, requested by the art lead.</li>
          <li><strong>Level Design:</strong> Built my own level map within the shared Project Fantasy ecosystem.</li>
          <li><strong>QA & Playtesting:</strong> Playtested all three modes, wrote detailed feedback reports, and recorded live commentary on campaign levels.</li>
        </ul>
      </div>

      <div className="case-study-body">

        {/* --- 4. UI --- */}
        <section className="cs-section">
          <h2>Game UI: Settings & Controls</h2>
          <p>
            I designed the settings screens that teach players the controls for both gamepad and keyboard. The parchment
            panels and serif headers match the game's fantasy tone while keeping each binding easy to scan, with alternating
            row shading so long lists stay readable.
          </p>
          <div className="image-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
            <div className="img-container">
              <img src={uiGamepad} alt="Settings screen showing gamepad controls" style={imgStyle} />
              <p className="caption">Gamepad controls screen.</p>
            </div>
            <div className="img-container">
              <img src={uiKeyboard} alt="Settings screen showing keyboard controls" style={imgStyle} />
              <p className="caption">Keyboard controls screen.</p>
            </div>
          </div>
        </section>

        <section className="cs-section">
          <h2>In-Game Ability HUD</h2>
          <p>
            For the HUD, I drafted ability icons with their key bindings so players can see their attack, block/dodge,
            special attack, jump, and kick at a glance during combat.
          </p>
          <img src={uiHud} alt="In-game HUD showing ability icons and key bindings" style={{ ...imgStyle, marginTop: '1.5rem' }} />
        </section>

        {/* --- 5. ART --- */}
        <section className="cs-section">
          <h2>Character Art: Ranger Skin Weights</h2>
          <p>
            When the Ranger class was first brought into Unreal, its mesh didn't deform correctly: the model "looked funny"
            as soon as it moved. I took on the skin weight painting, adjusting how each part of the mesh follows the skeleton
            and sharing progress recordings with the art team for review as I fixed problem areas.
          </p>
          <p>
            I also flagged that the Ranger carries a longbow but was playing a crossbow animation, and reached out to an
            animator on the team to get a matching longbow animation.
          </p>
          <div style={pairGrid}>
            <div className="img-container">
              <img src={rangerBroken} alt="Ranger mesh with broken skin weights in the Unreal animation preview" style={imgStyle} />
              <p className="caption">Before: unweighted areas tearing and stretching during the run animation.</p>
            </div>
            <div className="img-container">
              <img src={rangerWeights} alt="Ranger in Unreal's skeletal mesh editor with Skin editing tools open" style={imgStyle} />
              <p className="caption">Painting skin weights with Unreal's Skin editing tools.</p>
            </div>
          </div>
          <img src={rangerInGame} alt="Ranger character with longbow in the game level" style={{ ...imgStyle, marginTop: '1.5rem' }} />
          <p className="caption">The Ranger in-game with the longbow.</p>
        </section>

        <section className="cs-section">
          <h2>Enemy Art: Slime Retexture</h2>
          <p>
            The original Slime enemy had a glossy, plasticky finish that stood out from the rest of the game's world.
            I retextured it with new base color, normal, and occlusion/roughness/metallic maps, shifting it to a matte
            look that sits closer to the game's aesthetic. Teammates noted that it fit into the world much better
            alongside the other assets.
          </p>
          <div style={pairGrid}>
            <div className="img-container">
              <img src={slimeBefore} alt="Original glossy red Slime enemy in the level" style={imgStyle} />
              <p className="caption">Before: the original glossy finish.</p>
            </div>
            <div className="img-container">
              <img src={slimeAfter} alt="Retextured matte Slime enemy in the level" style={imgStyle} />
              <p className="caption">After: matte retexture that matches the stylized environment.</p>
            </div>
          </div>
        </section>

        <section className="cs-section">
          <h2>Environment Art: Decal System</h2>
          <p>
            The art lead asked for wall and mesh decals, like dirt smudges, holes, and cracks, to make environments feel
            lived-in. I sourced clean textures, built a master decal material with material instances for each variation
            (three crack styles, two holes, and a smudge), and documented where each one lives in the project so level
            designers can drop them straight into their scenes.
          </p>
          <img src={decalsScene} alt="Crack, hole, and smudge decals applied to a test surface in Unreal" style={{ ...imgStyle, marginTop: '1.5rem' }} />
          <p className="caption">Crack, hole, and smudge decals on a test surface in Unreal.</p>
          <img src={decalsBrowser} alt="Unreal content browser showing the project's Decals folder" style={{ ...imgStyle, marginTop: '1.5rem' }} />
          <p className="caption">The decal materials organized in the project's Art › Materials › Decals folder.</p>
        </section>

        {/* --- 6. COLLABORATION --- */}
        <section className="cs-section">
          <h2>Working in a Studio Pipeline</h2>
          <p>
            Project Fantasy runs like a small studio: every role pulls from and pushes to a shared GitHub repo, and level
            files have to be coordinated so two people never edit the same file at once. As part of production, I ran
            peer reviews with team members from the art, programming, production, and game design departments to share
            progress and gather feedback across disciplines.
          </p>
        </section>

        {/* --- 7. REFLECTION --- */}
        <section className="cs-section">
          <h2>Reflection</h2>
          <p>
            Coming from Unity and VR research, this was my first time working in Unreal inside a large team. The biggest
            lesson was that in a shared project, communication and version control discipline matter as much as the asset
            itself. A great material is useless if it breaks someone else's level.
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

export default ProjectFantasy;
