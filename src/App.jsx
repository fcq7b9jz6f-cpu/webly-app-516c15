
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Biography from './pages/Biography';
import Discography from './pages/Discography';
import Legacy from './pages/Legacy';
import Gallery from './pages/Gallery';
import Guestbook from './pages/Guestbook';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div className="bg-black text-white min-h-screen font-sans">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/biography" element={<Biography />} />
          <Route path="/discography" element={<Discography />} />
          <Route path="/legacy" element={<Legacy />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/guestbook" element={<Guestbook />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
