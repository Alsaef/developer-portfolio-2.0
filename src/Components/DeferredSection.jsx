import { Suspense, useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

/**
 * Keeps the target anchor wrapper in the DOM immediately for hash navigation,
 * while deferring lazy-chunk mounting until the section nears the viewport
 * or the browser is idle / user jumps to it.
 */
const DeferredSection = ({ anchorId, minHeight = '240px', children }) => {
  const containerRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (shouldRender) return undefined;

    // If the URL hash targets this section (or a child), render immediately
    if (window.location.hash === `#${anchorId}`) {
      setShouldRender(true);
      return undefined;
    }

    const handleHashChange = () => {
      if (window.location.hash === `#${anchorId}`) {
        setShouldRender(true);
      }
    };
    window.addEventListener('hashchange', handleHashChange);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    // Fallback: also allow idle load after initial hero paint so scrollspy/anchors settle
    let idleId = null;
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(() => setShouldRender(true), { timeout: 3000 });
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      observer.disconnect();
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
    };
  }, [anchorId, shouldRender]);

  return (
    <div ref={containerRef} id={anchorId} style={shouldRender ? undefined : { minHeight }}>
      {shouldRender ? (
        <Suspense
          fallback={
            <div className="py-16 text-center text-sm text-gray-400" role="status">
              Loading section...
            </div>
          }
        >
          {children}
        </Suspense>
      ) : null}
    </div>
  );
};

DeferredSection.propTypes = {
  anchorId: PropTypes.string.isRequired,
  minHeight: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default DeferredSection;
