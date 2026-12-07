import {
  AiFillGithub,
  AiFillLinkedin,
  AiFillFacebook,
  AiOutlineMail,
  AiOutlinePhone,
  AiOutlineArrowUp,
} from 'react-icons/ai';
import { Link } from 'react-router-dom';

const socialLinks = [
  {
    name: 'GitHub',
    icon: AiFillGithub,
    url: 'https://github.com/Alsaef',
  },
  {
    name: 'LinkedIn',
    icon: AiFillLinkedin,
    url: 'https://www.linkedin.com/in/al-saef-ratul-b0a380276/',
  },
  {
    name: 'Facebook',
    icon: AiFillFacebook,
    url: 'https://www.facebook.com/a.s.ratul.102391',
  },
];

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Clients', to: '/clients' },
  { label: 'Resume', to: '/resume' },
  { label: 'Certificate', to: '/certificate' },
  { label: 'Contact', to: '/contact' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative z-10 mt-16 bg-[#07070c] text-gray-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start text-center md:text-left">
          {/* Brand & Identity */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white tracking-wider">
              A S <span className="text-[var(--color-primary)]">RATUL</span>
            </h2>
            <p className="text-sm text-gray-300 font-medium">
              MERN Stack &amp; React Developer · Dhaka, Bangladesh
            </p>
            <p className="text-xs text-gray-400">
              Fast, scalable web apps for businesses and startups.
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer navigation" className="flex flex-col items-center md:items-start">
            <h3 className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">
              Quick Navigation
            </h3>
            <ul className="flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center min-h-[36px] text-gray-300 hover:text-[var(--color-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Direct Contact & Socials */}
          <div className="flex flex-col items-center md:items-end space-y-4">
            <div className="flex flex-col sm:flex-row md:flex-col items-center md:items-end gap-2.5 text-sm font-medium">
              <a
                href="mailto:saef.ratul@gmail.com"
                className="inline-flex items-center gap-2 text-gray-200 hover:text-[var(--color-primary)] transition-colors min-h-[36px]"
              >
                <AiOutlineMail className="text-[var(--color-primary)]" size={18} aria-hidden="true" />
                <span>saef.ratul@gmail.com</span>
              </a>
              <a
                href="tel:+8801867781018"
                className="inline-flex items-center gap-2 text-gray-200 hover:text-[var(--color-primary)] transition-colors min-h-[36px]"
              >
                <AiOutlinePhone className="text-[var(--color-primary)]" size={18} aria-hidden="true" />
                <span>+880 1867-781018</span>
              </a>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[var(--color-primary)]/50 text-gray-300 hover:text-[var(--color-primary)] transition-colors"
                  >
                    <Icon size={20} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© {currentYear} Md. Al Saef Ratul. All rights reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-full border border-[var(--color-primary)]/40 text-[var(--color-primary)] text-sm font-medium hover:bg-[var(--color-primary)]/10 transition-colors"
            aria-label="Back to top"
          >
            <AiOutlineArrowUp aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
