import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import BrandStory from '@/components/BrandStory';
import FeaturedProducts from '@/components/FeaturedProducts';
import HorizontalScroll from '@/components/HorizontalScroll';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Smooth fade-in animations
    const sections = containerRef.current.querySelectorAll('.animate-section');
    
    sections.forEach((section) => {
      gsap.fromTo(
        section,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'top 60%',
            scrub: false,
          },
        }
      );
    });
  }, []);

  return (
    <div ref={containerRef} className="overflow-x-hidden">
      <Navigation />
      <Hero />
      <div className="animate-section">
        <BrandStory />
      </div>
      <div className="animate-section">
        <FeaturedProducts />
      </div>
      <div className="animate-section">
        <HorizontalScroll />
      </div>
      <div className="animate-section">
        <CTASection />
      </div>
      <Footer />
    </div>
  );
}
