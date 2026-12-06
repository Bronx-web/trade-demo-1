import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header, Footer, PreviewStrip } from './components/west/Layout';
import Home from './pages/west/Home';
import About from './pages/west/About';
import Services from './pages/west/Services';
import Projects from './pages/west/Projects';
import Contact from './pages/west/Contact';
import WestLogo from './components/west/WestLogo';

// Logo sheet for exporting the redrawn logo (not linked in the nav).
const LogoSheet: React.FC = () => (
  <div className="grid md:grid-cols-2">
    <div className="bg-white p-10 flex justify-center"><WestLogo className="w-full max-w-[600px]" /></div>
    <div className="bg-black p-10 flex justify-center"><WestLogo fg="#ffffff" bg="#000000" className="w-full max-w-[600px]" /></div>
  </div>
);

// West Bricklaying Waikato preview: StackUp-style editorial layout
// (see memory: stackup-brick-design-reference). Template pages under pages/
// are unused on this branch.

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => (
  <Router>
    <ScrollToTop />
    <div className="flex flex-col min-h-screen bg-white text-ink">
      <PreviewStrip />
      <Header />
      <main id="main" className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/logo" element={<LogoSheet />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  </Router>
);

export default App;
