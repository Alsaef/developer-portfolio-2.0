import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import { AiOutlineDownload, AiOutlineSafetyCertificate } from 'react-icons/ai';
import { BsAward, BsPatchCheckFill, BsCalendarCheck } from 'react-icons/bs';
import { HiAcademicCap } from 'react-icons/hi';

// Use the same worker setup as PdfView
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

/* ─── Certificate meta-data cards ─── */
const certDetails = [
    {
        icon: <BsAward className="text-[var(--color-primary)] text-2xl" />,
        label: 'Certificate Title',
        value: 'National Skills Certificate (NSC)',
    },
    {
        icon: <HiAcademicCap className="text-sky-400 text-2xl" />,
        label: 'Course',
        value: 'Web Design & Development for Freelancing',
    },
    {
        icon: <BsPatchCheckFill className="text-emerald-400 text-2xl" />,
        label: 'Level & Framework',
        value: 'Level 3 — Bangladesh National Qualification Framework (BNQF)',
    },
    {
        icon: <BsCalendarCheck className="text-yellow-400 text-2xl" />,
        label: 'Issued To',
        value: 'Md. Al Saef Ratul',
    },
];

/* ─── Component ─── */
const Certificate = () => {
    const [pageWidth, setPageWidth] = React.useState(
        typeof window !== 'undefined' ? window.innerWidth : 1024
    );

    React.useEffect(() => {
        const onResize = () => setPageWidth(window.innerWidth);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const pdfScale = pageWidth > 1024 ? 1.5 : pageWidth > 768 ? 1.1 : 0.55;

    return (
        <section className="relative min-h-screen pb-28">
            <Helmet>
                <title>NSC Certificate | AL SAEF RATUL</title>
                <meta
                    name="description"
                    content="National Skills Certificate (Level 3) in Web Design and Development for Freelancing under BNQF — awarded to Md. Al Saef Ratul."
                />
                <link rel="canonical" href="https://developer-ratul.netlify.app/certificate" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="NSC Certificate | AL SAEF RATUL" />
                <meta
                    property="og:description"
                    content="National Skills Certificate in Web Design & Development for Freelancing (Level 3, BNQF) — Md. Al Saef Ratul."
                />
                <meta property="og:url" content="https://developer-ratul.netlify.app/certificate" />
                <meta property="og:image" content="https://developer-ratul.netlify.app/assets/my-bg-02d338d3.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="NSC Certificate | AL SAEF RATUL" />
                <meta
                    name="twitter:description"
                    content="National Skills Certificate in Web Design & Development for Freelancing (Level 3, BNQF) — Md. Al Saef Ratul."
                />
            </Helmet>

            {/* ── Ambient glows ── */}
            <div className="absolute top-24 left-1/4 w-96 h-96 bg-[var(--color-primary)] opacity-5 blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute bottom-32 right-1/4 w-72 h-72 bg-sky-500 opacity-5 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-5xl mx-auto px-6 mt-28">

                {/* ── Page header ── */}
                <motion.div
                    initial={{ opacity: 0, y: -24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 text-[var(--color-primary)] text-sm font-semibold mb-5">
                        <AiOutlineSafetyCertificate className="text-lg" />
                        Government Accredited Certification
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-wide leading-tight">
                        National{' '}
                        <span className="text-[var(--color-primary)]">Skills Certificate</span>
                    </h1>
                    <p className="mt-4 text-gray-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                        Officially certified in{' '}
                        <span className="text-white font-semibold">Web Design & Development for Freelancing</span>,
                        Level&nbsp;3 under the{' '}
                        <span className="text-[var(--color-primary)] font-semibold">
                            Bangladesh National Qualification Framework (BNQF)
                        </span>.
                    </p>
                </motion.div>

                {/* ── Meta detail cards ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12"
                >
                    {certDetails.map((item, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.02 }}
                            className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[var(--color-primary)]/40 hover:bg-white/8 backdrop-blur-sm transition-all duration-300 cursor-default"
                        >
                            <div className="p-2.5 rounded-xl bg-white/5 shrink-0">
                                {item.icon}
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-widest mb-0.5">
                                    {item.label}
                                </p>
                                <p className="text-sm text-gray-200 font-semibold leading-snug">
                                    {item.value}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* ── Download button ── */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex justify-center mb-10"
                >
                    <a
                        href="/Certificate_Md Al Saef Ratul.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[var(--color-primary)] to-[#9b42cf] text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(var(--color-primary-rgb),0.5)]"
                    >
                        <span className="absolute inset-0 w-full h-full bg-white opacity-20 -skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-all duration-700 ease-out" />
                        <AiOutlineDownload className="text-xl group-hover:animate-bounce relative z-10" />
                        <span className="relative z-10">Download Certificate PDF</span>
                    </a>
                </motion.div>

                {/* ── PDF Viewer ── */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="flex justify-center"
                >
                    <div className="w-full max-w-4xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[var(--color-primary)]/30 rounded-2xl p-3 md:p-6 shadow-2xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(var(--color-primary-rgb),0.12)]">
                        <Document
                            file="/Certificate_Md Al Saef Ratul.pdf"
                            className="flex justify-center items-center flex-col"
                            loading={
                                <div className="flex flex-col justify-center items-center h-64 gap-3">
                                    <div className="w-8 h-8 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
                                    <p className="text-[var(--color-primary)] font-medium animate-pulse">
                                        Loading Certificate...
                                    </p>
                                </div>
                            }
                            error={
                                <div className="flex justify-center items-center h-64 text-center px-4">
                                    <p className="text-red-400 font-medium">
                                        Unable to load PDF. Please use the download button above.
                                    </p>
                                </div>
                            }
                        >
                            <Page
                                pageNumber={1}
                                scale={pdfScale}
                                className="shadow-xl rounded-lg"
                                renderTextLayer={false}
                                renderAnnotationLayer={false}
                            />
                        </Document>
                    </div>
                </motion.div>

                {/* ── Bottom download button ── */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="flex justify-center mt-12"
                >
                    <a
                        href="/Certificate_Md Al Saef Ratul.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[var(--color-primary)] to-[#9b42cf] text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(var(--color-primary-rgb),0.5)]"
                    >
                        <span className="absolute inset-0 w-full h-full bg-white opacity-20 -skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-all duration-700 ease-out" />
                        <AiOutlineDownload className="text-xl group-hover:animate-bounce relative z-10" />
                        <span className="relative z-10">Download Certificate PDF</span>
                    </a>
                </motion.div>

            </div>
        </section>
    );
};

export default Certificate;
