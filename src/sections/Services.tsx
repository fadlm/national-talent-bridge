import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Shield, AlertTriangle, Compass } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
  isVisible: boolean;
}

const ServiceCard = ({ icon, title, description, delay, isVisible }: ServiceCardProps) => {
  return (
    <div
      className={`group relative bg-surface border border-white/5 p-8 service-card transition-all duration-700 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Icon */}
      <div className="text-ochre mb-6">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-white text-xl font-semibold mb-4 group-hover:text-ochre transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-white/60 text-sm leading-relaxed">
        {description}
      </p>

      {/* Hover border effect */}
      <div className="absolute inset-0 border border-ochre opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </div>
  );
};

const Services = () => {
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

  const services = [
    {
      icon: <GraduationCap size={40} strokeWidth={1.5} />,
      title: 'AI Ethics Training',
      description:
        'Comprehensive capacity building programs for teams and institutions on responsible AI principles, bias mitigation, and ethical decision-making frameworks.',
    },
    {
      icon: <Shield size={40} strokeWidth={1.5} />,
      title: 'Policy Development',
      description:
        'Crafting national and organizational AI governance frameworks aligned with the African Declaration on AI and international best practices.',
    },
    {
      icon: <AlertTriangle size={40} strokeWidth={1.5} />,
      title: 'Risk Assessment',
      description:
        'Evaluating algorithmic bias, privacy risks, and societal impacts of AI systems through rigorous audit methodologies and stakeholder engagement.',
    },
    {
      icon: <Compass size={40} strokeWidth={1.5} />,
      title: 'Strategic Advisory',
      description:
        'Guiding C-suite executives and government leaders on ethical AI integration, digital transformation, and responsible innovation strategies.',
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-charcoal py-24 sm:py-32 lg:py-40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p
            className={`text-ochre text-sm uppercase tracking-[0.2em] mb-6 transition-all duration-700 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
            }`}
          >
            What We Do
          </p>
          <h2
            className={`text-white text-3xl sm:text-4xl lg:text-5xl font-bold max-w-3xl mx-auto transition-all duration-700 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            Comprehensive AI Governance Solutions
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              delay={200 + index * 100}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-16 transition-all duration-700 ${
            isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          <p className="text-white/50 text-sm mb-6">
            Looking for customized solutions for your organization?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center text-ochre text-sm font-medium hover:underline"
          >
            Let's discuss your needs
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
