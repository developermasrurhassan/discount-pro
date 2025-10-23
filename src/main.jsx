import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router';
import Routes from '../Routes/Routes';
import AuthProvider from '../services/AuthProvider';
import { Slide, ToastContainer } from 'react-toastify';
import Aos from 'aos';
import 'aos/dist/aos.css';

Aos.init({
  duration: 1000,
  easing: 'ease-in-out',
  once: true,
  mirror: false,
  offset: 100
})

createRoot(document.getElementById('root')).render(




  < StrictMode >
    <AuthProvider><RouterProvider router={Routes} />



      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Slide}

      />
    </AuthProvider>
  </StrictMode >,
)
