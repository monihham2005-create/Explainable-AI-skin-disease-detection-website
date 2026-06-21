import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import HowItWorks from './pages/HowItWorks';
import Detection from './pages/Detection';
import Explainability from './pages/Explainability';

function App() {
  return (
    <div className="min-h-screen bg-navy text-white">
      <Navbar />
      <main className="px-4 py-8 sm:px-8 lg:px-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/detection" element={<Detection />} />
          <Route path="/explainability" element={<Explainability />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
