import './App.css';
import './components/PortfolioShowcase.css';
import Navbar from './components/Navbar';
import HorizonHero from './components/HorizonHero';
import About from './components/About';
import Achievements from './components/Achievements';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';

function App() {
  return (
    <div className="portfolio-app">
      <Navbar />
      <main>
        {/* 1. Horizon Three.js Hero */}
        <HorizonHero />

        {/* Featured work before background and credentials */}
        <Projects />

        <About />

        {/* Achievements and IGNITE leadership */}
        <Achievements />

        {/* Technical skills */}
        <Skills />

        {/* Education and credentials */}
        <Certificates />

        {/* Direct contact */}
        <Contact />
      </main>
    </div>
  );
}

export default App;
