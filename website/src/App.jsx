import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IdealClientProfile from './components/IdealClientProfile';
import Services from './components/Services';
import ConversationalSelling from './components/ConversationalSelling';
import Process from './components/Process';
import CostComparison from './components/CostComparison';
import About from './components/About';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  return (
    <div className="min-h-screen bg-surface text-text-primary">
      <Navbar />
      <main>
        <Hero />
        <IdealClientProfile />
        <Services />
        <ConversationalSelling />
        <Process />
        <CostComparison />
        <About />
        <CTA />
      </main>
      <Footer />
      <SpeedInsights />
    </div>
  );
}
