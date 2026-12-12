
import './App.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LearningJourney from './components/LearningJourney';
import Architecture from './components/Architecture';

function App() {
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Architecture/>
        <Experience />
        <LearningJourney/>
        <Blog />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
