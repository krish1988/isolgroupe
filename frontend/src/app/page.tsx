import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ServicesSection from '@/components/ServicesSection';
import BeforeAfter from '@/components/BeforeAfter';
import GallerySection from '@/components/GallerySection';
import Methodology from '@/components/Methodology';
import QuoteCalculator from '@/components/QuoteCalculator';
import Testimonials from '@/components/Testimonials';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import FloatingBar from '@/components/FloatingBar';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ServicesSection />
      <BeforeAfter />
      <GallerySection />
      <Methodology />
      <QuoteCalculator />
      <Testimonials />
      <FAQSection />
      <ContactSection />
      <FloatingBar />
      <Footer />
    </main>
  );
}
