import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import Capabilities from './components/Capabilities';
import Industries from './components/Industries';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import Infrastructure from './components/Infrastructure';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-primary/30 selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Timeline />
        <Capabilities />
        <Industries />
        <WhyUs />
        <Process />
        <Infrastructure />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
