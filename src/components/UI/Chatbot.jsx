import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { mockBookings, mockRooms } from '../../data/mockData';

export default function Chatbot() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: t('chatbot.greeting'), sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [awaitingConfirm, setAwaitingConfirm] = useState(false);
  const [confirmData, setConfirmData] = useState({ code: '', name: '' });
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => { scrollToBottom(); }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    const userInput = input.toLowerCase();
    setInput('');

    // منطق الشات بوت البسيط
    setTimeout(() => {
      if (awaitingConfirm) {
        // جمع بيانات البحث
        const newData = { ...confirmData };
        if (!newData.code) newData.code = input;
        else if (!newData.name) newData.name = input;
        setConfirmData(newData);

        if (newData.code && newData.name) {
          // تنفيذ البحث
          const booking = mockBookings.find(b => 
            b.confirmationCode.toLowerCase() === newData.code.toLowerCase() &&
            b.guestLastName.toLowerCase() === newData.name.toLowerCase()
          );
          
          if (booking) {
            const room = mockRooms.find(r => r.id === booking.roomId);
            setMessages(prev => [...prev, {
              id: Date.now() + 1,
              text: `✅ ${t('findBooking.bookingDetails')}:\n📋 ${booking.confirmationCode}\n👤 ${booking.guestFirstName} ${booking.guestLastName}\n🏨 ${i18n.language === 'ar' ? room?.nameAr : room?.name}\n📅 ${booking.checkIn} → ${booking.checkOut}\n💰 $${booking.totalPrice}`,
              sender: 'bot'
            }]);
          } else {
            setMessages(prev => [...prev, {
              id: Date.now() + 1,
              text: `❌ ${t('chatbot.notFound')}`,
              sender: 'bot'
            }]);
          }
          setAwaitingConfirm(false);
          setConfirmData({ code: '', name: '' });
        } else {
          setMessages(prev => [...prev, {
            id: Date.now() + 1,
            text: !newData.code ? `🔢 ${t('findBooking.confirmationCode')}؟` : `👤 ${t('findBooking.lastName')}؟`,
            sender: 'bot'
          }]);
        }
      }
      else if (userInput.includes('confirm') || userInput.includes('حجز') || userInput.includes('booking')) {
        setAwaitingConfirm(true);
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          text: t('chatbot.confirmRequest'),
          sender: 'bot'
        }]);
      }
      else if (userInput.includes('hello') || userInput.includes('hi') || userInput.includes('مرحبا') || userInput.includes('اهلا')) {
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          text: t('chatbot.greeting'),
          sender: 'bot'
        }]);
      }
      else if (userInput.includes('help') || userInput.includes('مساعده') || userInput.includes('مساعدة')) {
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          text: `${t('chatbot.greeting')}\n\n🔹 اكتب "confirm" للبحث عن حجزك\n🔹 اكتب "offers" لعرض الغرف المتاحة`,
          sender: 'bot'
        }]);
      }
      else {
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          text: `🤔 ${i18n.language === 'ar' ? 'يمكنني مساعدتك في: البحث عن حجز، عرض العروض، أو التواصل معنا.' : 'I can help you with: finding a booking, viewing offers, or contacting us.'}`,
          sender: 'bot'
        }]);
      }
    }, 600);
  };

  return (
    <>
      {/* زر فتح الشات */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-lumina-600 hover:bg-lumina-700 text-white rounded-full shadow-xl flex items-center justify-center"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>

      {/* نافذة الشات */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-80 md:w-96 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-lumina-600 text-white p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="font-semibold">Lumina Assistant</h3>
                <p className="text-xs text-lumina-100">Online</p>
              </div>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-gray-900">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.sender === 'user' 
                      ? 'bg-lumina-600 text-white rounded-br-md' 
                      : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-md border border-gray-200 dark:border-gray-700'
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={t('chatbot.placeholder')}
                  className="flex-1 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-lumina-500 focus:border-transparent"
                />
                <button
                  onClick={handleSend}
                  className="w-10 h-10 bg-lumina-600 hover:bg-lumina-700 text-white rounded-full flex items-center justify-center transition"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}