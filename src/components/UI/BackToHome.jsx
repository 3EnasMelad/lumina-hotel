import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react'; // ✅ تأكدى من الاستيراد
import { useTranslation } from 'react-i18next';

export default function BackToHome() {
  const location = useLocation();
  const { i18n } = useTranslation(); // ✅ تأكدى من تعريف i18n
  
  if (location.pathname === '/') return null;

  return (
    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="fixed bottom-6 left-6 z-40">
      <Link to="/" className="flex items-center gap-2 px-4 py-3 bg-lumina-600 hover:bg-lumina-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all font-medium text-sm">
        {i18n.language === 'ar' ? (
          <><Home size={18} /><span>الرئيسية</span></>
        ) : (
          <><ArrowLeft size={18} /><span>Back to Home</span></>
        )}
      </Link>
    </motion.div>
  );
}