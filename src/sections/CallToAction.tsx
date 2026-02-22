import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';

const CallToAction = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const requests = [
    'Government endorsement of the National Talent Bridge Initiative',
    'Designation of a lead ministry to champion implementation',
    'Initial funding commitment to launch the pilot phase',
    'Collaboration framework with government agencies and private sector partners',
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative bg-gradient-to-br from-[#20603D] via-[#20603D] to-[#1a4d30] py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: CTA Content */}
          <div>
            <p className={`text-rwanda-yellow text-sm uppercase tracking-[0.2em] font-semibold mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Call to Action
            </p>

            <h2 className={`text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '100ms' }}>
              Let's Build the Bridge Together
            </h2>

            <p className={`text-white/80 text-lg leading-relaxed mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
              The talent is already here. The need is urgent. The opportunity is unprecedented.
            </p>

            <div className={`space-y-4 mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '300ms' }}>
              <p className="text-white font-semibold">We respectfully request:</p>
              {requests.map((request, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-rwanda-yellow flex-shrink-0 mt-0.5" />
                  <span className="text-white/90">{request}</span>
                </div>
              ))}
            </div>

            <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '400ms' }}>
              <a href="mailto:fmm1909@outlook.com" className="inline-flex items-center gap-2 bg-rwanda-yellow text-slate-900 px-8 py-4 rounded-xl font-semibold text-lg hover:brightness-105 transition-all">
                Contact Us
                <ArrowRight size={20} />
              </a>
            </div>
          </div>

          {/* Right: Contact Card */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`} style={{ transitionDelay: '500ms' }}>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-slate-900 text-xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rwanda-blue/10 rounded-xl flex items-center justify-center">
                    <Mail size={24} className="text-rwanda-blue" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm mb-1">Email</p>
                    <a href="mailto:fmm1909@outlook.com" className="text-slate-900 font-medium hover:text-rwanda-blue">fmm1909@outlook.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rwanda-blue/10 rounded-xl flex items-center justify-center">
                    <Phone size={24} className="text-rwanda-blue" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm mb-1">Phone</p>
                    <a href="tel:+250787398769" className="text-slate-900 font-medium hover:text-rwanda-blue block">+250 787 398 769</a>
                    <a href="tel:+250792402380" className="text-slate-900 font-medium hover:text-rwanda-blue block">+250 792 402 380</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rwanda-blue/10 rounded-xl flex items-center justify-center">
                    <MapPin size={24} className="text-rwanda-blue" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm mb-1">Location</p>
                    <p className="text-slate-900 font-medium">Kigali, Rwanda</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
