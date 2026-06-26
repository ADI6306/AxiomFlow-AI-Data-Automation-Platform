import Hero from '@/components/Hero';
import BentoAccordion from '@/components/BentoAccordion';
import PricingMatrix from '@/components/PricingMatrix';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <BentoAccordion />
      <PricingMatrix />
      <Testimonials />
      <Footer />
    </main>
  );
}
