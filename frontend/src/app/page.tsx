import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BeforeAfter from '@/components/BeforeAfter';
import ServicesSection from '@/components/ServicesSection';
import GallerySection from '@/components/GallerySection';
import Methodology from '@/components/Methodology';
import QuoteCalculator from '@/components/QuoteCalculator';
import ContactSection from '@/components/ContactSection';
import FloatingBar from '@/components/FloatingBar';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BeforeAfter />
      <ServicesSection />
      <GallerySection />
      <Methodology />
      <QuoteCalculator />
      <ContactSection />
      <FloatingBar />
      <Footer />
    </main>
  );
}
