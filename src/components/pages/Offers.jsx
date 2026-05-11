import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Star, Wifi, Calendar, Filter } from 'lucide-react';
import { mockRooms } from '../../data/mockData';
import { useState } from 'react';
import BookingModal from '../UI/BookingModal';
import toast from 'react-hot-toast';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.4 }
  })
};

// ✅ استقبال user كـ prop
export default function Offers({ user }) {
  const { t, i18n } = useTranslation();
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dateFilter, setDateFilter] = useState({ checkIn: '', checkOut: '' });
  const [filteredRooms, setFilteredRooms] = useState(mockRooms);

  const handleBookNow = (room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const handleDateFilter = () => {
    if (!dateFilter.checkIn || !dateFilter.checkOut) {
      setFilteredRooms(mockRooms);
      return;
    }
    toast.success('✅ Filter applied!');
    setFilteredRooms(mockRooms);
  };

  return (
    <div className="py-10 px-4 min-h-screen">
      <motion.h1 
        className="text-3xl font-bold text-center text-lumina-900 dark:text-lumina-100 mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {t('offers.title')}
      </motion.h1>

      {/* Date Filter */}
      <div className="max-w-4xl mx-auto mb-10 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-lumina-600" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Filter by Date</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              <Calendar size={16} className="inline mr-1" />
              {t('home.searchCheckIn')}
            </label>
            <input
              type="date"
              value={dateFilter.checkIn}
              onChange={(e) => setDateFilter({ ...dateFilter, checkIn: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-lumina-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {t('home.searchCheckOut')}
            </label>
            <input
              type="date"
              value={dateFilter.checkOut}
              onChange={(e) => setDateFilter({ ...dateFilter, checkOut: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-lumina-500"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={handleDateFilter}
              className="w-full py-2 bg-lumina-600 hover:bg-lumina-700 text-white rounded-lg font-medium transition"
            >
              {t('home.searchBtn')}
            </button>
          </div>
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {filteredRooms.map((room, index) => (
          <motion.div
            key={room.id}
            custom={index}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={room.image} 
                alt={room.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
              <div className="absolute top-3 right-3 bg-lumina-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                ${room.price}
              </div>
            </div>

            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {i18n.language === 'ar' ? room.nameAr : room.name}
                </h3>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{room.rating}</span>
                </div>
              </div>
              
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                {i18n.language === 'ar' ? room.descriptionAr : room.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {(i18n.language === 'ar' ? room.amenitiesAr : room.amenities).slice(0, 3).map((amenity, i) => (
                  <span key={i} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                    {amenity}
                  </span>
                ))}
              </div>

              <button
                onClick={() => handleBookNow(room)}
                className="w-full py-2 bg-lumina-600 hover:bg-lumina-700 text-white text-sm font-medium rounded-lg transition"
              >
                {t('offers.bookNow')}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-10">
        {[1, 2, 3].map((page) => (
          <button 
            key={page}
            className={`w-10 h-10 rounded-full text-sm font-medium transition ${
              page === 1 
                ? 'bg-lumina-600 text-white' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      {/* ✅ BookingModal مع تمرير user */}
      <BookingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        room={selectedRoom}
        user={user}
      />
    </div>
  );
}