import { useEffect, useRef, useState } from 'react';
import { UserCog, GraduationCap, Briefcase, Globe, AlertCircle } from 'lucide-react';

const Challenge = () => {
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

  const talentTypes = [
    { icon: <UserCog size={28} />, title: 'International Retirees', description: 'Decades of executive and technical experience' },
    { icon: <GraduationCap size={28} />, title: 'Returning Diaspora', description: 'Global expertise and networks' },
    { icon: <Briefcase size={28} />, title: 'Expatriate Professionals', description: 'Extended assignment experience' },
    { icon: <Globe size={28} />, title: 'Regional Talent', description: 'African professionals in Rwanda' },
  ];

  return (
    <section
      id="challenge"
      ref={sectionRef}
      className="relative bg-slate-50 py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className={`text-rwanda-blue text-sm uppercase tracking-[0.2em] font-semibold mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            The Challenge
          </p>
          <h2 className={`text-slate-900 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '100ms' }}>
            Untapped Talent, Unmet Needs
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {talentTypes.map((type, index) => (
            <div
              key={type.title}
              className={`bg-white rounded-xl p-6 shadow-sm border border-slate-100 card-hover transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="text-rwanda-blue mb-4">{type.icon}</div>
              <h3 className="text-slate-900 font-semibold mb-2">{type.title}</h3>
              <p className="text-slate-500 text-sm">{type.description}</p>
            </div>
          ))}
        </div>

        <div className={`relative bg-white rounded-2xl p-8 shadow-lg border border-slate-100 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '700ms' }}>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-shrink-0 w-16 h-16 bg-red-50 rounded-full flex items-center justify-center">
              <AlertCircle size={32} className="text-red-500" />
            </div>
            <div>
              <h3 className="text-slate-900 text-xl font-bold mb-3">The Critical Gap</h3>
              <p className="text-slate-600 leading-relaxed">
                Despite their willingness to contribute, highly qualified individuals residing in Rwanda have no structured pathway to connect with organizations that desperately need their skills.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Challenge;
