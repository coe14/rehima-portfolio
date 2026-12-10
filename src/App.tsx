import { useState } from 'react';
import { WelcomeIntro } from './components/common/WelcomeIntro';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';

export function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="min-h-screen bg-[#F6F0E6] text-[#29231F] selection:bg-[#B99A68]/35 selection:text-[#29231F]">
      <WelcomeIntro
        isVisible={showIntro}
        onFinish={() => setShowIntro(false)}
      />
      <Navbar />
      <main className="p-10 text-center">
        <p className="text-lg font-semibold">Layout Loaded</p>
      </main>
      <Footer />
    </div>
  );
}

export default App;