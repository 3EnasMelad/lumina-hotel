import { useState } from 'react';
import { mockArchives } from '../../../data/mockData';
import Pagination from '../../UI/Pagination';

export default function Archive() {
  const [page, setPage] = useState(1);
  const perPage = 5;
  const totalPages = Math.ceil(mockArchives.length / perPage);
  const paginated = mockArchives.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">أرشيف الحجوزات الملغاة</h1>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
              <tr>
                <th className="p-4">كود الحجز</th>
                <th className="p-4">اسم الضيف</th>
                <th className="p-4">تم الحذف بواسطة</th>
                <th className="p-4">سبب الإلغاء</th>
                <th className="p-4">تاريخ الحذف</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(a => (
                <tr key={a.id} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                  <td className="p-4 font-mono text-sm">{a.confirmationCode}</td>
                  <td className="p-4 text-gray-900 dark:text-white">{a.guestName}</td>
                  <td className="p-4 text-purple-600 dark:text-purple-400 font-medium">{a.deletedBy}</td>
                  <td className="p-4 text-gray-600 dark:text-gray-400 text-sm">{a.reason}</td>
                  <td className="p-4 text-sm text-gray-500 dark:text-gray-400">{a.date}</td>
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