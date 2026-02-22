import { useEffect, useRef, useState } from 'react';
import { Globe, Users, Award, Lightbulb } from 'lucide-react';

const Expertise = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2, rootMargin: '-50px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const expertiseAreas = [
    {
      icon: <Globe size={24} strokeWidth={1.5} />,
      title: 'Pan-African Perspective',
      description: 'Deep understanding of diverse African contexts, from East African Community harmonization to continental AU strategy alignment.',
    },
    {
      icon: <Users size={24} strokeWidth={1.5} />,
      title: 'Multi-Stakeholder Engagement',
      description: 'Bringing together government, private sector, academia, and civil society for inclusive AI governance.',
    },
    {
      icon: <Award size={24} strokeWidth={1.5} />,
      title: 'Regulatory Excellence',
      description: 'Expertise in data protection laws, AI policy frameworks, and compliance with international standards.',
    },
    {
      icon: <Lightbulb size={24} strokeWidth={1.5} />,
      title: 'Innovation with Integrity',
      description: 'Balancing technological advancement with ethical considerations and human rights principles.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-charcoal py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className={`relative order-2 lg:order-1 transition-all duration-1000 ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src="/expertise-cityscape.jpg"
                alt="Kigali cityscape"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal/20 to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-ochre/50" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-ochre/50" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p
              className={`text-ochre text-sm uppercase tracking-[0.2em] mb-6 transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
              }`}
            >
              Our Expertise
            </p>

            <h2
              className={`text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-8 transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              Rooted in Context,
              <br />
              <span className="text-ochre">Global in Vision</span>
            </h2>

            <p
              className={`text-white/70 text-base sm:text-lg leading-relaxed mb-12 transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              Our team combines international experience with deep local knowledge 
              of African technological ecosystems. We understand that effective AI 
              governance must reflect the continent's diverse values, challenges, 
              and aspirations while aligning with global ethical standards.
            </p>

            {/* Expertise Areas */}
            <div className="space-y-6">
              {expertiseAreas.map((area, index) => (
                <div
                  key={area.title}
                  className={`flex gap-4 transition-all duration-700 ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-surface border border-white/10 flex items-center justify-center text-ochre">
                    {area.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{area.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
