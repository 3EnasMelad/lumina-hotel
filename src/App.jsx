import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import MainLayout from './components/Layouts/MainLayout';
import Home from './components/pages/Home';
import Login from './components/pages/auth/Login';
import Register from './components/pages/auth/Register';
import Offers from './components/pages/Offers';
import FindBooking from './components/pages/FindBooking';
import Contact from './components/pages/Contact';
import NotFound from './components/pages/NotFound';
import DashboardHome from './components/pages/dashboard/DashboardHome';
import Users from './components/pages/dashboard/Users';
import Bookings from './components/pages/dashboard/Bookings';
import Archive from './components/pages/dashboard/Archive';
import BackToHome from './components/UI/BackToHome';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = sessionStorage.getItem('lumina_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    sessionStorage.setItem('lumina_user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('lumina_user');
    setUser(null);
  };

  return (
    <BrowserRouter>
      <BackToHome />
      <Routes>
        {/* صفحات الـ Auth - منفصلة خالص من غير Layout */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        
        {/* باقي الصفحات جوه الـ MainLayout */}
        <Route path="/" element={<MainLayout user={user} onLogout={handleLogout} />}>
          <Route index element={<Home />} />
          <Route path="offers" element={<Offers user={user} />} />
          <Route path="find-booking" element={<FindBooking />} />
          <Route path="contact" element={<Contact />} />
          <Route path="dashboard" element={<DashboardHome />} />
          <Route path="dashboard/users" element={<Users />} />
          <Route path="dashboard/bookings" element={<Bookings />} />
          <Route path="dashboard/archive" element={<Archive />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}