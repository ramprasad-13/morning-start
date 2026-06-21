import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ChildSponsorship = () => {
  // Simple state to handle tab switching just like your custom JS did
  const [activeTab, setActiveTab] = useState('education');

  return (
    <div className="w-full">
      {/* ══════════════════════════════════════
         BREADCRUMB
      ══════════════════════════════════════ */}
      <div className="breadcrumb-bar">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><i className="fas fa-home"></i> Home</Link>
            <span className="sep"><i className="fas fa-chevron-right"></i></span>
            <span className="current">Child Sponsorship</span>
          </nav>
        </div>
      </div>

      {/* ══════════════════════════════════════
         PAGE HERO
      ══════════════════════════════════════ */}
      <section className="sp-hero">
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-block', background: 'var(--orange-l)', color: 'var(--orange)', padding: '.28rem .85rem', borderRadius: '99px', fontSize: '.68rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: '1.1rem' }}>
            Child Sponsorship
          </div>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2.2rem,5vw,3.5rem)', fontWeight: 900, lineHeight: 1.1, color: 'var(--charcoal)', marginBottom: '1rem' }}>
            Help a child learn, heal,<br />grow, and thrive.
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--text-mid)', lineHeight: 1.82, maxWidth: '640px', margin: '0 auto 2.5rem' }}>
            Morning Star Center offers child sponsorship through two essential program pathways: education sponsorship for vulnerable students and holistic care sponsorship through the Child Rescue &amp; Orphanage Program.
          </p>
          
          <div className="sp-tabs">
            <button 
              className={`sp-tab ${activeTab === 'education' ? 'on' : ''}`} 
              onClick={() => setActiveTab('education')}
            >
              Education Sponsorship
            </button>
            <button 
              className={`sp-tab ${activeTab === 'rescue' ? 'on' : ''}`} 
              onClick={() => setActiveTab('rescue')}
            >
              Child Rescue &amp; Orphanage
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
         TAB 1: EDUCATION SPONSORSHIP
      ══════════════════════════════════════ */}
      <div className={`sp-panel ${activeTab === 'education' ? 'on' : 'hidden'}`} id="sp-education">
        <section className="section" style={{ backgroundImage: "url('/images/background-edu.svg')", backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="container">
            <div className="sp-detail-header">
              
              <div style={{ color: '#fff' }}>
                <div style={{ fontSize: '.65rem', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '.75rem' }}>
                  Education Program
                </div>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2rem,4vw,2.8rem)', fontWeight: 800, color: '#fff', lineHeight: 1.18, marginBottom: '1.25rem' }}>
                  Open the door to school and future opportunity.
                </h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
                  <div className="sp-feature">
                    <div className="sp-feature-icon" style={{ background: 'rgba(232,179,57,.18)' }}>
                      <i className="fas fa-book" style={{ color: 'var(--gold)' }}></i>
                    </div>
                    <div>
                      <div className="sp-feature-title" style={{ color: '#fff' }}>Tuition &amp; School Access</div>
                      <div className="sp-feature-desc" style={{ color: 'rgba(255,255,255,.7)' }}>Helps vulnerable children stay enrolled and continue learning without interruption.</div>
                    </div>
                  </div>
                  <div className="sp-feature">
                    <div className="sp-feature-icon" style={{ background: 'rgba(232,179,57,.18)' }}>
                      <i className="fas fa-utensils" style={{ color: 'var(--gold)' }}></i>
                    </div>
                    <div>
                      <div className="sp-feature-title" style={{ color: '#fff' }}>Daily Nutrition</div>
                      <div className="sp-feature-desc" style={{ color: 'rgba(255,255,255,.7)' }}>Provides two hot meals every school day, ensuring children can focus on learning.</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <div style={{ background: 'rgba(255,255,255,.08)', borderRadius: 'var(--rad-lg)', padding: '1.6rem', border: '1px solid rgba(255,255,255,.15)' }}>
                  <div style={{ fontSize: '.65rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
                    Essential Giving Levels
                  </div>
                  
                  <div className="sp-giving-level" style={{ borderColor: 'rgba(255,255,255,.2)', background: 'rgba(255,255,255,.07)' }}>
                    <div><span style={{ fontWeight: 700, color: '#fff' }}>$25 / month</span></div>
                    <button onClick={() => window.openDonate && window.openDonate('sponsor-edu')} style={{ background: 'var(--gold)', color: 'var(--charcoal)', border: 'none', borderRadius: '99px', padding: '.35rem .95rem', fontSize: '.75rem', fontWeight: 700, cursor: 'pointer' }}>Give</button>
                  </div>
                  
                  <div className="sp-giving-level" style={{ borderColor: 'var(--gold)', background: 'rgba(232,179,57,.15)' }}>
                    <div>
                      <span style={{ fontWeight: 700, color: '#fff' }}>$42 / month</span>
                      <span style={{ fontSize: '.62rem', background: 'var(--orange)', color: '#fff', padding: '.1rem .45rem', borderRadius: '99px', marginLeft: '.5rem', fontWeight: 700 }}>Most Popular</span>
                    </div>
                    <button onClick={() => window.openDonate && window.openDonate('sponsor-edu')} style={{ background: 'var(--gold)', color: 'var(--charcoal)', border: 'none', borderRadius: '99px', padding: '.35rem .95rem', fontSize: '.75rem', fontWeight: 700, cursor: 'pointer' }}>Give</button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>

      {/* ══════════════════════════════════════
         TAB 2: CHILD RESCUE
      ══════════════════════════════════════ */}
      <div className={`sp-panel ${activeTab === 'rescue' ? 'on' : 'hidden'}`} id="sp-rescue">
        <section className="section" style={{ backgroundColor: 'var(--navy)' }}>
          <div className="container">
            <div className="sp-detail-header">
              
              <div style={{ color: '#fff' }}>
                <div style={{ fontSize: '.65rem', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#7ECACA', marginBottom: '.75rem' }}>
                  Child Rescue Program
                </div>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2rem,4vw,2.8rem)', fontWeight: 800, color: '#fff', lineHeight: 1.18, marginBottom: '1.25rem' }}>
                  A safe haven and a loving family environment.
                </h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
                  <div className="sp-feature">
                    <div className="sp-feature-icon" style={{ background: 'rgba(15,110,110,.18)' }}>
                      <i className="fas fa-home" style={{ color: '#7ECACA' }}></i>
                    </div>
                    <div>
                      <div className="sp-feature-title" style={{ color: '#fff' }}>Family-Style Care</div>
                      <div className="sp-feature-desc" style={{ color: 'rgba(255,255,255,.7)' }}>Provides a safe home with dedicated house parents for rescued children.</div>
                    </div>
                  </div>
                  <div className="sp-feature">
                    <div className="sp-feature-icon" style={{ background: 'rgba(15,110,110,.18)' }}>
                      <i className="fas fa-heartbeat" style={{ color: '#7ECACA' }}></i>
                    </div>
                    <div>
                      <div className="sp-feature-title" style={{ color: '#fff' }}>Holistic Healing</div>
                      <div className="sp-feature-desc" style={{ color: 'rgba(255,255,255,.7)' }}>Includes trauma counseling, medical care, and continuous emotional support.</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <div style={{ background: 'rgba(255,255,255,.08)', borderRadius: 'var(--rad-lg)', padding: '1.6rem', border: '1px solid rgba(255,255,255,.15)' }}>
                  <div style={{ fontSize: '.65rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#7ECACA', marginBottom: '1rem' }}>
                    Holistic Care Levels
                  </div>
                  
                  <div className="sp-giving-level" style={{ borderColor: 'rgba(255,255,255,.2)', background: 'rgba(255,255,255,.07)' }}>
                    <div><span style={{ fontWeight: 700, color: '#fff' }}>$50 / month</span></div>
                    <button onClick={() => window.openDonate && window.openDonate('sponsor-rescue')} style={{ background: '#7ECACA', color: 'var(--navy)', border: 'none', borderRadius: '99px', padding: '.35rem .95rem', fontSize: '.75rem', fontWeight: 700, cursor: 'pointer' }}>Give</button>
                  </div>
                  
                  <div className="sp-giving-level" style={{ borderColor: '#7ECACA', background: 'rgba(15,110,110,.15)' }}>
                    <div>
                      <span style={{ fontWeight: 700, color: '#fff' }}>$100 / month</span>
                      <span style={{ fontSize: '.62rem', background: 'var(--orange)', color: '#fff', padding: '.1rem .45rem', borderRadius: '99px', marginLeft: '.5rem', fontWeight: 700 }}>Full Support</span>
                    </div>
                    <button onClick={() => window.openDonate && window.openDonate('sponsor-rescue')} style={{ background: '#7ECACA', color: 'var(--navy)', border: 'none', borderRadius: '99px', padding: '.35rem .95rem', fontSize: '.75rem', fontWeight: 700, cursor: 'pointer' }}>Give</button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>

    </div>
  );
};

export default ChildSponsorship;