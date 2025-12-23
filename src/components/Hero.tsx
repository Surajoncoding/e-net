import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Globe } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

const popularCountries = [
  { name: 'United States', flag: '🇺🇸', code: 'us' },
  { name: 'United Kingdom', flag: '🇬🇧', code: 'gb' },
  { name: 'Thailand', flag: '🇹🇭', code: 'th' },
  { name: 'United Arab Emirates', flag: '🇦🇪', code: 'ae' },
  { name: 'Japan', flag: '🇯🇵', code: 'jp' },
  { name: 'Australia', flag: '🇦🇺', code: 'au' },
];

const Hero = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredCountries = popularCountries.filter((country) =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <img
          src={heroBg}
          alt="Global connectivity"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-6 py-2 mb-8">
            <Globe className="w-4 h-4 text-accent-foreground" />
            <span className="text-sm font-semibold text-primary-foreground">
              Trusted by 500,000+ Travelers Worldwide
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Seamless Global Internet.
            <br />
            <span className="bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">
              Instant eSIM Activation.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-12 max-w-3xl mx-auto">
            Ditch the expensive roaming and physical SIMs. Get connected in 3 easy steps.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <div className="flex items-center bg-background rounded-2xl shadow-elegant p-2">
                <Search className="w-5 h-5 text-muted-foreground ml-4" />
                <Input
                  type="text"
                  placeholder="Search for a country (e.g., USA, Thailand, UK...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 text-lg h-14"
                />
                <Button variant="accent" size="lg" className="ml-2">
                  Search Plans
                </Button>
              </div>

              {/* Suggestions Dropdown */}
              {showSuggestions && searchQuery && (
                <div className="absolute top-full mt-2 w-full bg-background rounded-xl shadow-elegant border border-border overflow-hidden animate-scale-in">
                  {filteredCountries.length > 0 ? (
                    filteredCountries.map((country) => (
                      <button
                        key={country.code}
                        className="w-full flex items-center space-x-3 px-6 py-4 hover:bg-secondary transition-smooth text-left"
                        onClick={() => setSearchQuery(country.name)}
                      >
                        <span className="text-3xl">{country.flag}</span>
                        <span className="font-medium text-foreground">{country.name}</span>
                      </button>
                    ))
                  ) : (
                    <div className="px-6 py-4 text-muted-foreground">No countries found</div>
                  )}
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <span className="text-primary-foreground/70 text-sm">Popular:</span>
              {popularCountries.slice(0, 4).map((country) => (
                <button
                  key={country.code}
                  className="inline-flex items-center space-x-2 bg-background/20 backdrop-blur-sm hover:bg-background/30 rounded-full px-4 py-2 transition-smooth"
                  onClick={() => setSearchQuery(country.name)}
                >
                  <span className="text-xl">{country.flag}</span>
                  <span className="text-sm font-medium text-primary-foreground">
                    {country.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-primary-foreground/80 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full" />
              <span>No Contracts</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full" />
              <span>Instant Activation</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-accent rounded-full" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
