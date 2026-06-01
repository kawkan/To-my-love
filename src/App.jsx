import { Footer } from './components/Footer.jsx';
import { Hero } from './components/Hero.jsx';
import { LoveCards } from './components/LoveCards.jsx';
import { Navbar } from './components/Navbar.jsx';

export function App() {
  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="sparkles" />
      <Navbar />
      <Hero />
      <LoveCards />
      <Footer />
    </main>
  );
}
