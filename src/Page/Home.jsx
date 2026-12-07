import { lazy } from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../Components/Hero';
import DeferredSection from '../Components/DeferredSection';

const Skill = lazy(() => import('../Components/Skill'));
const ProjectsShowcase = lazy(() => import('../Components/ProjectsShowcase'));
const MainSection = lazy(() => import('../Components/MainSection'));
const ServicesSection = lazy(() => import('../Components/ServicesSection'));
const MailBox = lazy(() => import('../Components/MailBox'));

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>Al Saef Ratul | MERN Stack Developer, Dhaka</title>
        <meta
          name="description"
          content="Al Saef Ratul — MERN Stack & React developer in Dhaka building fast, modern, production-ready web apps and e-commerce sites for businesses and startups."
        />
        <link rel="canonical" href="https://developer-ratul.netlify.app/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Al Saef Ratul | MERN Stack Developer, Dhaka" />
        <meta
          property="og:description"
          content="Al Saef Ratul — MERN Stack & React developer in Dhaka building fast, modern, production-ready web apps and e-commerce sites for businesses and startups."
        />
        <meta property="og:url" content="https://developer-ratul.netlify.app/" />
        <meta property="og:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Al Saef Ratul | MERN Stack Developer, Dhaka" />
        <meta
          name="twitter:description"
          content="Al Saef Ratul — MERN Stack & React developer in Dhaka building fast, modern, production-ready web apps and e-commerce sites for businesses and startups."
        />
        <meta name="twitter:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
      </Helmet>

      {/* 1. Hero (eager, above-the-fold) */}
      <Hero />

      {/* 2. Skills (strip / category cards) */}
      <DeferredSection anchorId="skills" minHeight="320px">
        <Skill />
      </DeferredSection>

      {/* 3. Projects (Featured 3 + Filterable Grid) */}
      <DeferredSection anchorId="projects" minHeight="600px">
        <ProjectsShowcase />
      </DeferredSection>

      {/* 4. About (Story + Highlight List + Avatar) */}
      <DeferredSection anchorId="about" minHeight="420px">
        <MainSection />
      </DeferredSection>

      {/* 5. Experience / Services */}
      <DeferredSection anchorId="services" minHeight="260px">
        <ServicesSection />
      </DeferredSection>

      {/* 6. Contact */}
      <DeferredSection anchorId="contact" minHeight="520px">
        <MailBox />
      </DeferredSection>
    </div>
  );
};

export default Home;
