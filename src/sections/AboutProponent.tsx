import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Briefcase } from 'lucide-react';

const AboutProponent = () => {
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
    <section id="about" ref={sectionRef} className="relative bg-white py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className={`text-rwanda-blue text-sm uppercase tracking-[0.2em] font-semibold mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            About the Proponent
          </p>
          <h2 className={`text-slate-900 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '100ms' }}>
            Meet the Project Lead
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Profile Card */}
          <div className={`lg:col-span-1 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`} style={{ transitionDelay: '200ms' }}>
            <div className="bg-gradient-rwanda rounded-2xl p-8 text-white">
              <div className="w-24 h-24 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl font-bold">
                FM
              </div>
              <h3 className="text-2xl font-bold text-center mb-2">Fadl Musa</h3>
              <p className="text-white/80 text-center mb-6">AI Ethics and Governance Consultant</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-rwanda-yellow" />
                  <span className="text-white/90 text-sm">Kigali, Rwanda</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-rwanda-yellow" />
                  <a href="mailto:fmm1909@outlook.com" className="text-white/90 text-sm hover:text-white">fmm1909@outlook.com</a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-rwanda-yellow" />
                  <a href="tel:+250787398769" className="text-white/90 text-sm hover:text-white">+250 787 398 769</a>
                </div>
              </div>
            </div>
          </div>

          {/* Bio & Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '300ms' }}>
              <h4 className="text-slate-900 font-semibold text-lg mb-4">Professional Summary</h4>
              <p className="text-slate-600 leading-relaxed">
                Detail-oriented IT Policy consultant with 19+ years of experience helping organizations develop IT policies. 
                Deep understanding of IT compliance and risk management, with a Master's in Information Assurance.
              </p>
            </div>

            <div className={`bg-slate-50 rounded-xl p-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '400ms' }}>
              <h4 className="text-slate-900 font-semibold mb-4">Education</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <div>
                    <p className="text-slate-900 font-medium">Master's in Computer Science (Information Assurance)</p>
                    <p className="text-slate-500 text-sm">Iowa State University, USA</p>
                  </div>
                  <span className="text-slate-400 text-sm">2006</span>
                </div>
              </div>
            </div>

            <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '500ms' }}>
              <h4 className="text-slate-900 font-semibold text-lg mb-4">Experience</h4>
              <div className="space-y-3">
                {[
                  { title: 'Lead AI Ethics Trainer', org: 'Saidot.ai, Finland (Rwanda)', period: '2022 - Present' },
                  { title: 'Manager IT and Digitization', org: 'UAE University, Al Ain, UAE', period: '2011 - 2020' },
                  { title: 'Senior System Support Engineer', org: 'IBM/GBM, Dubai, UAE', period: '2005 - 2011' },
                ].map((exp, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-100">
                    <Briefcase size={20} className="text-rwanda-blue mt-1" />
                    <div className="flex-1">
                      <p className="text-slate-900 font-medium">{exp.title}</p>
                      <p className="text-slate-500 text-sm">{exp.org}</p>
                    </div>
                    <span className="text-slate-400 text-sm">{exp.period}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutProponent;
