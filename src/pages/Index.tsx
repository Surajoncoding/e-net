import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import FeaturedDestinations from '@/components/FeaturedDestinations';
import ValueProposition from '@/components/ValueProposition';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <HowItWorks />
        <FeaturedDestinations />
        <ValueProposition />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
