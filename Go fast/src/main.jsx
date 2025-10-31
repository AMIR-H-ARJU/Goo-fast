import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import router from '../src/route/router';
import './index.css';
import AOS from "aos";
import "aos/dist/aos.css";
import Aos from 'aos';

//Initialize AOS
Aos.init({
  duration: 1000, // animation duration (ms)
  once: true,     // animation happens only once
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}>
    </RouterProvider>
  </StrictMode >
)
