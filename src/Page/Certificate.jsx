import { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import { AiOutlineDownload, AiOutlineSafetyCertificate } from 'react-icons/ai';
import { BsAward, BsPatchCheckFill, BsCalendarCheck } from 'react-icons/bs';
import { HiAcademicCap } from 'react-icons/hi';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const certDetails = [
  {
    icon: BsAward,
    label: 'Certificate Title',
    value: 'National Skills Certificate (NSC)',
  },
  {
    icon: HiAcademicCap,
    label: 'Course',
    value: 'Web Design & Development for Freelancing',
  },
  {
    icon: BsPatchCheckFill,
    label: 'Level & Framework',
    value: 'Level 3 — Bangladesh National Qualification Framework (BNQF)',
  },
  {
    icon: BsCalendarCheck,
    label: 'Issued To',
    value: 'Md. Al Saef Ratul',
  },
];

const Certificate = () => {
  const containerRef = useRef(null);
  const [pdfWidth, setPdfWidth] = useState(680);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        const available = containerRef.current.clientWidth - 24;
        setPdfWidth(Math.max(260, Math.min(available, 820)));
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  return (
    <section className="relative min-h-screen py-12 md:py-16 pb-24">
      <Helmet>
        <title>NSC Certificate | Al Saef Ratul</title>
        <meta
          name="description"
          content="National Skills Certificate (Level 3) in Web Design and Development for Freelancing under BNQF — awarded to Md. Al Saef Ratul."
        />
        <link rel="canonical" href="https://developer-ratul.netlify.app/certificate" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="NSC Certificate | Al Saef Ratul" />
        <meta
          property="og:description"
          content="National Skills Certificate in Web Design & Development for Freelancing (Level 3, BNQF) — Md. Al Saef Ratul."
        />
        <meta property="og:url" content="https://developer-ratul.netlify.app/certificate" />
        <meta property="og:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="NSC Certificate | Al Saef Ratul" />
        <meta
          name="twitter:description"
          content="National Skills Certificate in Web Design & Development for Freelancing (Level 3, BNQF) — Md. Al Saef Ratul."
        />
        <meta name="twitter:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
      </Helmet>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {/* Page header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 text-[var(--color-primary)] text-sm font-semibold mb-4">
            <AiOutlineSafetyCertificate className="text-lg" aria-hidden="true" />
            <span>Government Accredited Certification</span>
          </div>

          <h1 className="text-[32px] md:text-[42px] font-bold text-white tracking-wide leading-tight">
            National <span className="text-[var(--color-primary)]">Skills Certificate</span>
          </h1>
          <p className="mt-3 text-gray-300 text-base md:text-lg max-w-2xl mx-auto leading-[1.6]">
            Officially certified in{' '}
            <span className="text-white font-semibold">Web Design &amp; Development for Freelancing</span>,
            Level&nbsp;3 under the{' '}
            <span className="text-[var(--color-primary)] font-semibold">
              Bangladesh National Qualification Framework (BNQF)
            </span>.
          </p>
        </div>

        {/* Meta detail cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {certDetails.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[var(--color-primary)]/40 transition-colors"
              >
                <div className="p-2.5 rounded-xl bg-white/5 shrink-0 text-[var(--color-primary)]">
                  <Icon className="text-2xl" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-gray-300 font-medium uppercase tracking-wider mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-sm text-white font-semibold leading-snug">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Download button */}
        <div className="flex justify-center mb-8">
          <a
            href="/Certificate_Md Al Saef Ratul.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3 bg-[var(--color-accent-solid)] hover:bg-[var(--color-accent-solid-hover)] text-white font-semibold rounded-xl transition-colors shadow-lg w-full sm:w-auto"
          >
            <AiOutlineDownload className="text-xl" aria-hidden="true" />
            <span>Download Certificate PDF</span>
          </a>
        </div>

        {/* PDF Viewer */}
        <div ref={containerRef} className="flex justify-center">
          <div className="w-full max-w-4xl bg-white/[0.04] border border-white/10 rounded-2xl p-3 md:p-6 shadow-xl overflow-hidden">
            <Document
              file="/Certificate_Md Al Saef Ratul.pdf"
              className="flex justify-center items-center flex-col"
              loading={
                <div className="flex flex-col justify-center items-center h-64 gap-3">
                  <div className="w-8 h-8 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
                  <p className="text-[var(--color-primary)] font-medium">
                    Loading Certificate...
                  </p>
                </div>
              }
              error={
                <div className="flex justify-center items-center h-64 text-center px-4">
                  <p className="text-red-300 font-medium">
                    Unable to load PDF. Please use the download button above.
                  </p>
                </div>
              }
            >
              <Page
                pageNumber={1}
                width={pdfWidth}
                className="shadow-xl rounded-lg max-w-full"
                renderTextLayer={false}
                renderAnnotationLayer={false}
              />
            </Document>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificate;
