import { useEffect, useRef, useState } from 'react';
import { Users, TrendingUp, Calendar } from 'lucide-react';

const ExecutiveSummary = () => {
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

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div>
            <p
              className={`text-rwanda-blue text-sm uppercase tracking-[0.2em] font-semibold mb-4 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Executive Summary
            </p>

            <h2
              className={`text-slate-900 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              The Opportunity Before Us
            </h2>

            <div
              className={`space-y-4 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Rwanda has positioned itself as Africa's innovation hub, attracting highly 
                skilled professionals, retirees, and expatriates who have chosen to make 
                Rwanda their home.
              </p>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                This proposal presents the <strong>National Talent Bridge Initiative</strong> — 
                a strategic talent-matching platform designed to connect this reservoir of 
                expertise with opportunities across government ministries, private sector 
                organizations, NGOs, and educational institutions.
              </p>
            </div>
          </div>

          {/* Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/bridge-illustration.jpg"
                alt="Bridge connecting talent to development"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 lg:mt-24">
          {[
            { icon: <Users size={32} />, value: '500+', label: 'Resident Experts' },
            { icon: <TrendingUp size={32} />, value: '$2-5M', label: 'Annual Value' },
            { icon: <Calendar size={32} />, value: '12 Months', label: 'To Launch' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className={`bg-white rounded-2xl p-6 shadow-lg border border-slate-100 card-hover transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${500 + index * 100}ms` }}
            >
              <div className="text-rwanda-blue mb-4">{stat.icon}</div>
              <p className="text-3xl sm:text-4xl font-bold text-slate-900 mb-1">{stat.value}</p>
              <p className="text-slate-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExecutiveSummary;
