import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

const Roadmap = () => {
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

  const phases = [
    { number: '1', title: 'Foundation', duration: 'Months 1-3', items: ['Establish partnership structure', 'Stakeholder consultations', 'Technical specifications', 'Regulatory framework'] },
    { number: '2', title: 'Development', duration: 'Months 4-6', items: ['Build digital platform', 'Verification processes', 'Marketing strategy', 'Staff training'] },
    { number: '3', title: 'Pilot Launch', duration: 'Months 7-9', items: ['Soft launch in Kigali', 'Onboard 100-200 professionals', 'Partner with 20-30 organizations', 'Refine algorithms'] },
    { number: '4', title: 'National Expansion', duration: 'Months 10-12', items: ['Full public launch', 'National system integration', 'International marketing', 'Success metrics'] },
  ];

  return (
    <section id="roadmap" ref={sectionRef} className="relative bg-slate-50 py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className={`text-rwanda-blue text-sm uppercase tracking-[0.2em] font-semibold mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Implementation
          </p>
          <h2 className={`text-slate-900 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '100ms' }}>
            Implementation Roadmap
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((phase, index) => (
            <div
              key={phase.title}
              className={`relative bg-white rounded-xl p-6 shadow-sm border border-slate-100 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${400 + index * 150}ms` }}
            >
              <div className="absolute -top-3 left-6 w-8 h-8 bg-rwanda-blue rounded-full flex items-center justify-center text-white font-bold text-sm">
                {phase.number}
              </div>
              <div className="absolute -top-3 right-4 bg-rwanda-yellow text-slate-900 text-xs font-semibold px-3 py-1 rounded-full">
                {phase.duration}
              </div>
              <div className="pt-4">
                <h3 className="text-slate-900 font-semibold text-lg mb-4">{phase.title}</h3>
                <ul className="space-y-2">
                  {phase.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 size={16} className="text-rwanda-green flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-16 bg-white rounded-2xl p-8 shadow-lg border border-slate-100 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '1000ms' }}>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-slate-900 text-xl font-bold mb-2">Investment Required</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-rwanda-blue text-4xl font-bold">$250K - $400K</span>
                <span className="text-slate-500">Year 1</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              {['Platform development', 'Marketing', 'Personnel', 'Operations'].map((item) => (
                <span key={item} className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-sm">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
