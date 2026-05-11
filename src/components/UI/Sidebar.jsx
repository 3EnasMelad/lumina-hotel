import { Link } from 'react-router-dom';
import { LayoutDashboard, Calendar, Archive, LogOut ,User2Icon } from 'lucide-react';

const menuItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard/users', icon: User2Icon, label: 'Users' },
  { to: '/dashboard/bookings', icon: Calendar, label: 'Bookings' },
  { to: '/dashboard/archive', icon: Archive, label: 'Archive' },
];


export default function Sidebar() {
  return (
    <aside className="w-64 min-h-[calc(100vh-56px)] bg-lumina-navy text-gray-100 p-4 space-y-2 hidden lg:block">
      {menuItems.map((item) => (
        <Link key={item.to} to={item.to} className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-lumina-navyHover transition-colors">
          <item.icon size={20} />
          <span className="text-sm font-medium">{item.label}</span>
        </Link>
      ))}
      <div className="pt-4 mt-4 border-t border-gray-700">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg hover:bg-red-600/20 text-red-400 transition-colors">
          <LogOut size={20} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}