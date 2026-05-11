// import { StrictMode } from 'react';
// import { createRoot } from 'react-dom/client';
// import { Toaster } from 'react-hot-toast';
// import './index.css';
// import './i18n/i18n';
// import App from './App.jsx';

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//     <Toaster 
//       position="top-right"
//       toastOptions={{
//         duration: 4000,
//         style: {
//           background: '#1e293b',
//           color: '#fff',
//           borderRadius: '12px',
//           padding: '16px',
//         },
//         success: {
//           iconTheme: {
//             primary: '#10b981',
//             secondary: '#fff',
//           },
//         },
//         error: {
//           iconTheme: {
//             primary: '#ef4444',
//             secondary: '#fff',
//           },
//         },
//       }}
//     />
//   </StrictMode>
// );






import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import './index.css';
import './i18n/i18n';
import App from './App.jsx';
// import BackToHome from './components/UI/BackToHome';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <BackToHome /> */}
    <Toaster 
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: '#1e293b',
          color: '#fff',
          borderRadius: '12px',
          padding: '16px',
        },
        success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
        error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
      }}
    />
  </StrictMode>
);