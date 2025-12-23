import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const destinations = [
  { name: 'United States', flag: '🇺🇸', price: '$4.50', data: '1GB/7 Days', code: 'us' },
  { name: 'United Kingdom', flag: '🇬🇧', price: '$5.00', data: '2GB/14 Days', code: 'gb' },
  { name: 'Thailand', flag: '🇹🇭', price: '$3.50', data: '3GB/30 Days', code: 'th' },
  { name: 'UAE', flag: '🇦🇪', price: '$6.00', data: '5GB/14 Days', code: 'ae' },
  { name: 'Japan', flag: '🇯🇵', price: '$7.00', data: '2GB/7 Days', code: 'jp' },
  { name: 'Australia', flag: '🇦🇺', price: '$5.50', data: '3GB/14 Days', code: 'au' },
  { name: 'France', flag: '🇫🇷', price: '$4.80', data: '2GB/14 Days', code: 'fr' },
  { name: 'Germany', flag: '🇩🇪', price: '$4.80', data: '2GB/14 Days', code: 'de' },
];

const FeaturedDestinations = () => {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Most Popular Plans
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect instantly in top destinations worldwide with competitive pricing
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {destinations.map((destination, index) => (
            <div
              key={destination.code}
              className="gradient-card rounded-2xl p-6 shadow-lg hover:shadow-elegant transition-smooth border border-border hover:border-accent group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Flag */}
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-smooth">
                {destination.flag}
              </div>

              {/* Country Name */}
              <h3 className="text-xl font-bold text-foreground mb-2">{destination.name}</h3>

              {/* Data Info */}
              <p className="text-sm text-muted-foreground mb-4">{destination.data}</p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-sm text-muted-foreground">Starts at</span>
                <div className="text-3xl font-bold text-accent">{destination.price}</div>
              </div>

              {/* CTA Button */}
              <Button variant="outline" className="w-full group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent">
                View Plans
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-smooth" />
              </Button>
            </div>
          ))}
        </div>

        {/* View All Countries Link */}
        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            View All 150+ Countries
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;
