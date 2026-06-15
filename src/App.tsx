import { useState } from 'react';
import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { Philosophy } from './components/Philosophy/Philosophy';
import { Process } from './components/Process/Process';
import { Company } from './components/Company/Company';
import { CTA } from './components/CTA/CTA';
import { ContactsMap } from './components/ContactsMap/ContactsMap';
import { Footer } from './components/Footer/Footer';

function App() {
  const [isRepairModalOpen, setIsRepairModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_12%_10%,rgba(255,210,232,0.7),transparent_22rem),radial-gradient(circle_at_86%_8%,rgba(206,222,255,0.95),transparent_26rem),radial-gradient(circle_at_70%_56%,rgba(255,255,255,0.86),transparent_34rem),linear-gradient(140deg,#f5f8ff_0%,#eaf2ff_44%,#dce8f8_100%)] text-[#151c2c] before:pointer-events-none before:fixed before:inset-0 before:-z-10 before:bg-[linear-gradient(rgba(92,118,170,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(92,118,170,0.08)_1px,transparent_1px)] before:bg-[length:68px_68px] before:opacity-30">
      <Header onRepairRequestOpen={() => setIsRepairModalOpen(true)} />
      <main>
        <Hero />
        <Philosophy />
        <Process />
        <Company />
        <CTA isModalOpen={isRepairModalOpen} setIsModalOpen={setIsRepairModalOpen} />
        <ContactsMap />
      </main>
      <Footer />
    </div>
  );
}

export default App;
