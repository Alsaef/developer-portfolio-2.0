import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const PdfView = () => {
  const containerRef = useRef(null);
  const [pageWidth, setPageWidth] = useState(680);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        const available = containerRef.current.clientWidth - 24;
        setPageWidth(Math.max(260, Math.min(available, 820)));
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  return (
    <div ref={containerRef} className="flex justify-center mt-8 w-full relative z-10">
      <div className="w-full max-w-4xl bg-white/[0.04] border border-white/10 p-3 md:p-6 rounded-2xl shadow-xl overflow-hidden">
        <Document
          file="/al-saef-ratut-cv.pdf"
          className="flex justify-center flex-col items-center"
          loading={
            <div className="flex justify-center items-center h-64">
              <p className="text-[var(--color-primary)] font-medium text-base">
                Loading Document...
              </p>
            </div>
          }
          error={
            <div className="flex justify-center items-center h-64 text-center px-4">
              <p className="text-red-300 font-medium">
                Failed to load PDF. Please use the download button above.
              </p>
            </div>
          }
        >
          <Page
            pageNumber={1}
            width={pageWidth}
            className="shadow-lg max-w-full"
            renderTextLayer={false}
            renderAnnotationLayer={false}
          />
        </Document>
      </div>
    </div>
  );
};

export default PdfView;
