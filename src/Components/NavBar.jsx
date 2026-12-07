import { useEffect, useRef, useState } from 'react';
import {
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
  AiOutlineUser,
  AiOutlineMail,
  AiOutlineSafetyCertificate,
  AiOutlineMenu,
  AiOutlineClose,
} from 'react-icons/ai';
import { BsBriefcase } from 'react-icons/bs';
import { CgFileDocument } from 'react-icons/cg';
import { ImBlog } from 'react-icons/im';
import { Link, NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { name: 'HOME', path: '/', sectionId: 'hero', icon: AiOutlineHome },
  { name: 'PROJECTS', path: '/projects', sectionId: 'projects', icon: AiOutlineFundProjectionScreen },
  { name: 'ABOUT', path: '/about', sectionId: 'about', icon: AiOutlineUser },
  { name: 'CLIENTS', path: '/clients', sectionId: null, icon: BsBriefcase },
  { name: 'RESUME', path: '/resume', sectionId: null, icon: CgFileDocument },
  { name: 'CERTIFICATE', path: '/certificate', sectionId: null, icon: AiOutlineSafetyCertificate },
  { name: 'CONTACT', path: '/contact', sectionId: 'contact', icon: AiOutlineMail },
];

const AppBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const dialogRef = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Sticky navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scrollspy for active section on Home page
  useEffect(() => {
    if (!isHome) return undefined;

    const sectionIds = ['hero', 'skills', 'projects', 'about', 'services', 'contact'];
    const mapToNav = {
      hero: 'hero',
      skills: 'hero',
      projects: 'projects',
      about: 'about',
      services: 'about',
      contact: 'contact',
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('id');
          if (id && mapToNav[id]) {
            setActiveSection(mapToNav[id]);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0, 0.25, 0.5] }
    );

    const observeTargets = () => {
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    };

    observeTargets();
    // Re-check briefly after lazy sections mount
    const timer = window.setTimeout(observeTargets, 600);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [isHome]);

  // Sync <dialog> modal state and lock body scroll while mobile menu is open
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (isMenuOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleLinkClick = (e, item) => {
    setIsMenuOpen(false);
    if (isHome && item.sectionId) {
      e.preventDefault();
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(item.sectionId);
      }
    }
  };

  const renderDesktopLinks = () =>
    navItems.map((item) => {
      const Icon = item.icon;
      const isSectionActive = isHome && item.sectionId && activeSection === item.sectionId;

      return (
        <NavLink
          key={item.name}
          to={item.path}
          onClick={(e) => handleLinkClick(e, item)}
          aria-current={isSectionActive ? 'location' : undefined}
          className={({ isActive }) => {
            const active = isHome ? isSectionActive : isActive;
            return `group relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 min-h-[40px] ${
              active
                ? 'text-[var(--color-primary)] font-semibold'
                : 'text-gray-200 hover:text-[var(--color-primary)]'
            }`;
          }}
        >
          {({ isActive }) => {
            const active = isHome ? isSectionActive : isActive;
            return (
              <>
                <Icon className="shrink-0" size={17} aria-hidden="true" />
                <span className="tracking-wide">{item.name}</span>
                <span
                  className={`absolute bottom-0.5 left-3 right-3 h-[2px] bg-[var(--color-primary)] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </>
            );
          }}
        </NavLink>
      );
    });

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-2.5 bg-[#0b0b12]/90 backdrop-blur-md shadow-lg border-b border-white/10'
          : 'py-3.5 bg-[#0b0b12]/40 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary" className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link to="/" className="group flex items-center gap-1.5 min-h-[44px]">
          <span className="text-[var(--color-primary)] text-xl md:text-2xl font-bold tracking-wider transition-all duration-200">
            A S RATUL
          </span>
          <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {renderDesktopLinks()}
          <a
            href="https://code-blog-2-0.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-primary)]/50 text-white hover:bg-[var(--color-accent-solid)] hover:border-transparent transition-colors duration-200 text-sm font-medium min-h-[40px]"
          >
            <ImBlog size={15} aria-hidden="true" />
            <span>BLOGS</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-drawer"
          className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-white/15 bg-white/5 text-white hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]/50 transition-colors"
        >
          <AiOutlineMenu size={22} aria-hidden="true" />
        </button>
      </nav>

      {/* Mobile Navigation Drawer (<dialog>) */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onCancel={(e) => {
          e.preventDefault();
          setIsMenuOpen(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setIsMenuOpen(false);
          }
        }}
        className="Drawer lg:hidden"
      >
        <div className="Drawer-sheet ml-auto bg-[#11101d] border-l border-white/10 p-6 flex flex-col justify-between text-white shadow-2xl">
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-white/10">
              <span className="text-[var(--color-primary)] text-lg font-bold tracking-wider">
                A S RATUL
              </span>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-white/15 bg-white/5 text-gray-200 hover:text-white hover:border-[var(--color-primary)]/50 transition-colors"
              >
                <AiOutlineClose size={20} aria-hidden="true" />
              </button>
            </div>

            <ul className="mt-6 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isSectionActive = isHome && item.sectionId && activeSection === item.sectionId;

                return (
                  <li key={item.name}>
                    <NavLink
                      to={item.path}
                      onClick={(e) => handleLinkClick(e, item)}
                      className={({ isActive }) => {
                        const active = isHome ? isSectionActive : isActive;
                        return `flex items-center gap-3 px-4 min-h-[48px] rounded-xl text-base font-medium transition-colors ${
                          active
                            ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary)] border border-[var(--color-primary)]/40 font-semibold'
                            : 'text-gray-200 hover:bg-white/5 hover:text-white border border-transparent'
                        }`;
                      }}
                    >
                      <Icon size={20} aria-hidden="true" />
                      <span>{item.name}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <a
              href="https://code-blog-2-0.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl bg-[var(--color-accent-solid)] hover:bg-[var(--color-accent-solid-hover)] text-white font-semibold text-sm transition-colors"
            >
              <ImBlog size={16} aria-hidden="true" />
              <span>Read My Blogs</span>
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
};

export default AppBar;
