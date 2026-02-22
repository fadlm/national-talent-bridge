import { useEffect, useRef, useState } from 'react';
import { Database, Briefcase, Cpu, HandshakeIcon, ShieldCheck, CheckCircle2 } from 'lucide-react';

const Solution = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '-50px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    { icon: <Database size={32} />, title: 'Talent Registry', description: 'Comprehensive database of qualified professionals', features: ['Skills profiles', 'Availability tracking', 'Credential verification'] },
    { icon: <Briefcase size={32} />, title: 'Opportunity Portal', description: 'Centralized posting system for all sectors', features: ['Government agencies', 'Private companies', 'NGOs & academia'] },
    { icon: <Cpu size={32} />, title: 'Intelligent Matching', description: 'AI-powered connection algorithms', features: ['Skills-based matching', 'Sector alignment', 'Recommendation engine'] },
    { icon: <HandshakeIcon size={32} />, title: 'Flexible Engagement', description: 'Multiple work arrangement options', features: ['Full-time employment', 'Project consulting', 'Advisory roles'] },
    { icon: <ShieldCheck size={32} />, title: 'Compliance Integration', description: 'Streamlined regulatory processing', features: ['Work permit facilitation', 'Professional accreditation', 'Data protection'] },
  ];

  return (
    <section id="solution" ref={sectionRef} className="relative bg-white py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className={`text-rwanda-blue text-sm uppercase tracking-[0.2em] font-semibold mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            The Solution
          </p>
          <h2 className={`text-slate-900 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '100ms' }}>
            National Talent Bridge Platform
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`bg-white rounded-xl p-6 shadow-sm border border-slate-100 card-hover transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              <div className="text-rwanda-blue mb-4">{feature.icon}</div>
              <h3 className="text-slate-900 font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-slate-500 text-sm mb-4">{feature.description}</p>
              <ul className="space-y-1">
                {feature.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle2 size={14} className="text-rwanda-green" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solution;
