import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Hero = () => {
  const heroRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.fromTo(
      '.hero-title',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1 }
    )
      .fromTo(
        '.hero-subtitle',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.6'
      )
      .fromTo(
        '.hero-cta',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.4'
      )
      .fromTo(
        '.hero-image',
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 1 },
        '-=0.8'
      );

    // Parallax effect on scroll
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const heroImage = heroRef.current?.querySelector('.hero-image');
      if (heroImage) {
        gsap.to(heroImage, {
          y: scrolled * 0.3,
          duration: 0,
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center gradient-hero overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <h1 className="hero-title text-5xl sm:text-6xl lg:text-7xl font-display font-semibold text-foreground leading-tight">
              Comfort That
              <br />
              <span className="text-primary">Feels Like Home</span>
            </h1>
            <p className="hero-subtitle text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Discover handcrafted soft toys designed to bring warmth, comfort, and joy to
              every moment. Each piece is made with love and attention to detail.
            </p>
            <div className="hero-cta flex flex-wrap gap-4">
              <Button
                size="lg"
                className="btn-plush text-base px-8"
                onClick={() => navigate('/shop')}
              >
                Explore Collection
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="btn-plush text-base px-8 border-2"
              >
                Our Story
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="hero-image relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-large">
                <img
                  src="https://images.unsplash.com/photo-1670057008467-17de97e32763"
                  alt="Soft plush toy"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating elements */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-accent rounded-full blur-3xl opacity-60 animate-float"></div>
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-secondary/30 rounded-full blur-3xl opacity-60 animate-float" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-secondary/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none"></div>
    </section>
  );
};

export default Hero;
