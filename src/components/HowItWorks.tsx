import { ShoppingCart, QrCode, Wifi } from 'lucide-react';

const steps = [
  {
    icon: ShoppingCart,
    title: 'Choose',
    description: 'Select Country & Plan',
    details: 'Browse our global coverage and pick the perfect data plan for your destination.',
  },
  {
    icon: QrCode,
    title: 'Scan',
    description: 'Install eSIM with QR Scan',
    details: 'Receive your eSIM instantly via email and install it with a simple QR code scan.',
  },
  {
    icon: Wifi,
    title: 'Connect',
    description: 'Land and Connect Instantly',
    details: 'Touch down at your destination and enjoy seamless internet connectivity right away.',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Simple Connectivity. No Compromises.
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get online anywhere in the world in just three easy steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Connection Line (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-accent to-transparent -translate-y-1/2 z-0" />
                )}

                <div className="bg-background rounded-2xl p-8 shadow-lg hover:shadow-elegant transition-smooth relative z-10 h-full border border-border hover:border-accent group">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-md">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-hero rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-accent font-semibold mb-4">{step.description}</p>
                  <p className="text-muted-foreground leading-relaxed">{step.details}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
