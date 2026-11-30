import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import RoomsPage from './pages/RoomsPage.jsx';
import RoomDetailsPage from './pages/RoomDetailsPage.jsx';
import RestaurantPage from './pages/RestaurantPage.jsx';
import FacilitiesPage from './pages/FacilitiesPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import BlogDetailsPage from './pages/BlogDetailsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import BookingPage from './pages/BookingPage.jsx';

function NotFoundPage() {
  return (
    <div className="min-h-[70vh] pt-28 pb-20 flex flex-col items-center justify-center text-center px-6 bg-[#F8F7F4]">
      <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] mb-3">
        PAGE NOT FOUND
      </span>
      <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#202020] mb-4">
        Return to Sanctuary
      </h1>
      <p className="text-sm text-[#202020]/70 max-w-md mb-8 font-light">
        The page you requested could not be found. Let us guide you back to Aritees Global Concept.
      </p>
      <Link
        to="/"
        className="px-7 py-3.5 bg-[#C6A477] hover:bg-[#B08E60] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
      >
        BACK TO HOME
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#202020]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/rooms/:id" element={<RoomDetailsPage />} />
            <Route path="/restaurant" element={<RestaurantPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<BlogDetailsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
