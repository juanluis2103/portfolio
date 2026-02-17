import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Technologies } from '@/sections/Technologies';
import { Projects } from '@/sections/Projects';
import { Achievements } from '@/sections/Achievements';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';
import { useScrollProgress } from '@/hooks/useScrollAnimation';
import { useLanguage } from '@/i18n/LanguageContext';

function App() {
  const { t } = useLanguage();
  const scrollProgress = useScrollProgress();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-green-500 z-[60] transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={t.a11y.readingProgress}
      />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main id="main-content">
        <Hero />
        <About />
        <Technologies />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
