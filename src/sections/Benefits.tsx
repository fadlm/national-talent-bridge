import { useEffect, useRef, useState } from 'react';
import { TrendingUp, DollarSign, Lightbulb, Users, Target } from 'lucide-react';

const Benefits = () => {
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

  const benefits = [
    { icon: <TrendingUp size={32} />, title: 'Accelerated Human Capital', description: 'Fast-track development through knowledge transfer', points: ['Access to expertise', 'Knowledge transfer', 'Capacity building', 'Mentorship programs'] },
    { icon: <DollarSign size={32} />, title: 'Economic Efficiency', description: 'Maximize value while minimizing costs', points: ['Reduced recruitment costs', 'Faster placement', 'Flexible labor scaling', 'Pro bono contributions'] },
    { icon: <Lightbulb size={32} />, title: 'Enhanced Innovation', description: 'Drive creativity and global competitiveness', points: ['International best practices', 'Diverse perspectives', 'Enhanced reputation', 'Global partnerships'] },
    { icon: <Users size={32} />, title: 'Social Cohesion', description: 'Build an inclusive, integrated society', points: ['Meaningful engagement', 'Cross-cultural collaboration', 'Community building', 'Inclusive society'] },
    { icon: <Target size={32} />, title: 'Vision 2050 Alignment', description: 'Direct support for national priorities', points: ['Digital transformation', 'Private sector development', 'Education excellence', 'Healthcare advancement'] },
  ];

  return (
    <section id="benefits" ref={sectionRef} className="relative bg-gradient-rwanda py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className={`text-rwanda-yellow text-sm uppercase tracking-[0.2em] font-semibold mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Strategic Benefits
          </p>
          <h2 className={`text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '100ms' }}>
            Benefits for Rwanda
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="text-rwanda-yellow mb-4">{benefit.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{benefit.title}</h3>
              <p className="text-white/70 text-sm mb-4">{benefit.description}</p>
              <ul className="space-y-1">
                {benefit.points.map((p, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-white/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-rwanda-yellow" />
                    {p}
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

export default Benefits;
