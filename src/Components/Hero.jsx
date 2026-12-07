import homeHeroWebp from '../assets/Images/Banner/my-bg.webp';
import homeHeroAvif from '../assets/Images/Banner/my-bg.avif';

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative w-full py-12 md:py-20 px-4 sm:px-6 overflow-x-clip"
    >
      {/* Subtle static ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/4 w-72 h-72 rounded-full bg-[var(--color-primary)] opacity-15 blur-[120px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 md:gap-12">
        {/* Text first on mobile and left on desktop */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/35 text-[var(--color-primary)] text-xs font-semibold tracking-wide">
            <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
            <span>Available for Freelance &amp; Full-Time Roles</span>
          </div>

          <h1 className="text-[32px] md:text-[42px] lg:text-[48px] font-bold text-white leading-[1.2] tracking-tight">
            I build <span className="text-[var(--color-primary)]">fast MERN web apps</span> that help businesses sell and grow.
          </h1>

          <p className="text-base md:text-lg text-gray-200 leading-[1.6] max-w-2xl mx-auto md:mx-0">
            Md. Al Saef Ratul — Frontend &amp; MERN Stack Developer in Dhaka specializing in React.js, Node.js, Express, and MongoDB.
          </p>

          {/* Proof strip */}
          <ul
            aria-label="Key highlights"
            className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-sm text-gray-300 font-medium pt-1"
          >
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
              <span>15+ Projects Built</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
              <span>React · Node · MongoDB</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
              <span>24 Hours Response</span>
            </li>
          </ul>

          {/* Single Primary CTA + Secondary Outline CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-[var(--color-accent-solid)] hover:bg-[var(--color-accent-solid-hover)] text-white font-semibold text-base transition-colors shadow-lg"
            >
              <span>View My Work</span>
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-transparent hover:bg-white/10 border border-white/25 hover:border-[var(--color-primary)] text-white font-semibold text-base transition-colors"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right side (second on mobile, smaller on mobile): Portrait */}
        <div className="flex justify-center md:justify-end shrink-0">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full bg-[var(--color-primary)]/20 blur-2xl pointer-events-none"
            />
            <picture>
              <source srcSet={homeHeroAvif} type="image/avif" />
              <source srcSet={homeHeroWebp} type="image/webp" />
              <img
                src={homeHeroWebp}
                alt="Md. Al Saef Ratul, Frontend and MERN Stack Developer"
                width={835}
                height={829}
                {...{ fetchpriority: 'high' }}
                loading="eager"
                decoding="async"
                className="relative w-[180px] sm:w-[220px] md:w-[320px] lg:w-[380px] h-auto object-contain drop-shadow-2xl"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
