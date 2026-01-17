import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const BrandStory = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    gsap.fromTo(
      section.querySelector('.story-image'),
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
        },
      }
    );

    gsap.fromTo(
      section.querySelector('.story-content'),
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
        },
      }
    );
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 lg:py-32 gradient-section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="story-image">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-medium">
                <img
                  src="https://images.unsplash.com/photo-1760699128374-e4a4b8a7402e"
                  alt="Handcrafted toys"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-card rounded-2xl p-6 shadow-large">
                <p className="text-4xl font-display font-semibold text-primary">10+</p>
                <p className="text-sm text-muted-foreground mt-1">Years of Craft</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="story-content space-y-6">
            <div>
              <p className="text-sm font-medium text-secondary uppercase tracking-wider mb-3">
                Our Story
              </p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-foreground leading-tight">
                Crafted with Love,
                <br />
                <span className="text-primary">Made for Comfort</span>
              </h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every soft toy we create is more than just a product—it's a companion, a source
              of comfort, and a keeper of memories. Our journey began with a simple belief:
              that the things we hold close should be made with care, warmth, and love.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Using only premium, hypoallergenic materials and traditional handcrafting
              techniques, each piece is thoughtfully designed to bring joy to hearts young and
              old. We believe in creating timeless treasures that become part of your story.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 pt-8">
              <div>
                <p className="text-3xl font-display font-semibold text-primary">100%</p>
                <p className="text-sm text-muted-foreground mt-2">Handcrafted Quality</p>
              </div>
              <div>
                <p className="text-3xl font-display font-semibold text-primary">50k+</p>
                <p className="text-sm text-muted-foreground mt-2">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-display font-semibold text-primary">4.9</p>
                <p className="text-sm text-muted-foreground mt-2">Average Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
