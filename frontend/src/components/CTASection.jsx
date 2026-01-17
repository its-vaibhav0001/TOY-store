import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section id="contact" className="py-24 lg:py-32 gradient-section">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <div className="bg-card rounded-3xl p-12 lg:p-16 shadow-large">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-foreground mb-6">
            Find Your Perfect
            <br />
            <span className="text-primary">Companion Today</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of happy customers who've found comfort and joy in our handcrafted
            soft toys. Each piece is made with love, just for you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              className="btn-plush text-base px-8"
              onClick={() => navigate('/shop')}
            >
              Start Shopping
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="btn-plush text-base px-8 border-2"
            >
              Get in Touch
            </Button>
          </div>
          <div className="mt-12 pt-12 border-t border-border">
            <div className="grid sm:grid-cols-3 gap-8">
              <div>
                <p className="text-3xl font-display font-semibold text-primary mb-2">Free Shipping</p>
                <p className="text-sm text-muted-foreground">On orders over $50</p>
              </div>
              <div>
                <p className="text-3xl font-display font-semibold text-primary mb-2">30 Days</p>
                <p className="text-sm text-muted-foreground">Easy returns & exchanges</p>
              </div>
              <div>
                <p className="text-3xl font-display font-semibold text-primary mb-2">24/7 Support</p>
                <p className="text-sm text-muted-foreground">We're here to help</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
