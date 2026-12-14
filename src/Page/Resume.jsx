import { AiOutlineDownload } from 'react-icons/ai';
import { Helmet } from 'react-helmet-async';
import PdfView from '../Components/PdfView';

const Resume = () => {
  const DownloadButton = () => (
    <a
      href="/Al-Saef-Ratul-CV.pdf"
      download="Al-Saef-Ratul-CV.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3 bg-[var(--color-accent-solid)] hover:bg-[var(--color-accent-solid-hover)] text-white font-semibold rounded-xl transition-colors shadow-lg w-full sm:w-auto"
    >
      <AiOutlineDownload className="text-xl" aria-hidden="true" />
      <span>Download Resume</span>
    </a>
  );

  return (
    <section className="relative min-h-screen py-12 md:py-16 pb-20">
      <Helmet>
        <title>Resume | Al Saef Ratul</title>
        <meta
          name="description"
          content="View and download the resume of Al Saef Ratul, Frontend React.js & MERN Stack Developer."
        />
        <link rel="canonical" href="https://developer-ratul.netlify.app/resume" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Resume | Al Saef Ratul" />
        <meta
          property="og:description"
          content="Frontend & MERN Stack Developer resume with skills, experience, and projects."
        />
        <meta property="og:url" content="https://developer-ratul.netlify.app/resume" />
        <meta property="og:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Resume | Al Saef Ratul" />
        <meta
          name="twitter:description"
          content="Frontend & MERN Stack Developer resume with skills, experience, and projects."
        />
        <meta name="twitter:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
      </Helmet>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center">
          <h1 className="text-[32px] md:text-[42px] font-bold text-white tracking-wide">
            My <span className="text-[var(--color-primary)]">Resume</span>
          </h1>
        </div>

        <div className="flex justify-center mt-8">
          <DownloadButton />
        </div>

        <PdfView />

        <div className="flex justify-center mt-10">
          <DownloadButton />
        </div>
      </div>
    </section>
  );
};

export default Resume;
