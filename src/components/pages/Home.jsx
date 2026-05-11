import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  CalendarDays, MapPin, Star, Wifi, CalendarCheck, 
  DollarSign, Headphones, CheckCircle, MessageCircle 
} from 'lucide-react';

export default function Home() {
  const { t, i18n } = useTranslation(); // ✅ تأكدى إن السطر ده موجود

  return (
    <div className="flex flex-col">
      
      {/* ================= Hero Section ================= */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
       <video 
  autoPlay muted loop playsInline
  className="absolute inset-0 w-full h-full object-cover"
  poster="https://images.pexels.com/photos/27784076/pexels-photo-27784076.jpeg?auto=compress&cs=tinysrgb&w=1920"
  onError={(e) => {
    // لو الفيديو فشل، اخفي العنصر عشان الخلفية تظهر
    e.target.style.display = 'none';
  }}
>
  <source src="https://videos.pexels.com/video-files/4252475/4252475-uhd_2560_1440_25fps.mp4" type="video/mp4" />
</video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        
        <motion.div 
          className="relative z-10 text-center px-6 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
            {t('home.heroTitle')}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 drop-shadow-lg max-w-3xl mx-auto">
            {t('home.heroSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/offers" className="px-8 py-4 bg-lumina-600 hover:bg-lumina-700 text-white rounded-full font-semibold transition shadow-lg">
              <CalendarDays className="inline mr-2" size={20} /> {t('home.searchBtn')}
            </Link>
            <Link to="/find-booking" className="px-8 py-4 bg-white/20 hover:bg-white/30 text-white border-2 border-white/50 rounded-full font-semibold transition backdrop-blur-sm">
              <MapPin className="inline mr-2" size={20} /> {t('nav.findBooking')}
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ================= Why Choose Lumina Section (مستقل) ================= */}
      <section className="py-24 px-6 bg-gradient-to-b from-surface-light to-white dark:from-surface-dark dark:to-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {i18n.language === 'ar' ? 'لماذا تختار لومينا ستاي؟' : 'Why Choose Lumina Stay?'}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              {i18n.language === 'ar' ? 'نقدم لك تجربة إقامة استثنائية تجمع بين الفخامة، الراحة، والخدمة المتكاملة' : 'We provide an exceptional stay experience combining luxury, comfort, and comprehensive service'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              { icon: <MapPin size={40} />, title: i18n.language === 'ar' ? 'مواقع استراتيجية' : 'Prime Locations', desc: i18n.language === 'ar' ? 'فنادقنا في قلب الأماكن السياحية والحيوية' : 'Our hotels are in the heart of tourist areas', image: 'https://images.pexels.com/photos/261321/pexels-photo-261321.jpeg?auto=compress&cs=tinysrgb&w=600', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' },
              { icon: <Star size={40} />, title: i18n.language === 'ar' ? 'جودة عالمية' : 'World-Class Quality', desc: i18n.language === 'ar' ? 'معايير عالمية في النظافة، الخدمة، والراحة' : 'Global standards in cleanliness and service', image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600', color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600' },
              { icon: <Wifi size={40} />, title: i18n.language === 'ar' ? 'خدمات متكاملة' : 'Full Services', desc: i18n.language === 'ar' ? 'واي فاي سريع، إفطار مجاني، مسبح، سبا' : 'Fast WiFi, free breakfast, pool, spa', image: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=600', color: 'bg-green-100 dark:bg-green-900/30 text-green-600' },
              { icon: <CalendarCheck size={40} />, title: i18n.language === 'ar' ? 'حجز فوري وسهل' : 'Easy Instant Booking', desc: i18n.language === 'ar' ? 'احجز في دقائق مع تأكيد فوري' : 'Book in minutes with instant confirmation', image: 'https://images.pexels.com/photos/1134178/pexels-photo-1134178.jpeg?auto=compress&cs=tinysrgb&w=600', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600' },
              { icon: <DollarSign size={40} />, title: i18n.language === 'ar' ? 'أسعار تنافسية' : 'Competitive Prices', desc: i18n.language === 'ar' ? 'أفضل الأسعار مع عروض حصرية' : 'Best prices with exclusive offers', image: 'https://images.pexels.com/photos/271740/pexels-photo-271740.jpeg?auto=compress&cs=tinysrgb&w=600', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' },
              { icon: <Headphones size={40} />, title: i18n.language === 'ar' ? 'دعم 24/7' : '24/7 Support', desc: i18n.language === 'ar' ? 'فريق دعم متواجد على مدار الساعة' : 'Support team available 24/7', image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600', color: 'bg-rose-100 dark:bg-rose-900/30 text-rose-600' }
            ].map((feature, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -10 }} className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700 group">
                <div className="h-48 overflow-hidden"><img src={feature.image} alt={feature.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" /></div>
                <div className="p-6">
                  <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-4`}>{feature.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <motion.div className="bg-gradient-to-r from-lumina-600 to-lumina-800 rounded-3xl p-8 md:p-12 text-white" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[{ number: '10K+', label: i18n.language === 'ar' ? 'حجز ناجح' : 'Successful Bookings' }, { number: '50+', label: i18n.language === 'ar' ? 'فندق شريك' : 'Partner Hotels' }, { number: '98%', label: i18n.language === 'ar' ? 'عملاء سعداء' : 'Happy Clients' }, { number: '24/7', label: i18n.language === 'ar' ? 'دعم متواصل' : 'Continuous Support' }].map((stat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <p className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</p>
                  <p className="text-lumina-100">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= CTA Section (مستقل تماماً) ================= */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-lumina-600 via-lumina-700 to-lumina-900" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-lumina-400/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {i18n.language === 'ar' ? 'جاهز لتجربة إقامة لا تُنسى؟' : 'Ready for an Unforgettable Stay?'}
            </h2>
            <p className="text-xl text-lumina-100 mb-10 max-w-2xl mx-auto">
              {i18n.language === 'ar' ? 'اكتشف عروضنا الحصرية واحجز الآن واحصل على خصم 20%' : 'Discover our exclusive offers and book now to get 20% off'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/offers" className="group inline-flex items-center gap-3 px-10 py-4 bg-white text-lumina-700 hover:bg-gray-100 rounded-full font-bold transition shadow-2xl">
                <CalendarDays size={22} /> {i18n.language === 'ar' ? 'تصفح العروض الآن' : 'Browse Offers Now'} <span className="group-hover:translate-x-1 transition">→</span>
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-lumina-800/50 hover:bg-lumina-800/70 text-white border-2 border-white/30 rounded-full font-semibold transition backdrop-blur-sm">
                <MessageCircle size={22} /> {i18n.language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-lumina-200">
              <div className="flex items-center gap-2"><CheckCircle size={18} className="text-green-400" /><span>{i18n.language === 'ar' ? 'إلغاء مجاني' : 'Free Cancellation'}</span></div>
              <div className="flex items-center gap-2"><CheckCircle size={18} className="text-green-400" /><span>{i18n.language === 'ar' ? 'دفع آمن' : 'Secure Payment'}</span></div>
              <div className="flex items-center gap-2"><CheckCircle size={18} className="text-green-400" /><span>{i18n.language === 'ar' ? 'أفضل سعر' : 'Best Price'}</span></div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}