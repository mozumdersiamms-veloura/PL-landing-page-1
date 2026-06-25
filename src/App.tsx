import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Process } from './components/Process';
import { Ticker } from './components/Ticker';
import { Pricing } from './components/Pricing';
import { Criteria } from './components/Criteria';
import { CtaBlock } from './components/CtaBlock';
import { Apply } from './components/Apply';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="antialiased min-h-screen flex flex-col font-body-md text-body-md bg-background">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Process />
        <Ticker />
        <Pricing />
        <Criteria />
        <CtaBlock />
        <Apply />
      </main>
      <Footer />
    </div>
  );
}
