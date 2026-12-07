import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ParticlesBackground from '../Components/ParticlesBackground';
import AppBar from '../Components/NavBar';
import Footer from '../Components/Footer';
import Scroll from '../Components/Scroll';
import ReactGA from '../analytics';

const LayOut = () => {
  const location = useLocation();

  useEffect(() => {
    ReactGA.send({ hitType: 'pageview', page: location.pathname });
  }, [location]);

  return (
    <div className="relative min-h-screen flex flex-col">
      <Helmet>
        <title>Al Saef Ratul | MERN Stack Developer, Dhaka</title>
        <meta
          name="description"
          content="Al Saef Ratul — MERN Stack & React developer in Dhaka building fast, modern, production-ready web apps and e-commerce sites for businesses and startups."
        />
        <link rel="canonical" href="https://developer-ratul.netlify.app/" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />

        <meta property="og:url" content="https://developer-ratul.netlify.app/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Al Saef Ratul | MERN Stack Developer, Dhaka" />
        <meta
          property="og:description"
          content="Al Saef Ratul — MERN Stack & React developer in Dhaka building fast, modern, production-ready web apps and e-commerce sites for businesses and startups."
        />
        <meta property="og:image" content="https://developer-ratul.netlify.app/og-image.jpg" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Al Saef Ratul | MERN Stack Developer, Dhaka" />
        <meta
          name="twitter:description"
          content="Al Saef Ratul — MERN Stack & React developer in Dhaka building fast, modern, production-ready web apps and e-commerce sites for businesses and startups."
        />
        <meta name="twitter:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
      </Helmet>

      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[var(--color-accent-solid)] focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Scroll />
      <ParticlesBackground />
      <AppBar />

      <main id="main-content" tabIndex={-1} className="flex-1 relative z-10 focus:outline-none">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default LayOut;
