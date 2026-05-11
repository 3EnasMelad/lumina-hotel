import { useTranslation } from 'react-i18next';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line } from 'recharts';
import { mockUsers, mockBookingsList } from '../../../data/mockData';
import { Users, ShieldCheck, Archive, CalendarCheck, XCircle, CreditCard, Wallet, DollarSign } from 'lucide-react';

// بيانات وهمية للشارت الخطي
const revenueTrend = [
  { month: 'يناير', revenue: 4200 },
  { month: 'فبراير', revenue: 5800 },
  { month: 'مارس', revenue: 6100 },
  { month: 'أبريل', revenue: 7400 },
  { month: 'مايو', revenue: 9200 },
];

const COLORS_PIE = ['#3B82F6', '#10B981', '#FBBF24', '#EF4444'];

export default function DashboardHome() {
  const { t } = useTranslation();
  
  // حساب العدّادات ديناميكياً
  const stats = {
    totalUsers: mockUsers.length,
    totalAdmins: mockUsers.filter(u => u.role === 'admin').length,
    archivedUsers: mockUsers.filter(u => u.archived === true).length,
    cancelledBookings: mockBookingsList.filter(b => b.status === 'cancelled').length,
    paidBookings: mockBookingsList.filter(b => b.status === 'paid').length,
    unpaidBookings: mockBookingsList.filter(b => b.status !== 'paid').length,
    activeBookings: mockBookingsList.filter(b => b.status !== 'cancelled').length,
    revenue: mockBookingsList.reduce((sum, b) => sum + b.price, 0),
  };

  return (
    <div className="space-y-8 pb-10">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('nav.dashboard')}</h1>

      {/* 🔢 العدّادات المقسّمة منطقياً */}
      <div className="space-y-6">
        {/* مجموعة المستخدمين */}
        <SectionTitle title="👥 المستخدمين" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <CounterCard icon={<Users size={22} />} label="إجمالي المستخدمين" value={stats.totalUsers} color="text-blue-600" bg="bg-blue-100 dark:bg-blue-900/20" />
          <CounterCard icon={<ShieldCheck size={22} />} label="المشرفين (Admins)" value={stats.totalAdmins} color="text-purple-600" bg="bg-purple-100 dark:bg-purple-900/20" />
          <CounterCard icon={<Archive size={22} />} label="المؤرشفين" value={stats.archivedUsers} color="text-gray-600" bg="bg-gray-100 dark:bg-gray-700/50" />
        </div>

        {/* مجموعة الحجوزات */}
        <SectionTitle title="📅 الحجوزات" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          <CounterCard icon={<CalendarCheck size={22} />} label="نشطة" value={stats.activeBookings} color="text-green-600" bg="bg-green-100 dark:bg-green-900/20" />
          <CounterCard icon={<XCircle size={22} />} label="ملغاة" value={stats.cancelledBookings} color="text-red-600" bg="bg-red-100 dark:bg-red-900/20" />
          <CounterCard icon={<CreditCard size={22} />} label="مدفوعة" value={stats.paidBookings} color="text-emerald-600" bg="bg-emerald-100 dark:bg-emerald-900/20" />
          <CounterCard icon={<Wallet size={22} />} label="غير مدفوعة" value={stats.unpaidBookings} color="text-yellow-600" bg="bg-yellow-100 dark:bg-yellow-900/20" />
        </div>

        {/* مجموعة الإيرادات */}
        <SectionTitle title="💰 الإيرادات" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <CounterCard icon={<DollarSign size={22} />} label="إجمالي الإيرادات" value={`$${stats.revenue}`} color="text-lumina-600" bg="bg-lumina-100 dark:bg-lumina-900/20" />
        </div>
      </div>

      {/* 📊 الشارتس */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard title="توزيع الحجوزات">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={[
                { name: 'مؤكد', value: 45 },
                { name: 'قيد الانتظار', value: 30 },
                { name: 'مدفوع', value: 15 },
                { name: 'ملغي', value: 10 }
              ]} cx="50%" cy="50%" outerRadius={90} fill="#8884d8" dataKey="value" label>
                {[
                  { name: 'مؤكد', value: 45 },
                  { name: 'قيد الانتظار', value: 30 },
                  { name: 'مدفوع', value: 15 },
                  { name: 'ملغي', value: 10 }
                ].map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS_PIE[index % COLORS_PIE.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(val) => `${val} حجز`} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="حجوزات vs إلغاءات">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={[
              { month: 'يناير', bookings: 65, cancellations: 12 },
              { month: 'فبراير', bookings: 78, cancellations: 15 },
              { month: 'مارس', bookings: 90, cancellations: 8 },
              { month: 'أبريل', bookings: 81, cancellations: 20 },
              { month: 'مايو', bookings: 95, cancellations: 18 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip />
              <Legend />
              <Bar dataKey="bookings" fill="#0ea5e9" name="حجوزات" radius={[4, 4, 0, 0]} />
              <Bar dataKey="cancellations" fill="#ef4444" name="إلغاءات" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="اتجاه الإيرادات">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip formatter={(val) => `$${val}`} />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={3} dot={{ fill: '#10B981', r: 5 }} name="الإيرادات ($)" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

// ✅ مكونات مساعدة
function SectionTitle({ title }) {
  return <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700 pb-2">{title}</h2>;
}

function CounterCard({ icon, label, value, color, bg }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4 transition hover:shadow-md hover:-translate-y-0.5">
      <div className={`w-12 h-12 ${bg} ${color} rounded-xl flex items-center justify-center shrink-0`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">{title}</h3>
      {children}
    </div>
  );
}