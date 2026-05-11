import { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../UI/Navbar';
import Sidebar from '../UI/Sidebar';
import Footer from '../UI/Footer';
import Chatbot from '../UI/Chatbot';
import toast from 'react-hot-toast';

export default function MainLayout({ user, onLogout }) {
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  const isAdminPage = location.pathname.startsWith('/dashboard');

  const handleLogout = () => {
    if (onLogout) onLogout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <Navbar 
        user={user} 
        darkMode={darkMode} 
        toggleTheme={() => {
          setDarkMode(!darkMode);
          document.documentElement.classList.toggle('dark');
        }}
        onLogout={handleLogout}
      />
      
      <div className="flex flex-1 pt-16">
        {isAdminPage && user?.role === 'admin' && <Sidebar />}
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
      
      {!isAdminPage && <Footer />}
      <Chatbot />
    </div>
  );
}