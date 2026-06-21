import React from 'react';
import { Link } from 'react-router-dom';

const AboutUs = () => {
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
            <Link to="#">About Us</Link>
            <span className="sep"><i className="fas fa-chevron-right"></i></span>
            <span className="current">Morning Star Center</span>
          </nav>
        </div>
      </div>

      {/* ══════════════════════════════════════
         PAGE HERO
      ══════════════════════════════════════ */}
      <section className="page-hero">
        <div className="page-hero-bg"></div>
        <div className="page-hero-pattern"></div>
        <div className="container page-hero-inner">
          <div style={{ maxWidth: '680px' }}>
            <div className="ph-eyebrow">About Morning Star Center</div>
            <h1>Bringing <em>Hope</em> to<br />the Heart of Africa</h1>
            <p>Morning Star Center for Social Progress is a US 501(c)(3) nonprofit dedicated to transforming lives in Africa's most underprivileged communities — through education, healthcare, child rescue, and outreach.</p>
            <div className="ph-meta">
              <div className="ph-meta-item"><i className="fas fa-map-marker-alt"></i> Nairobi, Kenya &amp; USA</div>
              <div className="ph-meta-item"><i className="fas fa-calendar"></i> Established 2005</div>
              <div className="ph-meta-item"><i className="fas fa-certificate"></i> 501(c)(3) Nonprofit</div>
            </div>
          </div>
          {/* Floating stat accent */}
          <div className="ph-accent">
            <div className="ph-acc-num">20+</div>
            <div className="ph-acc-lbl">Years of Service</div>
            <div className="ph-acc-div"></div>
            <div className="ph-acc-num" style={{ fontSize: '2rem' }}>5K+</div>
            <div className="ph-acc-lbl">Lives Transformed</div>
            <div className="ph-acc-div"></div>
            <div className="ph-acc-num" style={{ fontSize: '2rem' }}>45+</div>
            <div className="ph-acc-lbl">Partner Organizations</div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
         ABOUT SUB-NAV
      ══════════════════════════════════════ */}
      <div className="about-subnav">
        <div className="container">
          <div className="asn-inner">
            <a href="#overview" className="asn-link active"><i className="fas fa-info-circle"></i> Overview</a>
            <a href="#mission" className="asn-link"><i className="fas fa-bullseye"></i> Mission &amp; Vision</a>
            <a href="#values" className="asn-link"><i className="fas fa-gem"></i> Core Values</a>
            <a href="#approach" className="asn-link"><i className="fas fa-layer-group"></i> Our Approach</a>
            <a href="#history" className="asn-link"><i className="fas fa-history"></i> Our Story</a>
            <a href="#trust" className="asn-link"><i className="fas fa-shield-alt"></i> Accountability</a>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
         OVERVIEW
      ══════════════════════════════════════ */}
      <section id="overview" className="section s-orange-l">
        <div className="container">
          <div className="overview-grid">
            {/* Text */}
            <div className="ov-text reveal-left">
              <div className="eyebrow">Who We Are</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.8rem,3.5vw,2.5rem)', fontWeight: 800, color: 'var(--charcoal)', lineHeight: 1.18, marginBottom: '1.5rem', textAlign: 'left' }}>
                A beacon of hope in<br />Africa's most vulnerable<br />communities
              </h2>
              <p>Morning Star Center for Social Progress (MSC) is a US 501(c)(3) Nonprofit Organization dedicated to bringing hope to and transforming lives in the heart of Africa's underprivileged communities.</p>
              <p>Through comprehensive programs in education, healthcare, child rescue, and outreach, MSC is not just meeting immediate needs — it is paving the way toward self-sufficiency and a brighter future. As a nonpartisan, nonprofit beacon of hope, MSC stands committed to uplifting every individual and community in need, starting with the most vulnerable.</p>
              <p>Our approach is holistic, addressing multiple facets of life to foster true community advancement. We believe every person carries an inherent potential and unique purpose, and it is our mission to nurture and protect that.</p>
              
              <div className="motto-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '.65rem', background: 'var(--white)', border: '1.5px solid rgba(199,91,18,.18)', padding: '.85rem 1.25rem', borderRadius: '.75rem', marginTop: '.75rem' }}>
                <i className="fas fa-star" style={{ color: 'var(--orange)', fontSize: '1rem', flexShrink: 0 }}></i>
                <span style={{ fontFamily: 'var(--serif)', fontSize: '1rem', fontStyle: 'italic', fontWeight: 700, color: 'var(--orange)' }}>"Bringing Hope to the Heart of Africa."</span>
              </div>
              <div style={{ marginTop: '1.75rem', display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
                <button onClick={() => window.openDonate && window.openDonate('one-time')} className="btn btn-orange">Donate Now <i className="fas fa-arrow-right"></i></button>
                <a href="#mission" className="btn btn-outline-t">Our Mission <i className="fas fa-chevron-down"></i></a>
              </div>
            </div>
            {/* Visual */}
            <div className="ov-visual reveal-right">
              <div className="ov-img-stack">
                <img src="/images/DSC_0107.jpg" alt="Morning Star Center — Community" className="ov-img-main" onError={(e) => e.target.src='https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=700&h=440&fit=crop'} />
                <div className="ov-badge">
                  <div className="bn">20+</div>
                  <div className="bl">Years of<br />Service</div>
                </div>
                <div className="ov-caption">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Serving communities across Kenya &amp; East Africa</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
         IMPACT BAND
      ══════════════════════════════════════ */}
      <div className="impact-band">
        <div className="container">
          <div className="impact-inner">
            <div>
              <div className="imp-num" data-target="5000" data-suffix="+">5,000+</div>
              <div className="imp-lbl">Children Educated</div>
            </div>
            <div className="imp-div">
              <div className="imp-num" data-target="12000" data-suffix="+">12,000+</div>
              <div className="imp-lbl">Medical Visits</div>
            </div>
            <div className="imp-div">
              <div className="imp-num" data-target="850" data-suffix="+">850+</div>
              <div className="imp-lbl">Orphans Supported</div>
            </div>
            <div className="imp-div">
              <div className="imp-num" data-target="45" data-suffix="+">45+</div>
              <div className="imp-lbl">Partner Organizations</div>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
         MISSION · VISION · STATEMENT
      ══════════════════════════════════════ */}
      <section id="mission" className="section s-cream-d">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <div className="eyebrow center">Mission &amp; Vision</div>
          </div>
          <h2 className="sec-title">The foundation we build on</h2>
          <p className="sec-sub">Every program, every decision, and every partnership flows from these core statements — crafted to guide our work and hold us accountable to the communities we serve.</p>
          <div className="mvv-grid">

            {/* Mission */}
            <div className="mvv-card reveal">
              <div className="mvv-top o"></div>
              <div className="mvv-body">
                <div className="mvv-icon o"><i className="fas fa-bullseye"></i></div>
                <div className="mvv-label">Mission Statement</div>
                <h3>Empowering all to fulfill their potential</h3>
                <p>"MSC champions hope to break down barriers, empowering all, especially the vulnerable, to fulfill their potential through education, healthcare, child rescue, and outreach."</p>
                <p style={{ marginTop: '1rem', fontSize: '.88rem', color: 'var(--text-lt)', lineHeight: 1.75 }}>MSC is grounded in the belief that hope should actively dismantle the barriers hindering every individual — especially the most vulnerable — from realizing their full potential and fulfilling the unique purpose they were created for.</p>
              </div>
            </div>

            {/* Vision */}
            <div className="mvv-card reveal" style={{ transitionDelay: '.1s' }}>
              <div className="mvv-top t"></div>
              <div className="mvv-body">
                <div className="mvv-icon t"><i className="fas fa-eye"></i></div>
                <div className="mvv-label">Vision Statement</div>
                <h3>A hopeful, empowered Africa</h3>
                <p>"MSC envisions a hopeful community where education, healthcare, and community outreach empower all to realize their full potential and unique purpose they have been created for."</p>
                <p style={{ marginTop: '1rem', fontSize: '.88rem', color: 'var(--text-lt)', lineHeight: 1.75 }}>Inspired by our motto, MSC envisions a future where every individual transcends barriers to unlock their boundless potential — a continent illuminated by the power of hope.</p>
              </div>
            </div>

            {/* Motto / Approach */}
            <div className="mvv-card reveal" style={{ transitionDelay: '.2s' }}>
              <div className="mvv-top g"></div>
              <div className="mvv-body">
                <div className="mvv-icon g"><i className="fas fa-star"></i></div>
                <div className="mvv-label">Our Motto</div>
                <h3>"Bringing Hope to the Heart of Africa"</h3>
                <p>By establishing the essential foundations of education, healthcare, child rescue, and community outreach, MSC is committed to recognizing and nurturing the inherent potential in each person and community we serve.</p>
                <p style={{ marginTop: '1rem', fontSize: '.88rem', color: 'var(--text-lt)', lineHeight: 1.75 }}>Join us in this noble mission. Together, we can build a legacy of progress, empowerment, and hope across the African continent.</p>
                <div style={{ marginTop: '1.5rem' }}>
                  <button onClick={() => window.openDonate && window.openDonate('one-time')} className="btn-link">Join the mission <i className="fas fa-arrow-right"></i></button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
         CORE VALUES
      ══════════════════════════════════════ */}
      <section id="values" className="section s-orange-l">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <div className="eyebrow center">Core Values</div>
          </div>
          <h2 className="sec-title">The principles that guide us</h2>
          <p className="sec-sub">These four pillars shape how we operate, how we serve, and how we partner with communities across Africa.</p>
          <div className="values-row">
            <div className="val-pill reveal">
              <div className="val-icon o"><i className="fas fa-heart"></i></div>
              <h4>Compassion</h4>
              <p>We lead with genuine care for every person we serve — seeing the human being, not just the need, in every interaction and program.</p>
            </div>
            <div className="val-pill reveal" style={{ transitionDelay: '.1s' }}>
              <div className="val-icon g"><i className="fas fa-shield-alt"></i></div>
              <h4>Integrity</h4>
              <p>We operate with full transparency and accountability — ensuring every dollar donated is stewarded wisely and reported honestly.</p>
            </div>
            <div className="val-pill reveal" style={{ transitionDelay: '.2s' }}>
              <div className="val-icon t"><i className="fas fa-handshake"></i></div>
              <h4>Partnership</h4>
              <p>We believe in multiplying impact through collaboration — building lasting relationships with churches, businesses, communities, and donors.</p>
            </div>
            <div className="val-pill reveal" style={{ transitionDelay: '.3s' }}>
              <div className="val-icon c"><i className="fas fa-fist-raised"></i></div>
              <h4>Empowerment</h4>
              <p>We do not create dependency — we build capacity, self-sufficiency, and dignity, walking alongside communities as they own their progress.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
         OUR APPROACH (How We Work)
      ══════════════════════════════════════ */}
      <section id="approach" className="section s-cream-d">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <div className="eyebrow center">How We Work</div>
          </div>
          <h2 className="sec-title">A holistic, integrated approach</h2>
          <p className="sec-sub">Poverty is never one-dimensional. We address education, health, safety, and community together — because lasting change requires all four.</p>
          <div className="approach-grid">
            <div className="ap-card reveal">
              <div className="ap-icon o"><i className="fas fa-graduation-cap"></i></div>
              <div className="ap-text">
                <h4>Education &amp; Scholarships</h4>
                <p>Access to quality education is the single greatest tool for breaking the cycle of poverty. We fund scholarships, supply learning materials, and run after-school programs so every child has the opportunity to learn and grow.</p>
              </div>
            </div>
            <div className="ap-card reveal" style={{ transitionDelay: '.1s' }}>
              <div className="ap-icon t"><i className="fas fa-heartbeat"></i></div>
              <div className="ap-text">
                <h4>Healthcare &amp; Maternity</h4>
                <p>We operate mobile clinics and maternity programs, bringing prenatal care, vaccinations, and essential medicines to mothers, infants, and families in the most isolated regions — where no hospital exists within reach.</p>
              </div>
            </div>
            <div className="ap-card reveal" style={{ transitionDelay: '.2s' }}>
              <div className="ap-icon g"><i className="fas fa-child"></i></div>
              <div className="ap-text">
                <h4>Child Rescue &amp; Orphan Care</h4>
                <p>For the most vulnerable children — those who have experienced abuse, abandonment, or exploitation — we provide emergency rescue, foster care placement, safe residential homes, and ongoing psychosocial support.</p>
              </div>
            </div>
            <div className="ap-card reveal" style={{ transitionDelay: '.3s' }}>
              <div className="ap-icon c"><i className="fas fa-hands-helping"></i></div>
              <div className="ap-text">
                <h4>Community Outreach &amp; Development</h4>
                <p>Clean water wells, food security programs, vocational training, and community campaigns equip villages with the infrastructure and skills they need to become self-sustaining — not dependent on aid indefinitely.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
         OUR STORY / HISTORY TIMELINE
      ══════════════════════════════════════ */}
      <section id="history" className="section s-orange-l">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }} className="reveal">
            {/* Left: text intro */}
            <div>
              <div className="eyebrow">Our Story</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.8rem,3.5vw,2.4rem)', fontWeight: 800, color: 'var(--charcoal)', lineHeight: 1.2, textAlign: 'left', marginBottom: '1.25rem' }}>
                Two decades of transforming lives, one community at a time
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-mid)', lineHeight: 1.85, marginBottom: '1.1rem' }}>
                Morning Star Center was founded on a simple but radical conviction: that every person in Africa's most vulnerable communities deserves the same opportunity to thrive as anyone else in the world. What began as a small outreach effort has grown into a multi-program organization touching thousands of lives every year.
              </p>
              <p style={{ fontSize: '1rem', color: 'var(--text-mid)', lineHeight: 1.85, marginBottom: '1.5rem' }}>
                From our first after-school program in Nairobi to mobile clinics, clean water projects, and child rescue operations spanning multiple counties, our growth has always been driven by one thing: the needs of the communities we serve.
              </p>
              <button onClick={() => window.openDonate && window.openDonate('one-time')} className="btn btn-orange">Support Our Work <i className="fas fa-arrow-right"></i></button>
            </div>
            {/* Right: timeline */}
            <div>
              <div className="timeline">
                <div className="tl-item">
                  <div className="tl-dot"></div>
                  <div className="tl-year">2005 · Founded</div>
                  <div className="tl-title">MSC is Established</div>
                  <p className="tl-text">Morning Star Center for Social Progress is founded as a US 501(c)(3) nonprofit with a mission to bring hope and transformation to Africa's most underprivileged communities through holistic development.</p>
                </div>
                <div className="tl-item">
                  <div className="tl-dot"></div>
                  <div className="tl-year">2008 · Education</div>
                  <div className="tl-title">First After-School Program Launched</div>
                  <p className="tl-text">Our first structured education program opens in Nairobi, offering after-school tutoring, school supplies, and scholarship support to children from low-income families.</p>
                </div>
                <div className="tl-item">
                  <div className="tl-dot"></div>
                  <div className="tl-year">2012 · Healthcare</div>
                  <div className="tl-title">Mobile Clinic Initiative Begins</div>
                  <p className="tl-text">Recognizing the critical shortage of maternal and infant healthcare in remote areas, MSC launches its first mobile clinic, bringing prenatal care and vaccinations to villages without hospital access.</p>
                </div>
                <div className="tl-item">
                  <div className="tl-dot"></div>
                  <div className="tl-year">2016 · Child Rescue</div>
                  <div className="tl-title">Child Rescue &amp; Safe Homes Program</div>
                  <p className="tl-text">Following growing need, MSC establishes formal child rescue and orphan care operations — including emergency intervention, foster care networks, and safe residential homes for the most vulnerable children.</p>
                </div>
                <div className="tl-item">
                  <div className="tl-dot"></div>
                  <div className="tl-year">2021–Present · Scale</div>
                  <div className="tl-title">Community Outreach &amp; Expansion</div>
                  <p className="tl-text">MSC expands its community outreach with clean water borehole projects, food security programs, and vocational skills training — growing to serve 45+ partner churches and businesses across East Africa.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
         ACCOUNTABILITY & TRUST
      ══════════════════════════════════════ */}
      <section id="trust" className="section s-cream-d">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <div className="eyebrow center">Accountability</div>
          </div>
          <h2 className="sec-title">Trust built on transparency</h2>
          <p className="sec-sub">We believe accountability is not optional — it is the foundation of every donor relationship. Here is how we earn and protect your trust.</p>
          <div className="trust-grid">
            <div className="trust-card reveal">
              <div className="tc-icon o"><i className="fas fa-certificate"></i></div>
              <h4>501(c)(3) Certified</h4>
              <p>Morning Star Center is a fully registered US 501(c)(3) nonprofit organization. All monetary and in-kind donations are tax-deductible, with receipts provided automatically.</p>
            </div>
            <div className="trust-card reveal" style={{ transitionDelay: '.1s' }}>
              <div className="tc-icon g"><i className="fas fa-star"></i></div>
              <h4>Charity Navigator Rated</h4>
              <p>We maintain a 4-star Charity Navigator rating — reflecting our commitment to fiscal responsibility, accountability, and transparent governance in all operations.</p>
            </div>
            <div className="trust-card reveal" style={{ transitionDelay: '.2s' }}>
              <div className="tc-icon t"><i className="fas fa-shield-alt"></i></div>
              <h4>GuideStar Gold Seal</h4>
              <p>Our GuideStar Gold Seal of Transparency verifies that we publicly share our financials, organizational data, and program impact on an ongoing, audited basis.</p>
            </div>
            <div className="trust-card reveal" style={{ transitionDelay: '.3s' }}>
              <div className="tc-icon o"><i className="fas fa-percentage"></i></div>
              <h4>88¢ of Every $1 to Programs</h4>
              <p>We are deeply committed to keeping overhead low. Of every dollar donated, 88 cents goes directly to programs serving communities in Africa — not administration or marketing.</p>
            </div>
            <div className="trust-card reveal" style={{ transitionDelay: '.4s' }}>
              <div className="tc-icon g"><i className="fas fa-file-alt"></i></div>
              <h4>Annual Impact Reports</h4>
              <p>We publish comprehensive annual impact reports and financial summaries every year — fully audited and available for download by any donor, partner, or member of the public.</p>
            </div>
            <div className="trust-card reveal" style={{ transitionDelay: '.5s' }}>
              <div className="tc-icon t"><i className="fas fa-lock"></i></div>
              <h4>Secure &amp; Encrypted Giving</h4>
              <p>All online donations are processed through 256-bit SSL-encrypted gateways. We never store payment card data, and we will never sell or share your personal information.</p>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="#" className="btn btn-outline-t"><i className="fas fa-file-pdf"></i> View Annual Reports</Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
         CTA BAND
      ══════════════════════════════════════ */}
      <div className="cta-band" style={{ backgroundImage: "url('/images/background-edu.svg')", backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <div className="cta-inner">
            <div style={{ display: 'inline-block', background: 'var(--gold)', color: 'var(--charcoal)', padding: '.3rem 1rem', borderRadius: '99px', fontSize: '.68rem', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: '1.1rem' }}>
              Take Action Today
            </div>
            <h2>Every gift lights<br />another <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>star</em></h2>
            <p>Thousands of families across Africa are waiting for the opportunity only your support can provide. Join our community of changemakers and help us grow impact across the continent.</p>
            <div className="cta-btns">
              <button onClick={() => window.openDonate && window.openDonate('one-time')} className="btn btn-white">Donate Today <i className="fas fa-heart"></i></button>
              <Link to="#" className="btn btn-ghost-w">Contact Us <i className="fas fa-arrow-right"></i></Link>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
         ALSO IN ABOUT US (sibling pages)
      ══════════════════════════════════════ */}
      <section className="section s-cream-d">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <div className="eyebrow center">Also in About Us</div>
          </div>
          <h2 className="sec-title">Explore more about MSC</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem', marginTop: '2.5rem' }} className="reveal">
            
            <Link to="#" className="sibling-link" style={{ background: '#fff', borderRadius: 'var(--rad)', padding: '2rem', boxShadow: 'var(--sh-sm)', display: 'flex', flexDirection: 'column', gap: '.75rem', transition: '.25s', borderLeft: '0px solid var(--orange)' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '.7rem', background: 'var(--orange-l)', color: 'var(--orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
                <i className="fas fa-users"></i>
              </div>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--charcoal)' }}>Our Leadership</h3>
              <p style={{ fontSize: '.88rem', color: 'var(--text-mid)', lineHeight: 1.7, minHeight: '72px' }}>Meet the dedicated team and executive leaders driving MSC's mission and strategy on the ground.</p>
              <span style={{ fontSize: '.82rem', fontWeight: 700, color: 'var(--orange)', display: 'flex', alignItems: 'center', gap: '.35rem' }}>Meet the team <i className="fas fa-arrow-right"></i></span>
            </Link>

            <Link to="#" className="sibling-link" style={{ background: '#fff', borderRadius: 'var(--rad)', padding: '2rem', boxShadow: 'var(--sh-sm)', display: 'flex', flexDirection: 'column', gap: '.75rem', transition: '.25s', borderLeft: '0px solid var(--teal)' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '.7rem', background: 'var(--teal-l)', color: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
                <i className="fas fa-sitemap"></i>
              </div>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--charcoal)' }}>Board of Directors</h3>
              <p style={{ fontSize: '.88rem', color: 'var(--text-mid)', lineHeight: 1.7 }}>Our board provides strategic governance, accountability, and oversight to ensure MSC fulfills its mission faithfully.</p>
              <span style={{ fontSize: '.82rem', fontWeight: 700, color: 'var(--teal)', display: 'flex', alignItems: 'center', gap: '.35rem' }}>View board <i className="fas fa-arrow-right"></i></span>
            </Link>

            <Link to="#" className="sibling-link" style={{ background: '#fff', borderRadius: 'var(--rad)', padding: '2rem', boxShadow: 'var(--sh-sm)', display: 'flex', flexDirection: 'column', gap: '.75rem', transition: '.25s', borderLeft: '0px solid var(--gold)' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '.7rem', background: 'var(--gold-l)', color: 'var(--gold-d)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
                <i className="fas fa-folder-open"></i>
              </div>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--charcoal)' }}>Resources</h3>
              <p style={{ fontSize: '.88rem', color: 'var(--text-mid)', lineHeight: 1.7 }}>Download annual reports, financial summaries, newsletters, and educational materials from MSC's program archive.</p>
              <span style={{ fontSize: '.82rem', fontWeight: 700, color: 'var(--gold-d)', display: 'flex', alignItems: 'center', gap: '.35rem' }}>Browse resources <i className="fas fa-arrow-right"></i></span>
            </Link>

          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;