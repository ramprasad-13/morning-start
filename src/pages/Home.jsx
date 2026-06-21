import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  // ─── STATE FOR DONATION WIDGET ───
  const [activeTab, setActiveTab] = useState('give'); // 'give' or 'sponsor'
  const [frequency, setFrequency] = useState('monthly'); // 'monthly', 'once', 'quarterly'
  const [amount, setAmount] = useState(50);
  const [isCustom, setIsCustom] = useState(false);

  // ─── SERVERLESS STRIPE REDIRECT FUNCTION ───
  const handleServerlessDonation = () => {
    // 1. Set your Stripe Payment Link here directly (Payment links are safely public)
    const stripeLink = import.meta.env.VITE_STRIPE_PAYMENT_LINK; // Replace with your actual Stripe link
    
    // 2. Validate the link exists
    if (!stripeLink || stripeLink.includes("test_your_link_here")) {
      alert("Please add your actual Stripe Payment Link to the code or .env file!");
      return;
    }

    // 3. Ensure we have a valid amount
    const finalAmount = parseFloat(amount);
    if (isNaN(finalAmount) || finalAmount <= 0) {
      alert("Please enter a valid donation amount.");
      return;
    }

    // 4. Stripe expects the prefilled amount in cents (e.g., $50 = 5000)
    const amountInCents = Math.round(finalAmount * 100);
    
    // 5. Redirect the user to Stripe's secure hosted checkout
    window.location.href = `${stripeLink}?prefilled_amount=${amountInCents}`;
  };

  return (
    <div className="w-full">
      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section id="home" className="hero">
        <div className="hero-layout">
          {/* COL 1: Copy */}
          <div className="hero-copy-panel">
            <div className="hero-eyebrow">Hope rises every morning in Africa</div>
            <h1>Bringing <em>hope</em> and <span className="teal-word">light</span> to the heart of Africa.</h1>
            <p className="hero-lead">For over two decades, Morning Star has rescued children, built schools and clinics, and walked alongside communities — turning sunrise into lifelong opportunity.</p>
            <div className="hero-cta-row">
              <button onClick={handleServerlessDonation} className="btn btn-orange">
                <i className="fas fa-heart"></i> Give Today
              </button>
              <a href="#OurFourPillars" className="btn btn-outline-t">
                <i className="fas fa-compass"></i> Explore Our Work
              </a>
            </div>
          </div>

          {/* COL 2: Story carousel */}
          <div className="hero-visual-panel" id="heroCarousel">
            <div className="story-slides" id="storySlides">
              <div className="story-slide" style={{ backgroundImage: "url('/images/banner-4.jpg')" }}>
                <div className="slide-caption">
                  <span className="slide-tag">Education</span>
                  <h3>Empowering Children Through Learning</h3>
                  <p>After-school programs reaching 1,840+ students across remote regions.</p>
                </div>
              </div>
              <div className="story-slide" style={{ backgroundImage: "url('/images/healthcare.png')" }}>
                <div className="slide-caption">
                  <span className="slide-tag" style={{ background: 'var(--teal)' }}>Healthcare</span>
                  <h3>Care That Reaches Every Village</h3>
                  <p>4 clinics and mobile units — 23,410 patient visits and counting.</p>
                </div>
              </div>
              <div className="story-slide" style={{ backgroundImage: "url('/images/CommunityOutreach.png')" }}>
                <div className="slide-caption">
                  <span className="slide-tag" style={{ background: 'var(--gold-d)' }}>Outreach</span>
                  <h3>Clean Water for 14,200 People</h3>
                  <p>37 wells drilled. Communities transformed. Futures secured.</p>
                </div>
              </div>
              <div className="story-slide" style={{ backgroundImage: "url('/images/ChildRescue&OrphanCare.png')" }}>
                <div className="slide-caption">
                  <span className="slide-tag" style={{ background: '#7C3AED' }}>Child Rescue</span>
                  <h3>Safe Homes for 247 Children</h3>
                  <p>Emergency rescue and family-style homes across East Africa.</p>
                </div>
              </div>
            </div>
            <button className="cs-btn cs-prev" id="csPrev"><i className="fas fa-chevron-left"></i></button>
            <button className="cs-btn cs-next" id="csNext"><i className="fas fa-chevron-right"></i></button>
            <div className="cs-dots" id="csDots"></div>
          </div>

          {/* COL 3: Donate / Sponsor widget */}
          <div className="hero-donate-panel" id="heroDonatePanel">
            <div className="hero-eyebrow" style={{ marginBottom: '1rem' }}>give with confidence</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.5rem,2vw,1.4rem)', fontWeight: 800, lineHeight: 1.15, color: 'var(--navy)', marginBottom: '2rem' }}>
              Create your impact today
            </h2>
            <div className="hdp-tabs">
              <button className={`hdp-tab ${activeTab === 'give' ? 'on' : ''}`} onClick={() => setActiveTab('give')}>Give Today</button>
              <button className={`hdp-tab ${activeTab === 'sponsor' ? 'on' : ''}`} onClick={() => setActiveTab('sponsor')}>Sponsor a Child</button>
            </div>

            <div className={`hdp-panel ${activeTab === 'give' ? 'on' : ''}`} style={{ display: activeTab === 'give' ? 'block' : 'none' }}>
              <div className="hdp-freq">
                <button className={`hdp-freq-btn ${frequency === 'monthly' ? 'on' : ''}`} onClick={() => setFrequency('monthly')}>Monthly</button>
                <button className={`hdp-freq-btn ${frequency === 'once' ? 'on' : ''}`} onClick={() => setFrequency('once')}>One-Time</button>
                <button className={`hdp-freq-btn ${frequency === 'quarterly' ? 'on' : ''}`} onClick={() => setFrequency('quarterly')}>Quarterly</button>
              </div>
              <div className="hdp-amt-grid">
                {[25, 42, 50, 100, 250].map((val) => (
                  <button 
                    key={val} 
                    className={`hdp-amt-btn ${!isCustom && amount === val ? 'on' : ''}`} 
                    onClick={() => { setIsCustom(false); setAmount(val); }}
                  >
                    ${val}
                  </button>
                ))}
                <button className={`hdp-amt-btn ${isCustom ? 'on' : ''}`} onClick={() => { setIsCustom(true); setAmount(''); }}>Other</button>
              </div>
              {isCustom && (
                <div className="hdp-custom-wrap">
                  <span className="hdp-custom-prefix">$</span>
                  <input type="number" className="hdp-custom-inp show" style={{ display: 'block' }} placeholder="Enter amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
                </div>
              )}
              <div className="hdp-impact" id="hdpImpactMsg"><strong>${amount || '0'}</strong> provides a child's monthly education, meals &amp; healthcare.</div>
              <select className="hdp-desig" id="hdpDesig" defaultValue="greatest">
                <option value="greatest">Greatest Need (recommended)</option>
                <option value="rescue">Child Rescue &amp; Orphanage</option>
                <option value="education">Education</option>
                <option value="healthcare">Healthcare</option>
                <option value="community">Community Outreach</option>
              </select>
              <button className="hdp-cta" onClick={handleServerlessDonation}>
                <i className="fas fa-heart"></i> <span id="hdpCtaLabel">Give ${amount || '0'} / {frequency === 'monthly' ? 'month' : frequency === 'once' ? 'today' : 'quarter'}</span>
              </button>
              <div className="hdp-trust">
                <i className="fas fa-lock"></i> 256-bit SSL &nbsp;·&nbsp;
                <i className="fas fa-receipt"></i> Tax receipt provided
              </div>
              <div className="hdp-alt-giving-row">
                <button className="hdp-alt-btn"><i className="fas fa-box-open"></i> Gift In-Kind</button>
                <button className="hdp-alt-btn"><i className="fab fa-bitcoin"></i> Crypto / DAF</button>
                <button className="hdp-alt-btn"><i className="fas fa-file-signature"></i> Pledge</button>
              </div>
            </div>

            <div className={`hdp-panel ${activeTab === 'sponsor' ? 'on' : ''}`} style={{ display: activeTab === 'sponsor' ? 'block' : 'none' }}>
              <div style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.5)', marginBottom: '.85rem', lineHeight: 1.5 }}>
                Choose the program pathway that speaks to your heart. Your monthly gift sustains an entire community of care.
              </div>
              <div className="hdp-sponsor-paths">
                <div className="hdp-path on" id="hdpPathEdu">
                  <div className="hdp-path-header">
                    <div className="hdp-path-icon" style={{ background: 'rgba(232,179,57,.15)' }}>
                      <i className="fas fa-graduation-cap" style={{ color: 'var(--gold)', fontSize: '.95rem' }}></i>
                    </div>
                    <div>
                      <div className="hdp-path-title">Education Sponsorship</div>
                      <div className="hdp-path-tag" style={{ color: 'var(--gold)' }}>Help a child stay in school</div>
                    </div>
                  </div>
                  <div className="hdp-path-bullets">
                    <div className="hdp-path-bullet"><i className="fas fa-check" style={{ color: 'var(--gold)' }}></i> School fees, uniforms &amp; books</div>
                    <div className="hdp-path-bullet"><i className="fas fa-check" style={{ color: 'var(--gold)' }}></i> After-school tutoring &amp; mentorship</div>
                    <div className="hdp-path-bullet"><i className="fas fa-check" style={{ color: 'var(--gold)' }}></i> Two daily meals on school days</div>
                  </div>
                  <div className="hdp-path-price">
                    <span className="hdp-path-amount">$30</span>
                    <span className="hdp-path-period">/ month</span>
                  </div>
                </div>

                <div className="hdp-path" id="hdpPathRescue">
                  <div className="hdp-path-header">
                    <div className="hdp-path-icon" style={{ background: 'rgba(15,110,110,.18)' }}>
                      <i className="fas fa-home" style={{ color: 'var(--teal-l)', fontSize: '.95rem' }}></i>
                    </div>
                    <div>
                      <div className="hdp-path-title">Child Rescue &amp; Orphanage</div>
                      <div className="hdp-path-tag" style={{ color: '#7ECACA' }}>Help a child receive safe, holistic care</div>
                    </div>
                  </div>
                  <div className="hdp-path-bullets">
                    <div className="hdp-path-bullet"><i className="fas fa-check" style={{ color: '#7ECACA' }}></i> Safe family-style home &amp; house parents</div>
                    <div className="hdp-path-bullet"><i className="fas fa-check" style={{ color: '#7ECACA' }}></i> Full education, healthcare &amp; nutrition</div>
                    <div className="hdp-path-bullet"><i className="fas fa-check" style={{ color: '#7ECACA' }}></i> Vocational training &amp; life skills</div>
                  </div>
                  <div className="hdp-path-price">
                    <span className="hdp-path-amount">$42</span>
                    <span className="hdp-path-period">/ month</span>
                    <span className="hdp-path-badge">Most Popular</span>
                  </div>
                </div>
              </div>

              <button className="hdp-sponsor-cta" id="hdpSponsorCta" onClick={handleServerlessDonation}>
                <i className="fas fa-heart"></i> <span id="hdpSponsorCtaLabel">Support Education — $30/mo</span>
              </button>
              <div className="hdp-sponsor-note">Monthly · Cancel anytime · Tax-deductible receipt</div>
              <div style={{ marginTop: '.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.5rem', fontSize: '.65rem', color: 'rgba(255,255,255,.3)' }}>
                <i className="fas fa-lock" style={{ color: 'var(--teal)', fontSize: '.68rem' }}></i> Secure 256-bit SSL &nbsp;·&nbsp; 501(c)(3)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          TRUST STRIP
      ══════════════════════════════════════ */}
      <div className="trust-strip">
        <div className="container">
          <div className="trust-inner">
            <div className="trust-badge">
              <div className="trust-icon o"><i className="fas fa-certificate"></i></div>
              <div>
                <div className="trust-badge-title">501(c)(3) Certified</div>
                <div className="trust-badge-sub">Registered US Nonprofit</div>
              </div>
            </div>
            <div className="trust-badge">
              <div className="trust-icon g"><i className="fas fa-star"></i></div>
              <div>
                <div className="trust-badge-title">4-Star Charity Navigator</div>
                <div className="trust-badge-sub">Top-rated organization</div>
              </div>
            </div>
            <div className="trust-badge">
              <div className="trust-icon t"><i className="fas fa-shield-alt"></i></div>
              <div>
                <div className="trust-badge-title">Candid Platinum Seal</div>
                <div className="trust-badge-sub">Full Transparency Verified</div>
              </div>
            </div>
            <div className="trust-badge">
              <div className="trust-icon o"><i className="fas fa-lock"></i></div>
              <div>
                <div className="trust-badge-title">Secure Giving</div>
                <div className="trust-badge-sub">256-bit SSL Encryption</div>
              </div>
            </div>
            <div className="trust-badge">
              <div className="trust-icon g"><i className="fas fa-percentage"></i></div>
              <div>
                <div className="trust-badge-title">89¢ of Every $1</div>
                <div className="trust-badge-sub">Direct to programs</div>
              </div>
            </div>
            <div className="trust-badge">
              <div className="trust-icon t"><i className="fas fa-users"></i></div>
              <div>
                <div className="trust-badge-title">45+ Partners</div>
                <div className="trust-badge-sub">Churches &amp; Businesses</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          STATS BAND
      ══════════════════════════════════════ */}
      <div className="stats-band">
        <div className="container">
          <div className="stats-inner">
            <div>
              <div className="stat-num" data-target="23410" data-suffix="">23,410</div>
              <div className="stat-lbl">Lives Reached</div>
            </div>
            <div className="stat-div">
              <div className="stat-num" data-target="247" data-suffix="">247</div>
              <div className="stat-lbl">Children Housed</div>
            </div>
            <div className="stat-div">
              <div className="stat-num" data-target="1840" data-suffix="">1,840</div>
              <div className="stat-lbl">Students Enrolled</div>
            </div>
            <div className="stat-div">
              <div className="stat-num" data-target="8920" data-suffix="">8,920</div>
              <div className="stat-lbl">Patients Treated</div>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          ABOUT SUB-NAV
      ══════════════════════════════════════ */}
      <div className="about-subnav">
        <div className="container">
          <div className="asn-inner">
            <a href="#OurFourPillars" className="asn-link active"><i className="fas fa-columns"></i> Our Four Pillars</a>
            <a href="#PressingNeeds" className="asn-link"><i className="fas fa-triangle-exclamation"></i> Pressing Needs</a>
            <a href="#ChildSponsorship" className="asn-link"><i className="fas fa-gift"></i> Child Sponsorship</a>
            <a href="#Transparent" className="asn-link"><i className="fas fa-handshake"></i> Transparent</a>
            <a href="#ImpactStories" className="asn-link"><i className="fas fa-book-open"></i> Impact Stories</a>
            <a href="#Testimonials" className="asn-link"><i className="fas fa-comments"></i> Testimonials</a>
            <a href="#GiveHope" className="asn-link"><i className="fas fa-heart"></i> Give Hope</a>
            <a href="#GetInvolved" className="asn-link"><i className="fas fa-hands-helping"></i> Get Involved</a>
            <a href="#VideoLibrary" className="asn-link"><i className="fas fa-video"></i> Video Library</a>
            <a href="#News&Updates" className="asn-link"><i className="fas fa-newspaper"></i> News & Updates</a>
            <a href="#FAQs" className="asn-link"><i className="fas fa-circle-question"></i> FAQs</a>
            <a href="#Contact" className="asn-link"><i className="fas fa-envelope"></i> Contact</a>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          PROGRAMS — Four Pillars
      ══════════════════════════════════════ */}
      <section id="OurFourPillars" className="section s-orange-l">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>Our Four Pillars</div>
          </div>
          <h2 className="sec-title">Where hope takes root.</h2>
          <p className="sec-sub">Every program is rooted in long relationships with the communities we serve. We don't parachute in. We stay.</p>
          <div className="pillars-grid">
            <div className="pillar-card reveal" style={{ '--pillar-color': 'var(--orange)' }}>
              <div className="pillar-icon" style={{ background: 'var(--orange-l)' }}>
                <i className="fas fa-graduation-cap" style={{ color: 'var(--orange)', fontSize: '1.4rem' }}></i>
              </div>
              <div className="pillar-tagline" style={{ color: 'var(--orange)' }}>From classroom to college</div>
              <h3 className="pillar-name">Education</h3>
              <p className="pillar-desc">Schools, scholarships, libraries, and digital literacy programs that prepare a generation to lead their communities forward.</p>
              <div className="pillar-metrics">
                <div className="pillar-metric"><div className="pillar-metric-val">1,840</div><div className="pillar-metric-lbl">Students Enrolled</div></div>
                <div className="pillar-metric"><div className="pillar-metric-val">12</div><div className="pillar-metric-lbl">Schools Built</div></div>
                <div className="pillar-metric"><div className="pillar-metric-val">184</div><div className="pillar-metric-lbl">Scholarships</div></div>
              </div>
              <a href="#" className="pillar-link" style={{ color: 'var(--orange)' }}>Learn more <i className="fas fa-arrow-right"></i></a>
            </div>
            
            <div className="pillar-card reveal" style={{ '--pillar-color': 'var(--teal)', transitionDelay: '.08s' }}>
              <div className="pillar-icon" style={{ background: 'var(--teal-l)' }}>
                <i className="fas fa-stethoscope" style={{ color: 'var(--teal)', fontSize: '1.4rem' }}></i>
              </div>
              <div className="pillar-tagline" style={{ color: 'var(--teal)' }}>Care that reaches every village</div>
              <h3 className="pillar-name">Healthcare</h3>
              <p className="pillar-desc">Clinics, mobile health units, maternal care, and telemedicine partnerships that bring quality healthcare to remote communities.</p>
              <div className="pillar-metrics">
                <div className="pillar-metric"><div className="pillar-metric-val">23,410</div><div className="pillar-metric-lbl">Patient Visits</div></div>
                <div className="pillar-metric"><div className="pillar-metric-val">4</div><div className="pillar-metric-lbl">Clinics</div></div>
                <div className="pillar-metric"><div className="pillar-metric-val">8,920</div><div className="pillar-metric-lbl">Vaccinations</div></div>
              </div>
              <a href="#" className="pillar-link" style={{ color: 'var(--teal)' }}>Learn more <i className="fas fa-arrow-right"></i></a>
            </div>

            <div className="pillar-card reveal" style={{ '--pillar-color': 'var(--gold)', transitionDelay: '.16s' }}>
              <div className="pillar-icon" style={{ background: 'var(--gold-l)' }}>
                <i className="fas fa-heart" style={{ color: 'var(--gold)', fontSize: '1.4rem' }}></i>
              </div>
              <div className="pillar-tagline" style={{ color: 'var(--gold)' }}>Safe homes for the most vulnerable</div>
              <h3 className="pillar-name">Child Rescue &amp; Orphanage</h3>
              <p className="pillar-desc">Rescuing children from exploitation and providing loving, family-style homes with education, healthcare, and dignity.</p>
              <div className="pillar-metrics">
                <div className="pillar-metric"><div className="pillar-metric-val">247</div><div className="pillar-metric-lbl">Children Housed</div></div>
                <div className="pillar-metric"><div className="pillar-metric-val">8</div><div className="pillar-metric-lbl">Homes Operating</div></div>
                <div className="pillar-metric"><div className="pillar-metric-val">62</div><div className="pillar-metric-lbl">Reunified Families</div></div>
              </div>
              <a href="#" className="pillar-link" style={{ color: 'var(--gold)' }}>Learn more <i className="fas fa-arrow-right"></i></a>
            </div>

            <div className="pillar-card reveal" style={{ '--pillar-color': 'var(--text)', transitionDelay: '.24s' }}>
              <div className="pillar-icon" style={{ background: 'var(--text-llt)' }}>
                <i className="fas fa-hands-helping" style={{ color: 'var(--text)', fontSize: '1.4rem' }}></i>
              </div>
              <div className="pillar-tagline" style={{ color: 'var(--text)' }}>Lifting communities together</div>
              <h3 className="pillar-name">Community Outreach</h3>
              <p className="pillar-desc">Clean water, food security, livelihood training, and women's empowerment programs that create lasting change.</p>
              <div className="pillar-metrics">
                <div className="pillar-metric"><div className="pillar-metric-val">14,200</div><div className="pillar-metric-lbl">People Served</div></div>
                <div className="pillar-metric"><div className="pillar-metric-val">37</div><div className="pillar-metric-lbl">Wells Drilled</div></div>
                <div className="pillar-metric"><div className="pillar-metric-val">920</div><div className="pillar-metric-lbl">Trainees</div></div>
              </div>
              <a href="#" className="pillar-link" style={{ color: 'var(--text)' }}>Learn more <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PRESSING NEEDS
      ══════════════════════════════════════ */}
      <section id="PressingNeeds" className="section s-white">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>Pressing Needs</div>
          </div>
          <h2 className="sec-title">Right now, this matters.</h2>
          <p className="sec-sub">Time-sensitive opportunities where your gift creates immediate, measurable change.</p>
          <div className="campaigns-grid">
            <div className="camp-card reveal">
              <img src="/images/roof.jpg" alt="Generator for Bukavu Clinic" className="camp-img" />
              <div className="camp-body">
                <span className="camp-urgency urg-orange">Healthcare</span>
                <h3>Generator for the Bukavu Clinic</h3>
                <p>Power outages are disrupting patient care and surgeries. A reliable generator restores full clinic operations for 23,000+ patients.</p>
                <div className="prog-bar-wrap">
                  <div className="prog-bar pb-orange" id="pb1" style={{ width: '44%' }} data-pct="44"></div>
                </div>
                <div className="camp-meta"><span className="raised">$1,850 raised</span><span>Goal: $4,200</span></div>
                <button onClick={handleServerlessDonation} className="btn btn-orange btn-sm" style={{ width: '100%', justifyContent: 'center' }}>Fund This Need <i className="fas fa-arrow-right"></i></button>
              </div>
            </div>
            <div className="camp-card reveal" style={{ transitionDelay: '.1s' }}>
              <img src="/images/breath.jpg" alt="School Supplies" className="camp-img" />
              <div className="camp-body">
                <span className="camp-urgency urg-teal">Education</span>
                <h3>School Supplies for 400 Students</h3>
                <p>Books, uniforms, and materials for 400 students ahead of the new school term. Every child deserves to start the year equipped.</p>
                <div className="prog-bar-wrap">
                  <div className="prog-bar pb-teal" id="pb2" style={{ width: '78%' }} data-pct="78"></div>
                </div>
                <div className="camp-meta"><span className="raised">$6,200 raised</span><span>Goal: $8,000</span></div>
                <button onClick={handleServerlessDonation} className="btn btn-teal btn-sm" style={{ width: '100%', justifyContent: 'center' }}>Fund This Need <i className="fas fa-arrow-right"></i></button>
              </div>
            </div>
            <div className="camp-card reveal" style={{ transitionDelay: '.2s' }}>
              <img src="/images/banner-water-wells.jpg" alt="Drought Response" className="camp-img" />
              <div className="camp-body">
                <span className="camp-urgency urg-gold">Community Outreach</span>
                <h3>Emergency Food Relief — Drought Response</h3>
                <p>Drought conditions are threatening food security for over 5,000 families in the Kakuma region. Immediate relief is critical.</p>
                <div className="prog-bar-wrap">
                  <div className="prog-bar pb-gold" id="pb3" style={{ width: '74%' }} data-pct="74"></div>
                </div>
                <div className="camp-meta"><span className="raised">$18,400 raised</span><span>Goal: $25,000</span></div>
                <button onClick={handleServerlessDonation} className="btn btn-gold btn-sm" style={{ width: '100%', justifyContent: 'center' }}>Fund This Need <i className="fas fa-arrow-right"></i></button>
              </div>
            </div>
            <div className="camp-card reveal" style={{ transitionDelay: '.2s' }}>
              <img src="/images/banner-water-wells.jpg" alt="Drought Response" className="camp-img" />
              <div className="camp-body">
                <span className="camp-urgency urg-text">Child Rescue & Orphanage</span>
                <h3>Emergency Food Relief — Drought Response</h3>
                <p>Drought conditions are threatening food security for over 5,000 families in the Kakuma region. Immediate relief is critical.</p>
                <div className="prog-bar-wrap">
                  <div className="prog-bar pb-text" id="pb4" style={{ width: '99%' }} data-pct="99"></div>
                </div>
                <div className="camp-meta"><span className="raised">$17,400 raised</span><span>Goal: $35,000</span></div>
                <button onClick={handleServerlessDonation} className="btn btn-text btn-sm" style={{ width: '100%', justifyContent: 'center' }}>Fund This Need <i className="fas fa-arrow-right"></i></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CHILD SPONSORSHIP
      ══════════════════════════════════════ */}
      <section id="ChildSponsorship" className="section" style={{ backgroundImage: "url('/images/background-edu.svg')", backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'inline-block', background: 'var(--gold)', color: 'var(--charcoal)', padding: '.3rem 1rem', borderRadius: '99px', fontSize: '.68rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: '1.1rem' }}>Child Sponsorship</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2rem,4vw,2.8rem)', fontWeight: 800, lineHeight: 1.15, color: '#fff', marginBottom: '.9rem' }}>Two ways to change a child's future.</h2>
            <p style={{ fontSize: '.97rem', color: 'rgba(255,255,255,.78)', lineHeight: 1.82, maxWidth: '560px', margin: '0 auto' }}>Choose the program pathway that speaks to your heart. Both routes deliver holistic, long-term transformation — your monthly gift keeps the door open.</p>
          </div>

          <div className="sponsorship-pathways" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2.5rem' }}>
            {/* PATHWAY 1 */}
            <div className="reveal-left" style={{ background: 'rgba(255,255,255,.07)', border: '1.5px solid rgba(232,179,57,.35)', borderRadius: 'var(--rad-lg)', padding: '2.25rem 2rem 2rem', transition: '.25s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '.85rem', marginBottom: '1.25rem' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '.85rem', background: 'rgba(232,179,57,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <i className="fas fa-graduation-cap" style={{ color: 'var(--gold)', fontSize: '1.3rem' }}></i>
                </div>
                <div>
                  <div style={{ fontSize: '.62rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--gold)', marginBottom: '.2rem' }}>Pathway 1</div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', fontWeight: 800, color: '#fff', lineHeight: 1.2 }}>Education Sponsorship</h3>
                </div>
              </div>
              <p style={{ fontSize: '.88rem', color: 'rgba(255,255,255,.72)', lineHeight: 1.72, marginBottom: '1.25rem', fontStyle: 'italic' }}>"Help a child stay in school."</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.6rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem', fontSize: '.82rem', color: 'rgba(255,255,255,.8)' }}><i className="fas fa-check-circle" style={{ color: 'var(--gold)', fontSize: '.78rem', flexShrink: 0 }}></i> School fees, uniforms &amp; books</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem', fontSize: '.82rem', color: 'rgba(255,255,255,.8)' }}><i className="fas fa-check-circle" style={{ color: 'var(--gold)', fontSize: '.78rem', flexShrink: 0 }}></i> After-school tutoring &amp; digital literacy</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem', fontSize: '.82rem', color: 'rgba(255,255,255,.8)' }}><i className="fas fa-check-circle" style={{ color: 'var(--gold)', fontSize: '.78rem', flexShrink: 0 }}></i> Two daily meals on school days</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem', fontSize: '.82rem', color: 'rgba(255,255,255,.8)' }}><i className="fas fa-check-circle" style={{ color: 'var(--gold)', fontSize: '.78rem', flexShrink: 0 }}></i> Dedicated mentor relationship</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '.75rem', padding: '1rem 0', borderTop: '1px solid rgba(255,255,255,.12)', borderBottom: '1px solid rgba(255,255,255,.12)', marginBottom: '1.5rem' }}>
                <div style={{ textAlign: 'center' }}><div style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--gold)', lineHeight: 1 }}>1,840</div><div style={{ fontSize: '.58rem', textTransform: 'uppercase', letterSpacing: '.07em', color: 'rgba(255,255,255,.45)', marginTop: '.2rem' }}>Students enrolled</div></div>
                <div style={{ textAlign: 'center' }}><div style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--gold)', lineHeight: 1 }}>184</div><div style={{ fontSize: '.58rem', textTransform: 'uppercase', letterSpacing: '.07em', color: 'rgba(255,255,255,.45)', marginTop: '.2rem' }}>Scholarships active</div></div>
                <div style={{ textAlign: 'center' }}><div style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--gold)', lineHeight: 1 }}>12</div><div style={{ fontSize: '.58rem', textTransform: 'uppercase', letterSpacing: '.07em', color: 'rgba(255,255,255,.45)', marginTop: '.2rem' }}>Schools built</div></div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '.75rem' }}>
                <div><span style={{ fontFamily: 'var(--serif)', fontSize: '2rem', fontWeight: 800, color: 'var(--gold)' }}>$30</span><span style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.5)', marginLeft: '.25rem' }}>/ month</span></div>
                <button onClick={handleServerlessDonation} className="btn btn-gold" style={{ padding: '.65rem 1.4rem', fontSize: '.85rem' }}><i className="fas fa-graduation-cap"></i> Sponsor Education</button>
              </div>
            </div>

            {/* PATHWAY 2 */}
            <div className="reveal-right" style={{ background: 'rgba(255,255,255,.07)', border: '1.5px solid rgba(255,255,255,.18)', borderRadius: 'var(--rad-lg)', padding: '2.25rem 2rem 2rem', transition: '.25s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '.85rem', marginBottom: '1.25rem' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '.85rem', background: 'rgba(255,255,255,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <i className="fas fa-home" style={{ color: '#fff', fontSize: '1.3rem' }}></i>
                </div>
                <div>
                  <div style={{ fontSize: '.62rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', color: 'rgba(255,255,255,.55)', marginBottom: '.2rem' }}>Pathway 2</div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.35rem', fontWeight: 800, color: '#fff', lineHeight: 1.2 }}>Child Rescue &amp; Orphanage</h3>
                </div>
              </div>
              <p style={{ fontSize: '.88rem', color: 'rgba(255,255,255,.72)', lineHeight: 1.72, marginBottom: '1.25rem', fontStyle: 'italic' }}>"Help a child receive safe, holistic care."</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.6rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem', fontSize: '.82rem', color: 'rgba(255,255,255,.8)' }}><i className="fas fa-check-circle" style={{ color: '#7ECACA', fontSize: '.78rem', flexShrink: 0 }}></i> Safe family-style home &amp; house parents</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem', fontSize: '.82rem', color: 'rgba(255,255,255,.8)' }}><i className="fas fa-check-circle" style={{ color: '#7ECACA', fontSize: '.78rem', flexShrink: 0 }}></i> Full education, healthcare &amp; nutrition</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem', fontSize: '.82rem', color: 'rgba(255,255,255,.8)' }}><i className="fas fa-check-circle" style={{ color: '#7ECACA', fontSize: '.78rem', flexShrink: 0 }}></i> Trauma counselling &amp; emotional support</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem', fontSize: '.82rem', color: 'rgba(255,255,255,.8)' }}><i className="fas fa-check-circle" style={{ color: '#7ECACA', fontSize: '.78rem', flexShrink: 0 }}></i> Vocational training &amp; life-skills development</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '.75rem', padding: '1rem 0', borderTop: '1px solid rgba(255,255,255,.12)', borderBottom: '1px solid rgba(255,255,255,.12)', marginBottom: '1.5rem' }}>
                <div style={{ textAlign: 'center' }}><div style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', fontWeight: 800, color: '#7ECACA', lineHeight: 1 }}>247</div><div style={{ fontSize: '.58rem', textTransform: 'uppercase', letterSpacing: '.07em', color: 'rgba(255,255,255,.45)', marginTop: '.2rem' }}>Children in homes</div></div>
                <div style={{ textAlign: 'center' }}><div style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', fontWeight: 800, color: '#7ECACA', lineHeight: 1 }}>8</div><div style={{ fontSize: '.58rem', textTransform: 'uppercase', letterSpacing: '.07em', color: 'rgba(255,255,255,.45)', marginTop: '.2rem' }}>Family homes</div></div>
                <div style={{ textAlign: 'center' }}><div style={{ fontFamily: 'var(--serif)', fontSize: '1.5rem', fontWeight: 800, color: '#7ECACA', lineHeight: 1 }}>62</div><div style={{ fontSize: '.58rem', textTransform: 'uppercase', letterSpacing: '.07em', color: 'rgba(255,255,255,.45)', marginTop: '.2rem' }}>Families reunified</div></div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '.75rem' }}>
                <div><span style={{ fontFamily: 'var(--serif)', fontSize: '2rem', fontWeight: 800, color: '#7ECACA' }}>$42</span><span style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.5)', marginLeft: '.25rem' }}>/ month</span><span style={{ fontSize: '.6rem', fontWeight: 700, background: 'var(--orange)', color: '#fff', padding: '.15rem .55rem', borderRadius: '99px', marginLeft: '.4rem' }}>Most Popular</span></div>
                <button onClick={handleServerlessDonation} className="btn btn-teal" style={{ padding: '.65rem 1.4rem', fontSize: '.85rem' }}><i className="fas fa-home"></i> Sponsor Care</button>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <Link to="/child-sponsorship" className="btn btn-white">Explore Sponsorship <i className="fas fa-arrow-right"></i></Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          TRANSPARENCY
      ══════════════════════════════════════ */}
      <section id="Transparent" className="section s-orange-l">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>Transparent. Accountable. Audited.</div>
          </div>
          <h2 className="sec-title">89¢ of every dollar reaches the field.</h2>
          <p className="sec-sub">We publish our audited financials, Form 990, and live impact dashboard so anyone — donor, partner, or skeptic — can see exactly where every dollar goes.</p>

          <div className="transparency-grid">
            <div className="transp-card reveal">
              <div className="transp-icon" style={{ background: 'var(--orange-l)' }}><i className="fas fa-bullseye" style={{ color: 'var(--orange)', fontSize: '1.5rem' }}></i></div>
              <div className="transp-num" style={{ color: 'var(--orange)' }}>89%</div>
              <div className="transp-label">Programs</div>
              <div className="transp-sub">Direct service delivery to children, families, and communities in the field</div>
              <div style={{ marginTop: '1rem', background: 'var(--cream-dd)', borderRadius: '99px', height: '6px', overflow: 'hidden' }}>
                <div style={{ width: '89%', height: '100%', background: 'linear-gradient(90deg,var(--gold),var(--orange))', borderRadius: '99px' }}></div>
              </div>
            </div>
            <div className="transp-card reveal" style={{ transitionDelay: '.1s' }}>
              <div className="transp-icon" style={{ background: 'rgba(15,110,110,.12)' }}><i className="fas fa-briefcase" style={{ color: 'var(--teal)', fontSize: '1.5rem' }}></i></div>
              <div className="transp-num" style={{ color: 'var(--teal)' }}>8%</div>
              <div className="transp-label">Administration</div>
              <div className="transp-sub">Organizational operations, financial oversight, and staff management</div>
              <div style={{ marginTop: '1rem', background: 'var(--cream-dd)', borderRadius: '99px', height: '6px', overflow: 'hidden' }}>
                <div style={{ width: '8%', height: '100%', background: 'linear-gradient(90deg,#7ECACA,var(--teal))', borderRadius: '99px' }}></div>
              </div>
            </div>
            <div className="transp-card reveal" style={{ transitionDelay: '.2s' }}>
              <div className="transp-icon" style={{ background: 'rgba(232,179,57,.12)' }}><i className="fas fa-chart-line" style={{ color: 'var(--gold-d)', fontSize: '1.5rem' }}></i></div>
              <div className="transp-num" style={{ color: 'var(--gold-d)' }}>3%</div>
              <div className="transp-label">Fundraising</div>
              <div className="transp-sub">Donor communications, stewardship, and development expenses</div>
              <div style={{ marginTop: '1rem', background: 'var(--cream-dd)', borderRadius: '99px', height: '6px', overflow: 'hidden' }}>
                <div style={{ width: '3%', height: '100%', background: 'linear-gradient(90deg,#F0D070,var(--gold-d))', borderRadius: '99px' }}></div>
              </div>
            </div>

            <div style={{ background: '#fff', borderRadius: 'var(--rad-lg)', padding: '1.75rem', boxShadow: 'var(--sh-sm)' }}>
              <div style={{ fontSize: '.7rem', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text)', marginBottom: '1.25rem' }}>Public Documents</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.7rem' }}>
                <a href="#" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '.75rem 1rem', border: '1.5px solid var(--cream-dd)', borderRadius: '.7rem', textDecoration: 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem' }}><i className="fas fa-file-alt" style={{ color: 'var(--orange)', width: '16px' }}></i><span style={{ fontSize: '.85rem', fontWeight: 600, color: 'var(--charcoal)' }}>Audited Financial Statements</span></div>
                  <i className="fas fa-download" style={{ fontSize: '.75rem', color: 'var(--text-lt)' }}></i>
                </a>
                <a href="#" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '.75rem 1rem', border: '1.5px solid var(--cream-dd)', borderRadius: '.7rem', textDecoration: 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem' }}><i className="fas fa-file-alt" style={{ color: 'var(--orange)', width: '16px' }}></i><span style={{ fontSize: '.85rem', fontWeight: 600, color: 'var(--charcoal)' }}>IRS Form 990</span></div>
                  <i className="fas fa-download" style={{ fontSize: '.75rem', color: 'var(--text-lt)' }}></i>
                </a>
                <a href="#" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '.75rem 1rem', border: '1.5px solid var(--cream-dd)', borderRadius: '.7rem', textDecoration: 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem' }}><i className="fas fa-chart-bar" style={{ color: 'var(--teal)', width: '16px' }}></i><span style={{ fontSize: '.85rem', fontWeight: 600, color: 'var(--charcoal)' }}>Annual Impact Report</span></div>
                  <i className="fas fa-external-link-alt" style={{ fontSize: '.75rem', color: 'var(--text-lt)' }}></i>
                </a>
                <a href="#" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '.75rem 1rem', border: '1.5px solid var(--cream-dd)', borderRadius: '.7rem', textDecoration: 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem' }}><i className="fas fa-users" style={{ color: 'var(--teal)', width: '16px' }}></i><span style={{ fontSize: '.85rem', fontWeight: 600, color: 'var(--charcoal)' }}>Donor Bill of Rights</span></div>
                  <i className="fas fa-external-link-alt" style={{ fontSize: '.75rem', color: 'var(--text-lt)' }}></i>
                </a>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <button className="btn btn-outline-o">View Full Financial Dashboard <i className="fas fa-arrow-right"></i></button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          IMPACT STORIES
      ══════════════════════════════════════ */}
      <section id="ImpactStories" className="section s-white">
        <div className="container">
          <div style={{ textAlign: 'center' }}><div className="eyebrow" style={{ justifyContent: 'center' }}>Impact Stories</div></div>
          <h2 className="sec-title">Lives changed, stories told.</h2>
          <p className="sec-sub">Real stories from the communities we serve.</p>
          <div className="stories-grid">
            <div className="story-card reveal">
              <img src="/images/DSC_0107.jpg" alt="Graduation" className="story-img" />
              <div className="story-body">
                <div className="story-meta"><i className="fas fa-calendar-alt"></i> February 2025 · Education</div>
                <h3>100 Children Graduate from Our After-School Program</h3>
                <p>Our largest graduating class receives certificates and commitments to continued education — each one a first in their family.</p>
                <a href="#" className="btn-link1">Read story <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
            <div className="story-card reveal" style={{ transitionDelay: '.1s' }}>
              <img src="/images/E73A7794.jpg" alt="Mobile Clinic" className="story-img" />
              <div className="story-body">
                <div className="story-meta"><i className="fas fa-calendar-alt"></i> January 2025 · Healthcare</div>
                <h3>Mobile Clinic Reaches 2,000 Remote Families</h3>
                <p>New mobile health units brought vaccinations and prenatal care to villages that had never seen a medical professional before.</p>
                <a href="#" className="btn-link1">Read story <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
            <div className="story-card reveal" style={{ transitionDelay: '.2s' }}>
              <img src="/images/banner-water-wells.jpg" alt="Clean Water" className="story-img" />
              <div className="story-body">
                <div className="story-meta"><i className="fas fa-calendar-alt"></i> December 2024 · Outreach</div>
                <h3>Clean Water Wells Installed in 10 Villages</h3>
                <p>Safe drinking water transforms health outcomes, frees children from daily water-fetching duties, and opens time for education.</p>
                <a href="#" className="btn-link1">Read story <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════ */}
      <section id="Testimonials" className="section s-orange-l">
        <div className="container">
          <div style={{ textAlign: 'center' }}><div className="eyebrow" style={{ justifyContent: 'center' }}>Testimonials</div></div>
          <h2 className="sec-title">Voices from the field.</h2>
          <div className="testi-inner">
            <div className="t-card reveal">
              <div className="t-quote">"</div>
              <p className="t-text">Sponsoring Amani changed my perspective on giving. The quarterly updates showing her school progress make it so personal. I can actually see the difference I'm making.</p>
              <div className="t-author">
                <div className="t-avatar">SK</div>
                <div><div className="t-name">Sarah K.</div><div className="t-role">Monthly Sponsor, USA</div></div>
              </div>
            </div>
            <div className="t-card teal-border reveal" style={{ transitionDelay: '.1s' }}>
              <div className="t-quote" style={{ color: 'var(--teal)' }}>"</div>
              <p className="t-text">The maternity care program was a lifesaver — literally. The compassion and skill of the staff during my delivery was extraordinary. I have a healthy baby today because of MSC.</p>
              <div className="t-author">
                <div className="t-avatar" style={{ background: 'linear-gradient(135deg,var(--teal),var(--teal-d))' }}>FN</div>
                <div><div className="t-name">Fatuma N.</div><div className="t-role">Program Beneficiary, Kenya</div></div>
              </div>
            </div>
            <div className="t-card gold-border reveal" style={{ transitionDelay: '.2s' }}>
              <div className="t-quote" style={{ color: 'var(--gold)' }}>"</div>
              <p className="t-text">Our church took a mission trip with MSC and it was one of the most transformative experiences our congregation has ever shared. The long-term relationships they've built are unlike anything we've seen.</p>
              <div className="t-author">
                <div className="t-avatar" style={{ background: 'linear-gradient(135deg,var(--gold),var(--gold-d))' }}>PC</div>
                <div><div className="t-name">Pastor Charles M.</div><div className="t-role">Church Partner, UK</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          GIVE HOPE
      ══════════════════════════════════════ */}
      <section id="GiveHope" className="section s-white">
        <div className="container">
          <div style={{ textAlign: 'center' }}><div className="eyebrow" style={{ justifyContent: 'center' }}>Give Hope</div></div>
          <h2 className="sec-title">Give hope. Change lives.</h2>
          <p className="sec-sub">Choose the giving method that works best for you.</p>
          <div className="give-grid">
            <div className="give-card reveal">
              <img src="/images/gift.jpg" className="give-img" alt="Monthly Gift" />
              <div className="give-body">
                <h3>Monthly Gift</h3>
                <p>Reliable, recurring giving that compounds impact over time and powers emergency relief.</p>
                <button onClick={handleServerlessDonation} className="btn btn-outline-g btn-sm">Give Monthly</button>
              </div>
            </div>
            <div className="give-card reveal" style={{ transitionDelay: '.1s' }}>
              <img src="/images/sponser.jpeg" className="give-img" alt="Sponsor a Child" />
              <div className="give-body">
                <h3>Sponsor a Child</h3>
                <p>$42/mo covers school, meals, healthcare, and a caring mentor for one specific child.</p>
                <button onClick={handleServerlessDonation} className="btn btn-outline-g btn-sm">Sponsor Today</button>
              </div>
            </div>
            <div className="give-card reveal" style={{ transitionDelay: '.2s' }}>
              <img src="/images/crypto.jpg" className="give-img" alt="Crypto" />
              <div className="give-body">
                <h3>Donate Crypto</h3>
                <p>Bitcoin, Ethereum, USDC &amp; more via secure Coinbase Commerce — fast and tax-efficient.</p>
                <button className="btn btn-outline-g btn-sm">Donate Crypto</button>
              </div>
            </div>
            <div className="give-card reveal" style={{ transitionDelay: '.3s' }}>
              <img src="/images/banner-7.jpg" className="give-img" alt="In-Kind" />
              <div className="give-body">
                <h3>Gift In-Kind</h3>
                <p>Medical equipment, school supplies, professional services — donated goods reach communities directly.</p>
                <button className="btn btn-outline-g btn-sm">Give In-Kind</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          GET INVOLVED
      ══════════════════════════════════════ */}
      <section id="GetInvolved" className="section s-orange-l">
        <div className="container">
          <div style={{ textAlign: 'center' }}><div className="eyebrow" style={{ justifyContent: 'center' }}>Get Involved</div></div>
          <h2 className="sec-title">Join us in this journey<br />of empowerment &amp; hope.</h2>
          <p className="sec-sub">Many ways to contribute — find the path that fits you.</p>
          <div className="involve-grid">
            <div id="volunteer" className="inv-card reveal">
              <div style={{ overflow: 'hidden' }}><img src="/images/volunteer.jpg" className="inv-img" alt="Volunteer" /></div>
              <div className="inv-body">
                <h3>Volunteer</h3>
                <p>Events, internships, board service, and on-the-ground projects — bring your skills and your time.</p>
                <button className="btn btn-outline-t btn-sm">See Opportunities</button>
              </div>
            </div>
            <div id="sponsorship" className="inv-card reveal" style={{ transitionDelay: '.1s' }}>
              <div style={{ overflow: 'hidden' }}><img src="/images/sponsorship.jpg" className="inv-img" alt="Sponsorship" /></div>
              <div className="inv-body">
                <h3>Sponsorship</h3>
                <p>Commit to regular giving for a child, a program, or a community project and watch it grow.</p>
                <button onClick={handleServerlessDonation} className="btn btn-outline-t btn-sm">Explore Sponsorship</button>
              </div>
            </div>
            <div id="partnership" className="inv-card reveal" style={{ transitionDelay: '.2s' }}>
              <div style={{ overflow: 'hidden' }}><img src="/images/partnership.jpg" className="inv-img" alt="Partnership" /></div>
              <div className="inv-body">
                <h3>Partnership</h3>
                <p>Churches &amp; businesses: mission trips, matching gifts, and co-sponsorship initiatives for lasting impact.</p>
                <button className="btn btn-outline-t btn-sm">Partner With Us</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          VIDEO LIBRARY
      ══════════════════════════════════════ */}
      <section id="VideoLibrary" className="section s-white">
        <div className="container">
          <div style={{ textAlign: 'center' }}><div className="eyebrow" style={{ justifyContent: 'center' }}>Video Library</div></div>
          <h2 className="sec-title">See the work. Feel the impact.</h2>
          <p className="sec-sub">Watch how your support becomes real change on the ground.</p>
          <div className="video-grid">
            <div className="vid-card reveal">
              <div className="vid-thumb">
                <img src="/images/video-2.png" alt="Education Video" />
                <div className="play-btn"><div className="play-circle"><i className="fas fa-play"></i></div></div>
              </div>
              <div className="vid-body">
                <div className="eyebrow" style={{ fontSize: '.65rem' }}>Education</div>
                <h3>Transforming Lives Through Learning</h3>
                <p>See how our after-school programs are changing futures for hundreds of children across East Africa.</p>
                <a href="#" className="btn-link1">Watch now <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
            <div className="vid-card reveal" style={{ transitionDelay: '.1s' }}>
              <div className="vid-thumb">
                <img src="/images/healthcare.png" alt="Healthcare Video" />
                <div className="play-btn"><div className="play-circle"><i className="fas fa-play"></i></div></div>
              </div>
              <div className="vid-body">
                <div className="eyebrow orange" style={{ fontSize: '.65rem' }}>Healthcare</div>
                <h3>Mobile Clinics in Remote Villages</h3>
                <p>Watch our team bring essential medical care to families who've never had access before.</p>
                <a href="#" className="btn-link1">Watch now <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
            <div className="vid-card reveal" style={{ transitionDelay: '.2s' }}>
              <div className="vid-thumb">
                <img src="/images/video-3.png" alt="Sponsorship Video" />
                <div className="play-btn"><div className="play-circle"><i className="fas fa-play"></i></div></div>
              </div>
              <div className="vid-body">
                <div className="eyebrow orange" style={{ fontSize: '.65rem' }}>Sponsorship</div>
                <h3>Meet Mercy — A Sponsored Child's Journey</h3>
                <p>See firsthand how monthly sponsorship changes a child's world, year after year.</p>
                <a href="#" className="btn-link1">Watch now <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          REPORTS BAND
      ══════════════════════════════════════ */}
      <div id="reports" className="reports-band" style={{ backgroundImage: "url('/images/background-edu.svg')", backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <div className="reports-inner">
            <div className="reports-copy">
              <h2>Annual Reports &amp; Financials</h2>
              <p>Transparency and accountability — download our latest impact reports.</p>
            </div>
            <div className="reports-btns">
              <button className="btn btn-ghost-w"><i className="fas fa-file-pdf"></i> 2025 Impact Report</button>
              <button className="btn btn-white"><i className="fas fa-file-alt"></i> Financial Summary</button>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          NEWS & UPDATES
      ══════════════════════════════════════ */}
      <section id="News&Updates" className="section s-orange-l">
        <div className="container">
          <div style={{ textAlign: 'center' }}><div className="eyebrow" style={{ justifyContent: 'center' }}>News &amp; Updates</div></div>
          <h2 className="sec-title">Hope, in your inbox.</h2>
          <p className="sec-sub">One monthly story, one impact update, zero spam. Unsubscribe anytime.</p>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', maxWidth: '440px', margin: '0 auto 3rem' }}>
            <div className="news-subscribe-row" style={{ display: 'flex', gap: '.5rem', width: '100%' }}>
              <input type="email" className="form-input" placeholder="your@email.com" style={{ borderRadius: '99px', flex: 1 }} />
              <button className="btn btn-orange" style={{ whiteSpace: 'nowrap' }}>Subscribe</button>
            </div>
          </div>
          <div className="news-grid">
            <div className="news-card reveal">
              <div className="news-icon o"><i className="fas fa-newspaper"></i></div>
              <div>
                <h3>Quarterly Newsletter</h3>
                <p>Read our latest impact stories, project updates, and upcoming mission trip schedules.</p>
                <a href="#" className="btn-link1">Subscribe <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
            <div className="news-card reveal" style={{ transitionDelay: '.1s' }}>
              <div className="news-icon o"><i className="fas fa-calendar-alt"></i></div>
              <div>
                <h3>Light the Way Annual Gala 2026</h3>
                <p>Join us November 14, 2026 in New York for an unforgettable evening of celebration, stories, and impact. Limited seats.</p>
                <a href="#" className="btn-link1">Get Tickets <i className="fas fa-arrow-right"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FAQ
      ══════════════════════════════════════ */}
      <section id="FAQs" className="section s-white">
        <div className="container">
          <div style={{ textAlign: 'center' }}><div className="eyebrow" style={{ justifyContent: 'center' }}>FAQs</div></div>
          <h2 className="sec-title">Frequently asked questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <button className="faq-q open" onClick={(e) => window.toggleFAQ && window.toggleFAQ(e.currentTarget)}>
                <span><i className="fas fa-gift" style={{ color: 'var(--teal)', marginRight: '.6rem' }}></i>How does Morning Star Center decide which programs receive funding?</span>
                <i className="fas fa-chevron-down chev-d"></i>
              </button>
              <div className="faq-a open">
                <p>Gifts flow through board-approved budgets and field leadership priorities. Donors can designate gifts to a specific program or direct them to Greatest Need.</p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q" onClick={(e) => window.toggleFAQ && window.toggleFAQ(e.currentTarget)}>
                <span><i className="fas fa-child" style={{ color: 'var(--teal)', marginRight: '.6rem' }}></i>Can I restrict my gift to a specific child, program, or campaign?</span>
                <i className="fas fa-chevron-down chev-d"></i>
              </button>
              <div className="faq-a">
                <p>Yes. Our donation flow includes a designation step where you can direct your gift to a specific program, an active campaign, or a sponsored child.</p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q" onClick={(e) => window.toggleFAQ && window.toggleFAQ(e.currentTarget)}>
                <span><i className="fas fa-receipt" style={{ color: 'var(--teal)', marginRight: '.6rem' }}></i>Are donations tax-deductible?</span>
                <i className="fas fa-chevron-down chev-d"></i>
              </button>
              <div className="faq-a">
                <p>Yes. Morning Star Center is a registered 501(c)(3) nonprofit. All monetary and in-kind donations are tax-deductible.</p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q" onClick={(e) => window.toggleFAQ && window.toggleFAQ(e.currentTarget)}>
                <span><i className="fab fa-bitcoin" style={{ color: 'var(--teal)', marginRight: '.6rem' }}></i>What payment methods are supported?</span>
                <i className="fas fa-chevron-down chev-d"></i>
              </button>
              <div className="faq-a">
                <p>We accept credit/debit cards, bank transfer (ACH/EFT), PayPal, Venmo, Donor-Advised Fund (DAF) grants, stock transfers, and cryptocurrency.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CONTACT
      ══════════════════════════════════════ */}
      <section id="Contact" className="section s-orange-l">
        <div className="container">
          <div style={{ textAlign: 'center' }}><div className="eyebrow" style={{ justifyContent: 'center' }}>Contact</div></div>
          <h2 className="sec-title">Get in touch</h2>
          <div className="contact-form">
            <div className="contact-info-card">
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--charcoal)', marginBottom: '1.4rem' }}>We'd love to hear from you.</h3>
              <div className="ci-row"><div className="ci-icon"><i className="fas fa-map-marker-alt"></i></div><div><strong>Location</strong><span>Nairobi, Kenya &nbsp;/&nbsp; USA</span></div></div>
              <div className="ci-row"><div className="ci-icon"><i className="fas fa-envelope"></i></div><div><strong>Email</strong><span>hello@msc-africa.org</span></div></div>
              <div className="ci-row"><div className="ci-icon"><i className="fas fa-phone-alt"></i></div><div><strong>Phone</strong><span>+254 700 123 456</span></div></div>
              
              <div style={{ marginTop: '1.75rem', background: 'var(--white)', borderRadius: 'var(--rad)', padding: '1.25rem 1.4rem', boxShadow: 'var(--sh-sm)' }}>
                <div style={{ fontSize: '.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--orange)', marginBottom: '.75rem' }}>Connect with us</div>
                <div style={{ display: 'flex', gap: '.6rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                  <a href="https://www.facebook.com/mscafrica" target="_blank" rel="noreferrer" style={{ width: '36px', height: '36px', borderRadius: '.5rem', background: 'var(--navy)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.85rem' }}><i className="fab fa-facebook-f"></i></a>
                  <a href="https://www.instagram.com/mscafrica" target="_blank" rel="noreferrer" style={{ width: '36px', height: '36px', borderRadius: '.5rem', background: 'var(--navy)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.85rem' }}><i className="fab fa-instagram"></i></a>
                </div>
                <div style={{ fontSize: '.78rem', color: 'var(--text-lt)' }}><i className="fas fa-clock" style={{ color: 'var(--orange)', marginRight: '.35rem' }}></i> We respond within 1–2 business days</div>
              </div>
            </div>

            <div style={{ background: '#fff', borderRadius: 'var(--rad-lg)', padding: '2.25rem 2rem', boxShadow: 'var(--sh-sm)' }}>
              <div className="contact-form-1">
                <div><label style={{ fontSize: '.78rem', fontWeight: 700, color: 'var(--charcoal)', display: 'block', marginBottom: '.4rem' }}>Full name</label><input type="text" className="form-input" /></div>
                <div><label style={{ fontSize: '.78rem', fontWeight: 700, color: 'var(--charcoal)', display: 'block', marginBottom: '.4rem' }}>Email</label><input type="email" className="form-input" /></div>
              </div>
              <div className="contact-form-1">
                <div><label style={{ fontSize: '.78rem', fontWeight: 700, color: 'var(--charcoal)', display: 'block', marginBottom: '.4rem' }}>Phone</label><input type="tel" className="form-input" /></div>
                <div>
                  <label style={{ fontSize: '.78rem', fontWeight: 700, color: 'var(--charcoal)', display: 'block', marginBottom: '.4rem' }}>Topic</label>
                  <select className="form-input" id="cf-topic">
                    <option value="">Select topic</option>
                    <option value="donation">Donation or receipt question</option>
                    <option value="gik">Gift In-Kind donation</option>
                  </select>
                </div>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '.78rem', fontWeight: 700, color: 'var(--charcoal)', display: 'block', marginBottom: '.4rem' }}>Message</label>
                <textarea className="form-input" rows="5"></textarea>
              </div>
              <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap-reverse' }}>
                <button className="contact-submit" style={{ flex: 1, minWidth: '160px' }}>Send Message <i className="fas fa-arrow-right"></i></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;