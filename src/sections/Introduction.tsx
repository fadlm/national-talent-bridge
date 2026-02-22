import { useEffect, useRef, useState } from 'react';

const Introduction = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [lineHeight, setLineHeight] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => setLineHeight(100), 300);
        }
      },
      { threshold: 0.2, rootMargin: '-50px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-charcoal py-24 sm:py-32 lg:py-40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="relative">
            {/* Ochre Accent Line */}
            <div
              className="absolute left-0 top-0 w-0.5 bg-ochre transition-all duration-1000 ease-out"
              style={{ height: `${lineHeight}%` }}
            />

            <div className="pl-8">
              {/* Section Label */}
              <p
                className={`text-ochre text-sm uppercase tracking-[0.2em] mb-6 transition-all duration-700 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
              >
                Who We Are
              </p>

              {/* Heading */}
              <h2
                className={`text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-8 transition-all duration-700 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '100ms' }}
              >
                Pioneers in African AI Ethics & Governance
              </h2>

              {/* Body Text */}
              <div
                className={`space-y-6 transition-all duration-700 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '200ms' }}
              >
                <p className="text-white/70 text-base sm:text-lg leading-relaxed">
                  Sal-tech Solutions is a Kigali-based consultancy dedicated to building 
                  responsible AI ecosystems across Africa. We bridge the gap between 
                  cutting-edge technology and ethical frameworks, ensuring AI serves 
                  humanity while respecting local contexts and values.
                </p>
                <p className="text-white/70 text-base sm:text-lg leading-relaxed">
                  With deep expertise in the African technological landscape, we help 
                  organizations navigate the complex intersection of innovation and 
                  responsibility. Our approach is rooted in the understanding that 
                  ethical AI is not a constraint but a catalyst for sustainable growth 
                  and trust.
                </p>
              </div>

              {/* Stats */}
              <div
                className={`grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/10 transition-all duration-700 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '300ms' }}
              >
                <div>
                  <p className="text-ochre text-3xl sm:text-4xl font-bold">500+</p>
                  <p className="text-white/50 text-sm mt-1">Professionals Trained</p>
                </div>
                <div>
                  <p className="text-ochre text-3xl sm:text-4xl font-bold">15</p>
                  <p className="text-white/50 text-sm mt-1">Countries Reached</p>
                </div>
                <div>
                  <p className="text-ochre text-3xl sm:text-4xl font-bold">100%</p>
                  <p className="text-white/50 text-sm mt-1">Project Success</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src="/intro-pattern.jpg"
                alt="Kigali Convention Centre architectural detail"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-ochre/30 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
