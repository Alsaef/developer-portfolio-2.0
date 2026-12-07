import { lazy, Suspense, useEffect, useState } from 'react';

const ParticlesCanvas = lazy(() => import('./ParticlesCanvas'));

const ParticlesBackground = () => {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (mobileQuery.matches || motionQuery.matches) {
      return undefined;
    }

    let cancelled = false;
    let idleId = null;
    let fallbackTimer = null;

    const triggerLoad = () => {
      if (!cancelled && !mobileQuery.matches && !motionQuery.matches) {
        setShouldLoad(true);
      }
    };

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(triggerLoad, { timeout: 2500 });
    } else {
      fallbackTimer = window.setTimeout(triggerLoad, 1500);
    }

    const handleChange = () => {
      if (mobileQuery.matches || motionQuery.matches) {
        setShouldLoad(false);
      }
    };

    mobileQuery.addEventListener('change', handleChange);
    motionQuery.addEventListener('change', handleChange);

    return () => {
      cancelled = true;
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
      }
      mobileQuery.removeEventListener('change', handleChange);
      motionQuery.removeEventListener('change', handleChange);
    };
  }, []);

  if (!shouldLoad) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <ParticlesCanvas />
    </Suspense>
  );
};

export default ParticlesBackground;
