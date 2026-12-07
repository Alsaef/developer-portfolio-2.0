import { useCallback } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';

const particlesOptions = {
  background: {
    color: 'transparent',
  },
  fpsLimit: 45,
  particles: {
    number: {
      value: 38,
      density: {
        enable: true,
        area: 1000,
      },
    },
    color: {
      value: ['#ffffff', '#c084f5'],
    },
    size: {
      value: { min: 1, max: 2.2 },
    },
    move: {
      enable: true,
      speed: 0.25,
      direction: 'none',
      random: true,
      outModes: {
        default: 'out',
      },
    },
    opacity: {
      value: { min: 0.08, max: 0.35 },
    },
    shape: {
      type: 'circle',
    },
    links: {
      enable: true,
      distance: 140,
      color: '#c084f5',
      opacity: 0,
      width: 1,
    },
  },
  interactivity: {
    detectsOn: 'window',
    events: {
      onHover: {
        enable: true,
        mode: 'grab',
      },
      resize: true,
    },
    modes: {
      grab: {
        distance: 160,
        links: {
          opacity: 0.28,
          color: '#c084f5',
        },
      },
    },
  },
  detectRetina: true,
};

const ParticlesCanvas = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={particlesOptions}
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
    />
  );
};

export default ParticlesCanvas;
