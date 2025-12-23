import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'Digital Nomad',
    rating: 5,
    text: 'e-Net made my 3-month Southeast Asia trip so much easier. No more hunting for SIM cards at airports!',
    avatar: '👩‍💼',
  },
  {
    name: 'Michael Chen',
    location: 'Business Traveler',
    rating: 5,
    text: 'As someone who travels for work constantly, e-Net has saved me thousands in roaming fees. Absolute game-changer.',
    avatar: '👨‍💼',
  },
  {
    name: 'Emma Rodriguez',
    location: 'Travel Blogger',
    rating: 5,
    text: 'Crystal clear connection in 20+ countries. The QR code setup is genius - took me less than 2 minutes!',
    avatar: '👩‍🦰',
  },
  {
    name: 'David Thompson',
    location: 'Adventure Enthusiast',
    rating: 5,
    text: 'Reliable internet even in remote destinations. Their 24/7 support team is incredibly responsive and helpful.',
    avatar: '🧑‍🦱',
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Loved by Travelers Worldwide
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of happy customers who trust e-Net for their global connectivity
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-secondary rounded-2xl p-6 shadow-lg hover:shadow-elegant transition-smooth border border-border hover:border-accent animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Stars */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-foreground mb-6 leading-relaxed italic">"{testimonial.text}"</p>

              {/* Author */}
              <div className="flex items-center space-x-3 pt-4 border-t border-border">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <div className="font-bold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-accent/10 rounded-full px-6 py-3 border border-accent/20">
            <Star className="w-5 h-5 fill-accent text-accent" />
            <span className="font-semibold text-foreground">
              4.9/5 Average Rating from 50,000+ Reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
