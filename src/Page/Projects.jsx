import { Helmet } from 'react-helmet-async';
import ProjectsShowcase from '../Components/ProjectsShowcase';

const Projects = () => {
  return (
    <div className="min-h-screen pb-16 pt-6">
      <Helmet>
        <title>Projects | Al Saef Ratul — MERN Stack Developer</title>
        <meta
          name="description"
          content="Explore software and web development projects by Md. Al Saef Ratul built with React, Next.js, Node.js, Express, MongoDB, and Tailwind CSS."
        />
        <link rel="canonical" href="https://developer-ratul.netlify.app/projects" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Projects | Al Saef Ratul" />
        <meta
          property="og:description"
          content="React & MERN stack projects showcasing real-world problem solving."
        />
        <meta property="og:url" content="https://developer-ratul.netlify.app/projects" />
        <meta property="og:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Projects | Al Saef Ratul" />
        <meta
          name="twitter:description"
          content="React & MERN stack projects showcasing real-world problem solving."
        />
        <meta name="twitter:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
      </Helmet>

      <ProjectsShowcase showSearch headingTag="h1" />
    </div>
  );
};

export default Projects;
