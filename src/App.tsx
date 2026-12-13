import { useState } from 'react';
import { WelcomeIntro } from './components/common/WelcomeIntro';
import { Navbar } from './components/common/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/common/Footer';
import { Education } from "./components/sections/Education";

export function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="min-h-screen bg-[#F6F0E6] text-[#29231F] selection:bg-[#B99A68]/35 selection:text-[#29231F]">
      <WelcomeIntro
        isVisible={showIntro}
        onFinish={() => setShowIntro(false)}
      />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;