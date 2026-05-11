import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-lumina-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 px-6">
      <motion.div 
        className="text-center max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <AlertCircle size={80} className="mx-auto text-lumina-600 mb-6" />
        <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          {t('common.notFound') || 'Page not found'}
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-lumina-600 hover:bg-lumina-700 text-white rounded-full font-medium transition"
        >
          <Home size={18} />
          {t('nav.home')}
        </Link>
      </motion.div>
    </div>
  );
}