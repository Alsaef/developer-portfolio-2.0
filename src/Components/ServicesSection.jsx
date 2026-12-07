import { servicesData } from '../data/portfolioData';

const ServicesSection = () => {
  return (
    <section id="services" className="py-12 md:py-16 px-4 sm:px-6 max-w-6xl mx-auto relative z-10">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-4xl font-bold text-white tracking-wide">
          Experience &amp; <span className="text-[var(--color-primary)]">Services</span>
        </h2>
        <p className="text-gray-300 text-base mt-2 max-w-xl mx-auto">
          1+ year of practical full-stack and frontend delivery for real-world clients and open-source products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {servicesData.map((service) => (
          <div
            key={service.title}
            className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 hover:border-[var(--color-primary)]/40 transition-colors"
          >
            <h3 className="text-lg font-bold text-white mb-2.5">{service.title}</h3>
            <p className="text-sm text-gray-300 leading-[1.6]">{service.summary}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
