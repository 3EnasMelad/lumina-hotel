import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Sun, Moon, Globe, Menu, X } from 'lucide-react';

export default function Navbar({ user, darkMode, toggleTheme }) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const toggleLang = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/offers', label: t('nav.offers') },
    { path: '/find-booking', label: t('nav.findBooking') },
    { path: '/contact', label: t('nav.contact') },
  ];

  // ألوان النص: أغمق في الـ Light Mode عشان يظهر واضح
  const textClass = isHomePage && !scrolled 
    ? 'text-white/95 hover:text-white' 
    : 'text-gray-900 dark:text-gray-100 hover:text-lumina-600 dark:hover:text-lumina-400 font-semibold';

  // ألوان الأزرار والأيقونات
  const iconClass = isHomePage && !scrolled 
    ? 'text-white' 
    : 'text-gray-900 dark:text-gray-100';
    
  const iconBgClass = isHomePage && !scrolled 
    ? 'bg-white/20 hover:bg-white/30' 
    : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isHomePage && !scrolled 
        ? 'bg-transparent' 
        : 'bg-white/98 dark:bg-gray-900/98 backdrop-blur-md shadow-md border-b border-gray-100 dark:border-gray-800'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className={`text-2xl font-bold tracking-tight transition ${
            isHomePage && !scrolled ? 'text-white' : 'text-lumina-900 dark:text-lumina-100'
          }`}>
            Lumina<span className="text-lumina-500">Stay</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm transition-colors ${textClass}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button onClick={toggleLang} className={`p-2 rounded-full transition ${iconBgClass}`}>
              <Globe size={16} className={iconClass} />
            </button>
            <button onClick={toggleTheme} className={`p-2 rounded-full transition ${iconBgClass}`}>
              {darkMode 
                ? <Sun size={18} className={iconClass} /> 
                : <Moon size={18} className={iconClass} />
              }
            </button>
            {user ? (
              <Link to="/dashboard" className="flex items-center gap-2">
                <img src={user.avatar} alt="avatar" className="w-8 h-8 rounded-full border-2 border-lumina-500" />
                <span className={`text-sm font-semibold ${isHomePage && !scrolled ? 'text-white' : 'text-gray-900 dark:text-gray-100'}`}>
                  {user.name}
                </span>
              </Link>
            ) : (
              <Link to="/login" className="px-5 py-2 bg-lumina-600 hover:bg-lumina-700 text-white text-sm rounded-full transition font-semibold shadow-sm hover:shadow">
                {t('nav.login')}
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu size={24} className={iconClass} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-800 px-6 py-4 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className="block text-sm font-semibold text-gray-900 dark:text-gray-100 hover:text-lumina-600 dark:hover:text-lumina-400 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-3 pt-3 border-t dark:border-gray-800">
            <button onClick={toggleLang} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 font-medium">
              <Globe size={16} /> {t('theme.lang')}
            </button>
            <button onClick={toggleTheme} className="p-2 rounded-full bg-gray-100 dark:bg-gray-800">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
          {user ? (
  <div className="flex items-center gap-3">
    <Link to="/dashboard" className="flex items-center gap-2">
      <img src={user.avatar} alt="avatar" className="w-8 h-8 rounded-full border-2 border-lumina-500" />
      <span className={`text-sm font-semibold ${isHomePage && !scrolled ? 'text-white' : 'text-gray-900 dark:text-gray-100'}`}>
        {user.name}
      </span>
    </Link>
    <button 
      onClick={onLogout}
      className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition"
    >
      Logout
    </button>
  </div>
) : (
  <Link to="/login" className="px-5 py-2 bg-lumina-600 hover:bg-lumina-700 text-white text-sm rounded-full transition font-semibold">
    {t('nav.login')}
  </Link>
)}
        </div>
      )}
    </nav>
  );
}