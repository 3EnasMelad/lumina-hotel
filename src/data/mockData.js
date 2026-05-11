// src/data/mockData.js

// ==================== الغرف ====================
export const mockRooms = [
  {
    id: 1,
    name: "Deluxe Ocean View",
    nameAr: "جناح فاخر بإطلالة بحرية",
    description: "Spacious room with panoramic ocean views and luxury amenities.",
    descriptionAr: "غرفة واسعة مع إطلالة بانورامية على البحر ووسائل راحة فاخرة",
    price: 189,
    image: "https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.8,
    amenities: ["WiFi", "AC", "Mini Bar", "Sea View"],
    amenitiesAr: ["واي فاي", "تكييف", "ميني بار", "إطلالة بحرية"]
  },
  {
    id: 2,
    name: "Cozy Garden Suite",
    nameAr: "جناح حديقة مريح",
    description: "Peaceful suite surrounded by lush greenery and natural light.",
    descriptionAr: "جناح هادئ محاط بالخضرة الكثيفة والضوء الطبيعي",
    price: 149,
    image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.6,
    amenities: ["WiFi", "Garden Access", "Breakfast"],
    amenitiesAr: ["واي فاي", "وصول للحديقة", "إفطار"]
  },
  {
    id: 3,
    name: "Premium City View",
    nameAr: "غرفة بريميوم بإطلالة المدينة",
    description: "Modern room with stunning city skyline views.",
    descriptionAr: "غرفة عصرية مع إطلالة مذهلة على أفق المدينة",
    price: 169,
    image: "https://images.pexels.com/photos/1134178/pexels-photo-1134178.jpeg?auto=compress&cs=tinysrgb&w=800",
    rating: 4.7,
    amenities: ["WiFi", "AC", "Work Desk", "City View"],
    amenitiesAr: ["واي فاي", "تكييف", "مكتب عمل", "إطلالة على المدينة"]
  }
];

// ==================== الحجوزات (لصفحة Find Booking) ====================
export const mockBookings = [
  {
    id: 1,
    confirmationCode: "LUM-2024-8X9K",
    guestFirstName: "Ahmed",
    guestLastName: "Melad",
    roomId: 1,
    checkIn: "2024-06-15",
    checkOut: "2024-06-20",
    totalPrice: 945,
    status: "confirmed",
    createdAt: "2024-05-01T10:30:00Z"
  },
  {
    id: 2,
    confirmationCode: "LUM-2024-3M7P",
    guestFirstName: "Sara",
    guestLastName: "Hassan",
    roomId: 2,
    checkIn: "2024-07-01",
    checkOut: "2024-07-05",
    totalPrice: 596,
    status: "pending",
    createdAt: "2024-05-08T14:20:00Z"
  }
];

// ==================== الحجوزات (لجدول الداشبورد) ====================
export const mockBookingsList = [
  { id: 1, confirmationCode: 'LUM-001', guestName: 'John Doe', roomId: 1, checkIn: '2024-06-15', checkOut: '2024-06-20', price: 945, status: 'confirmed' },
  { id: 2, confirmationCode: 'LUM-002', guestName: 'Jane Smith', roomId: 2, checkIn: '2024-07-01', checkOut: '2024-07-05', price: 596, status: 'pending' },
  { id: 3, confirmationCode: 'LUM-003', guestName: 'Ali Khan', roomId: 3, checkIn: '2024-08-10', checkOut: '2024-08-15', price: 820, status: 'cancelled' },
  { id: 4, confirmationCode: 'LUM-004', guestName: 'Mona Lisa', roomId: 1, checkIn: '2024-09-05', checkOut: '2024-09-10', price: 1100, status: 'paid' },
  { id: 5, confirmationCode: 'LUM-005', guestName: 'Omar Fayez', roomId: 2, checkIn: '2024-10-01', checkOut: '2024-10-07', price: 650, status: 'confirmed' },
];

// ==================== المستخدمين (نسخة موحدة) ====================
export const mockUsers = [
  { id: 1, name: 'Ahmed Guest', email: 'ahmed@example.com', role: 'user', avatar: 'https://i.pravatar.cc/150?u=ahmed', joined: '2024-01-15' },
  { id: 2, name: 'Sara Hassan', email: 'sara@example.com', role: 'user', avatar: 'https://i.pravatar.cc/150?u=sara', joined: '2024-02-20' },
  { id: 3, name: 'System Admin', email: 'admin@lumina.com', role: 'admin', is_super_admin: true, avatar: 'https://i.pravatar.cc/150?u=admin', joined: '2024-01-01' },
  { id: 4, name: 'Manager Ali', email: 'manager@lumina.com', role: 'admin', is_super_admin: false, avatar: 'https://i.pravatar.cc/150?u=ali', joined: '2024-03-10' },
];

// ==================== الأرشيف ====================
export const mockArchives = [
  { id: 1, bookingId: 3, confirmationCode: 'LUM-003', guestName: 'Ali Khan', deletedBy: 'System Admin', reason: 'Customer requested cancellation', date: '2024-08-12' },
  { id: 2, bookingId: 5, confirmationCode: 'LUM-005', guestName: 'Test User', deletedBy: 'Manager Ali', reason: 'Payment failed', date: '2024-08-20' },
];

// ==================== بيانات الشارتس ====================
export const chartData = {
  statusDistribution: [
    { name: 'Pending', value: 30 },
    { name: 'Confirmed', value: 45 },
    { name: 'Paid', value: 15 },
    { name: 'Cancelled', value: 10 },
  ],
  monthlyStats: [
    { month: 'Jan', bookings: 65, cancellations: 12 },
    { month: 'Feb', bookings: 78, cancellations: 15 },
    { month: 'Mar', bookings: 90, cancellations: 8 },
    { month: 'Apr', bookings: 81, cancellations: 20 },
    { month: 'May', bookings: 95, cancellations: 18 },
  ]
};

// ==================== دوال مساعدة ====================
export const getStatusColor = (status) => {
  const colors = {
    pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    confirmed: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    paid: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
  };
  return colors[status] || colors.pending;
};