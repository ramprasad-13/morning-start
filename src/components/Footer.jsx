import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-gold to-orange flex items-center justify-center">
                <i className="fas fa-sun text-white"></i>
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg">Morning Star Center</span>
                <span className="text-[0.6rem] uppercase tracking-widest text-gold opacity-80">Center for Social Progress</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering communities across Africa through love, action, and unwavering hope since 2005.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange transition"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange transition"><i className="fab fa-instagram"></i></a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange transition"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-gold">Our Programs</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/child-sponsorship" className="hover:text-white transition">Child Rescue & Orphanage</Link></li>
              <li><a href="#" className="hover:text-white transition">Education</a></li>
              <li><a href="#" className="hover:text-white transition">Healthcare</a></li>
              <li><a href="#" className="hover:text-white transition">Community Outreach</a></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-gold">Get Involved</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition">Volunteer</a></li>
              <li><a href="#" className="hover:text-white transition">Mission Trips</a></li>
              <li><a href="#" className="hover:text-white transition">Partnerships</a></li>
              <li><a href="#" className="hover:text-white transition">Annual Gala</a></li>
            </ul>
          </div>

          {/* Links Col 3 */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-gold">Transparency</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition">Form 990</a></li>
              <li><a href="#" className="hover:text-white transition">Audited Financials</a></li>
              <li><a href="#" className="hover:text-white transition">Annual Reports</a></li>
              <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <span>© 2026 Morning Star Center for Social Progress · 501(c)(3) · EIN 12-3456789</span>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;