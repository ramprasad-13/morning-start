import React from 'react';
import { Link } from 'react-router-dom';

const SharedLayout = ({ children }) => {
  return (
    <>
      {/* ══ NAVBAR ══ */}
      <nav className="navbar" id="navbar">
        <Link to="/" className="nav-logo">
          <img className="logo-img" src="/images/msc-logo.png" alt="Morning Star Center" 
            onError={(e) => { e.target.style.display='none'; document.getElementById('logoFallback').style.display='flex'; }} />
          <div id="logoFallback" style={{ display: 'none', alignItems: 'center', gap: '.7rem' }}>
            <div className="nav-logo-icon"><i className="fas fa-sun"></i></div>
            <div className="nav-logo-text">
              <span className="nav-logo-name">Morning Star Center</span>
              <span className="nav-logo-sub">Center for Social Progress</span>
            </div>
          </div>
        </Link>

        <button className="hamburger" id="hamburger" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li>
            <Link to="/about-us">About Us <i className="fas fa-chevron-down chev"></i></Link>
            <ul className="dd-menu">
              <li><Link to="/about-us"><span>Morning Star Center</span></Link></li>
              <li><Link to="#"><span>Our Leadership</span></Link></li>
              <li><Link to="#"><span>Board of Directors</span></Link></li>
              <li><Link to="#"><span>Resources</span></Link></li>
            </ul>
          </li>
          <li>
            <Link to="#">Our Programs <i className="fas fa-chevron-down chev"></i></Link>
            <ul className="dd-menu">
              <li><Link to="#"><span>Education</span></Link></li>
              <li><Link to="#"><span>Healthcare</span></Link></li>
              <li><Link to="#"><span>Child Rescue &amp; Orphanage</span></Link></li>
              <li><Link to="#"><span>Community Outreach</span></Link></li>
            </ul>
          </li>
          <li>
            <Link to="#">Impact &amp; Stories <i className="fas fa-chevron-down chev"></i></Link>
            <ul className="dd-menu">
              <li><Link to="#"><span>Stories</span></Link></li>
              <li><Link to="#"><span>Annual Reports</span></Link></li>
              <li><Link to="#"><span>News &amp; Updates</span></Link></li>
            </ul>
          </li>
          <li>
            <Link to="/child-sponsorship">Get Involved <i className="fas fa-chevron-down chev"></i></Link>
            <ul className="dd-menu">
              <li><Link to="#"><span>Volunteer</span></Link></li>
              <li><Link to="/child-sponsorship"><span>Sponsor a Child</span></Link></li>
              <li><Link to="#"><span>Partnership</span></Link></li>
            </ul>
          </li>
          <li>
            <Link to="#">Events <i className="fas fa-chevron-down chev"></i></Link>
            <ul className="dd-menu">
              <li><Link to="#"><span>Annual Gala</span></Link></li>
              <li><Link to="#"><span>Campaigns</span></Link></li>
              <li><Link to="#"><span>Awareness Days</span></Link></li>
            </ul>
          </li>
          <li><Link to="#">FAQs</Link></li>
          <li><Link to="#">Contact Us</Link></li>
          <li>
            <button className="nav-donate" style={{ textDecoration: 'none' }}>
              <i className="fas fa-heart"></i> Give Now
            </button>
          </li>
        </ul>
      </nav>

      {/* Main Content Area */}
      <main>
        {children}
      </main>

      {/* ══ FOOTER ══ */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <img className="logo-img" src="/images/msc-logo.png" alt="Morning Star Center" />
              <p className="fb-desc">Empowering communities across Africa through love, action, and unwavering hope since 2005.</p>
              <div className="soc-row">
                <a href="https://www.facebook.com/mscafrica" className="soc-a" target="_blank" rel="noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                <a href="https://www.instagram.com/mscafrica" className="soc-a" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                <a href="https://www.linkedin.com/company/mscafrica" className="soc-a" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                <a href="#" className="soc-a" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                <a href="#" className="soc-a" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
              </div>
            </div>
            <div>
              <div className="fc-head">Our Programs</div>
              <ul className="fc-links">
                <li><Link to="#">Child Rescue & Orphanage</Link></li>
                <li><Link to="#">Education</Link></li>
                <li><Link to="#">Healthcare</Link></li>
                <li><Link to="#">Community Outreach</Link></li>
              </ul>
            </div>
            <div>
              <div className="fc-head">Get Involved</div>
              <ul className="fc-links">
                <li><Link to="#">Volunteer</Link></li>
                <li><Link to="#">Internships</Link></li>
                <li><Link to="#">Mission Trips</Link></li>
                <li><Link to="#">Partnerships</Link></li>
                <li><Link to="#">Annual Gala</Link></li>
                <li><Link to="#">Donor Login</Link></li>
              </ul>
            </div>
            <div>
              <div className="fc-head">Transparency</div>
              <ul className="fc-links">
                <li><Link to="#">Form 990</Link></li>
                <li><Link to="#">Audited Financials</Link></li>
                <li><Link to="#">Annual Reports</Link></li>
                <li><Link to="#">Donor Bill of Rights</Link></li>
                <li><Link to="#">FAQs</Link></li>
                <li><Link to="#">Contact Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Morning Star Center for Social Progress · 501(c)(3) · EIN 12-3456789 · All gifts are tax-deductible.</span>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <Link to="#">Privacy Policy</Link>
              <Link to="#">Terms of Use</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Put your Donate / GIK Modals here if needed globally */}
    </>
  );
};

export default SharedLayout;