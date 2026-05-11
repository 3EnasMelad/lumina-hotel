import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Search, Calendar, User, Image as ImageIcon } from 'lucide-react';
import { mockBookings, mockRooms, getStatusColor } from '../../data/mockData';

export default function FindBooking() {
  const { t, i18n } = useTranslation();
  const [searchData, setSearchData] = useState({ confirmationCode: '', lastName: '' });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    // Mock search logic
    setTimeout(() => {
      const booking = mockBookings.find(b => 
        b.confirmationCode.toLowerCase() === searchData.confirmationCode.toLowerCase() &&
        b.guestLastName.toLowerCase() === searchData.lastName.toLowerCase()
      );

      if (booking) {
        const room = mockRooms.find(r => r.id === booking.roomId);
        setResult({ booking, room });
      } else {
        setError(t('findBooking.notFound'));
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="py-10 px-4 max-w-4xl mx-auto">
      <motion.h1 
        className="text-3xl font-bold text-center text-lumina-900 dark:text-lumina-100 mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {t('findBooking.title')}
      </motion.h1>

      {/* Search Form */}
      <motion.form 
        onSubmit={handleSearch}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8 border border-gray-100 dark:border-gray-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t('findBooking.confirmationCode')}
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={searchData.confirmationCode}
                onChange={(e) => setSearchData({ ...searchData, confirmationCode: e.target.value })}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-lumina-500 focus:border-transparent"
                placeholder="LUM-2024-XXXX"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t('findBooking.lastName')}
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={searchData.lastName}
                onChange={(e) => setSearchData({ ...searchData, lastName: e.target.value })}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-lumina-500 focus:border-transparent"
                placeholder={t('findBooking.lastName')}
                required
              />
            </div>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          className="w-full md:w-auto mt-4 px-8 py-3 bg-lumina-600 hover:bg-lumina-700 disabled:bg-lumina-400 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <span className="animate-pulse">{t('common.loading')}</span>
          ) : (
            <>
              <Search size={18} /> {t('findBooking.searchBtn')}
            </>
          )}
        </motion.button>
      </motion.form>

      {/* Error */}
      {error && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 p-4 rounded-lg text-center mb-6"
        >
          {error}
        </motion.div>
      )}

      {/* Result */}
      {result && (
        <motion.div 
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="md:flex">
            {/* Room Image */}
            <div className="md:w-1/3 h-48 md:h-auto relative">
              <img 
                src={result.room?.image} 
                alt={result.room?.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden" />
            </div>

            {/* Details */}
            <div className="p-6 md:w-2/3">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {i18n.language === 'ar' ? result.room?.nameAr : result.room?.name}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    {result.booking.confirmationCode}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(result.booking.status)}`}>
                  {result.booking.status.toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                <div>
                  <p className="text-gray-500 dark:text-gray-400">{t('findBooking.checkIn')}</p>
                  <p className="font-medium text-gray-900 dark:text-white">{result.booking.checkIn}</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">{t('findBooking.checkOut')}</p>
                  <p className="font-medium text-gray-900 dark:text-white">{result.booking.checkOut}</p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">{t('auth.name')}</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {result.booking.guestFirstName} {result.booking.guestLastName}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">{t('offers.perNight')}</p>
                  <p className="font-medium text-lumina-600">${result.room?.price}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400 text-sm">{t('findBooking.bookingDetails')}</p>
                <p className="text-2xl font-bold text-lumina-600 mt-1">
                  ${result.booking.totalPrice} <span className="text-sm font-normal text-gray-500">total</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}