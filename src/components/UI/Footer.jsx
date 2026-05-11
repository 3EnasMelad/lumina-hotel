import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Lumina<span className="text-lumina-500">Stay</span>
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              {t('home.heroSubtitle')}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-lumina-600 transition text-white">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-lumina-600 transition text-white">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-lumina-600 transition text-white">
                <FaTwitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t('nav.home')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/offers" className="hover:text-lumina-400 transition">{t('nav.offers')}</Link></li>
              <li><Link to="/find-booking" className="hover:text-lumina-400 transition">{t('nav.findBooking')}</Link></li>
              <li><Link to="/contact" className="hover:text-lumina-400 transition">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>support@luminastay.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+20 123 456 7890</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Cairo, Egypt</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-3">Subscribe for exclusive offers</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 border border-gray-700 text-white text-sm focus:outline-none focus:border-lumina-500"
              />
              <button className="px-4 py-2 bg-lumina-600 hover:bg-lumina-700 rounded-r-lg transition">
                →
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>© 2024 Lumina Stay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}