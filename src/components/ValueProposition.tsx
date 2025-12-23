import { DollarSign, Zap, Shield, Clock } from 'lucide-react';

const benefits = [
  {
    icon: DollarSign,
    title: 'Massive Savings',
    description: 'Save up to 80% compared to traditional roaming charges',
    color: 'from-accent to-accent/70',
  },
  {
    icon: Zap,
    title: 'Ultimate Flexibility',
    description: 'No contracts, pay-as-you-go, customizable durations',
    color: 'from-primary to-primary/70',
  },
  {
    icon: Clock,
    title: '24/7 Global Support',
    description: 'Expert help whenever you need it, wherever you are',
    color: 'from-accent to-accent/70',
  },
  {
    icon: Shield,
    title: 'Trusted & Secure',
    description: 'Premium network operators with enterprise-grade security',
    color: 'from-primary to-primary/70',
  },
];

const ValueProposition = () => {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            The e-Net Advantage
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the freedom of seamless global connectivity
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-background rounded-2xl p-8 shadow-lg hover:shadow-elegant transition-smooth border border-border hover:border-accent group animate-slide-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Icon with Gradient */}
                <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth shadow-md`}>
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {[
            { number: '150+', label: 'Countries' },
            { number: '500K+', label: 'Happy Customers' },
            { number: '99.9%', label: 'Uptime' },
            { number: '24/7', label: 'Support' },
          ].map((stat, index) => (
            <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
