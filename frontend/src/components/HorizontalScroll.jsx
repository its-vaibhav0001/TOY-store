import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const HorizontalScroll = () => {
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const scrollContainer = scrollRef.current;

    const scrollWidth = scrollContainer.scrollWidth - window.innerWidth;

    gsap.to(scrollContainer, {
      x: -scrollWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${scrollWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const items = [
    {
      title: 'Premium Materials',
      description: 'Every toy is crafted from hypoallergenic, certified-safe materials that are gentle on skin and built to last.',
      image: 'https://images.unsplash.com/photo-1591926828257-2eefb8aa42fa',
    },
    {
      title: 'Handcrafted Detail',
      description: 'Our artisans pour love into every stitch, creating unique pieces with personality and charm.',
      image: 'https://images.unsplash.com/photo-1687708522434-6197bb47c933',
    },
    {
      title: 'Timeless Design',
      description: 'Classic designs meet modern aesthetics, creating companions that never go out of style.',
      image: 'https://images.unsplash.com/photo-1602734846297-9299fc2d4703',
    },
    {
      title: 'Sustainable Craft',
      description: 'We believe in responsible creation, using eco-friendly practices and materials wherever possible.',
      image: 'https://images.unsplash.com/photo-1538292999061-16ca3647ab1c',
    },
  ];

  return (
    <section ref={sectionRef} className="overflow-hidden bg-accent py-24 lg:py-32">
      <div className="mb-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm font-medium text-secondary uppercase tracking-wider mb-3">
            What Makes Us Special
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-foreground">
            Crafted with Purpose
          </h2>
        </div>
      </div>

      <div ref={scrollRef} className="flex gap-8 px-6 lg:px-8">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[85vw] sm:w-[500px] bg-card rounded-3xl overflow-hidden shadow-medium"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-display font-semibold text-foreground mb-4">
                {item.title}
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HorizontalScroll;
