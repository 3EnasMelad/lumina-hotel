import { useState } from 'react';
import { mockBookingsList, getStatusColor } from '../../../data/mockData';
import Pagination from '../../UI/Pagination';

export default function Bookings() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const perPage = 5;
  
  const filtered = mockBookingsList.filter(b => 
    b.confirmationCode.toLowerCase().includes(search.toLowerCase()) ||
    b.guestName.toLowerCase().includes(search.toLowerCase())
  );
  
  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">إدارة الحجوزات</h1>
        <div className="flex gap-3 w-full sm:w-auto">
          <input 
            type="text" placeholder="بحث برقم الحجز أو اسم الضيف..." 
            value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-lumina-500"
          />
          <button className="px-4 py-2 bg-lumina-600 hover:bg-lumina-700 text-white rounded-lg text-sm transition">+ إضافة حجز</button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
              <tr>
                <th className="p-4">كود التأكيد</th>
                <th className="p-4">اسم الضيف</th>
                <th className="p-4">التواريخ</th>
                <th className="p-4">السعر</th>
                <th className="p-4">الحالة</th>
                <th className="p-4">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(b => (
                <tr key={b.id} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                  <td className="p-4 font-mono text-sm">{b.confirmationCode}</td>
                  <td className="p-4 text-gray-900 dark:text-white">{b.guestName}</td>
                  <td className="p-4 text-sm text-gray-500 dark:text-gray-400">{b.checkIn} → {b.checkOut}</td>
                  <td className="p-4 font-medium text-lumina-600">${b.price}</td>
                  <td className="p-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(b.status)}`}>{b.status}</span></td>
                  <td className="p-4 flex gap-3">
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">تعديل</button>
                    <button className="text-red-600 hover:text-red-800 text-sm font-medium">أرشفة</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  );
}