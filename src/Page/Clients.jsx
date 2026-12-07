import { Helmet } from 'react-helmet-async';
import ProjectCard from '../Components/ProjectCard';
import { clientProjectsData } from '../data/portfolioData';

const Clients = () => {
  return (
    <section className="relative min-h-screen py-12 md:py-16 pb-20">
      <Helmet>
        <title>Client Projects | Al Saef Ratul</title>
        <meta
          name="description"
          content="Client projects delivered by Md. Al Saef Ratul including production-ready web applications and business solutions."
        />
        <link rel="canonical" href="https://developer-ratul.netlify.app/clients" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Client Projects | Al Saef Ratul" />
        <meta
          property="og:description"
          content="Production-ready client projects using React, Node.js, and modern web tools."
        />
        <meta property="og:url" content="https://developer-ratul.netlify.app/clients" />
        <meta property="og:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Client Projects | Al Saef Ratul" />
        <meta
          name="twitter:description"
          content="Production-ready client projects using React, Node.js, and modern web tools."
        />
        <meta name="twitter:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
      </Helmet>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h1 className="text-[32px] md:text-[42px] font-bold text-white tracking-wide">
            Work For <span className="text-[var(--color-primary)]">Clients</span>
          </h1>
          <p className="text-gray-300 text-base md:text-lg mt-3 max-w-2xl mx-auto">
            Production-ready solutions delivered for businesses and high-growth agencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {clientProjectsData.map((project) => (
            <ProjectCard
              key={project.id}
              imgPath={project.imgPath}
              title={project.title}
              outcome={project.outcome}
              description={project.description}
              ghLink={project.ghLink}
              demoLink={project.demoLink}
              tags={project.tags}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
