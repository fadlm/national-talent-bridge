import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';

interface ArticleCardProps {
  image: string;
  title: string;
  excerpt: string;
  date: string;
  delay: number;
  isVisible: boolean;
}

const ArticleCard = ({ image, title, excerpt, date, delay, isVisible }: ArticleCardProps) => {
  return (
    <article
      className={`group cursor-pointer transition-all duration-700 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden mb-6 img-zoom">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Content */}
      <div>
        {/* Date */}
        <div className="flex items-center gap-2 text-white/40 text-sm mb-3">
          <Calendar size={14} />
          <span>{date}</span>
        </div>

        {/* Title */}
        <h3 className="text-white text-xl font-semibold mb-3 group-hover:text-ochre transition-colors line-clamp-2">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-3">
          {excerpt}
        </p>

        {/* Read More Link */}
        <div className="flex items-center gap-2 text-ochre text-sm font-medium">
          <span>Read More</span>
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </article>
  );
};

const Insights = () => {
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

  const articles = [
    {
      image: '/article-summit.jpg',
      title: 'The Kigali Declaration: Africa\'s Unified Vision for Ethical AI',
      excerpt:
        'On April 4, 2025, African leaders adopted the historic African Declaration on Artificial Intelligence in Kigali, establishing the continent\'s most ambitious AI policy framework and marking a turning point in global AI governance.',
      date: 'April 2025',
    },
    {
      image: '/article-data.jpg',
      title: 'Data Sovereignty in East Africa: Building Digital Independence',
      excerpt:
        'As AI systems increasingly rely on vast datasets, East African nations are forging paths toward data sovereignty. Explore the policies, challenges, and opportunities shaping the region\'s digital future.',
      date: 'February 2025',
    },
    {
      image: '/article-teams.jpg',
      title: 'Building Ethical AI Teams: Lessons from the Field',
      excerpt:
        'Creating responsible AI requires more than technical expertise. Discover how organizations across Africa are building multidisciplinary teams that integrate ethics into every stage of AI development.',
      date: 'January 2025',
    },
  ];

  return (
    <section
      id="insights"
      ref={sectionRef}
      className="relative bg-charcoal py-24 sm:py-32 lg:py-40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-16 lg:mb-20">
          <div>
            <p
              className={`text-ochre text-sm uppercase tracking-[0.2em] mb-6 transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
              }`}
            >
              Insights
            </p>
            <h2
              className={`text-white text-3xl sm:text-4xl lg:text-5xl font-bold transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              Perspectives on AI Governance
            </h2>
          </div>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`mt-6 sm:mt-0 inline-flex items-center gap-2 text-ochre text-sm font-medium hover:underline transition-all duration-700 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            View All Articles
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <ArticleCard
              key={article.title}
              image={article.image}
              title={article.title}
              excerpt={article.excerpt}
              date={article.date}
              delay={300 + index * 100}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
