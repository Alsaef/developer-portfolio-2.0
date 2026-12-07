import aboutImg from '../assets/Images/Banner/about.webp';
import { AiFillGithub, AiFillLinkedin, AiFillFacebook } from 'react-icons/ai';

const highlights = [
  {
    label: 'What I build',
    text: 'Full-stack MERN web applications, responsive React/Next.js frontends, and e-commerce stores.',
  },
  {
    label: 'For whom',
    text: 'Businesses, agencies, and startups looking for fast, reliable, conversion-ready web products.',
  },
  {
    label: 'How I work',
    text: 'Clean component architecture, JWT auth & REST APIs, developed efficiently in Linux & VS Code.',
  },
];

const MainSection = () => {
  return (
    <section id="about" className="relative py-12 md:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-4xl font-bold text-white tracking-wide">
          About <span className="text-[var(--color-primary)]">Me</span>
        </h2>
      </div>

      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 lg:gap-14 bg-white/[0.04] border border-white/10 rounded-2xl p-6 sm:p-8 md:p-10">
        {/* Story broken into 2-3 short paragraphs + highlight list in the middle */}
        <div className="flex-1 text-left space-y-5">
          <p className="text-gray-200 text-base md:text-lg leading-[1.6]">
            Hi, I&apos;m <strong className="text-white">Md. Al Saef Ratul</strong>, a Computer Science student and dedicated Frontend &amp; MERN Stack Developer. I fell in love with programming and focused on mastering the tools that turn business ideas into fast, reliable web products.
          </p>

          {/* Middle Highlight List */}
          <ul className="space-y-3 border-l-2 border-[var(--color-primary)] pl-4 py-1">
            {highlights.map((item) => (
              <li key={item.label} className="text-sm md:text-base text-gray-300 leading-[1.6]">
                <strong className="text-[var(--color-primary)]">{item.label}:</strong> {item.text}
              </li>
            ))}
          </ul>

          <p className="text-gray-300 text-base leading-[1.6]">
            My core stack centers on <strong className="text-white">React.js, Node.js, Express.js, and MongoDB</strong>—with hands-on delivery across open-source platforms like <em>English Window</em> and production client work including <em>Sarail 1 to 99 Plus Shop</em> and <em>Rizik Restaurant</em>.
          </p>

          {/* Connect links */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-gray-300 mr-1">Connect:</span>
            {[
              { icon: AiFillGithub, url: 'https://github.com/Alsaef', name: 'GitHub' },
              { icon: AiFillLinkedin, url: 'https://www.linkedin.com/in/al-saef-ratul-b0a380276/', name: 'LinkedIn' },
              { icon: AiFillFacebook, url: 'https://www.facebook.com/a.s.ratul.102391', name: 'Facebook' },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-white/5 hover:bg-[var(--color-primary)]/15 border border-white/10 hover:border-[var(--color-primary)]/50 text-gray-200 hover:text-[var(--color-primary)] transition-colors"
                >
                  <Icon size={20} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Square-cropped / light-background friendly visual */}
        <div className="shrink-0 flex justify-center">
          <div className="w-[220px] sm:w-[260px] md:w-[300px] aspect-square rounded-2xl bg-[#f8f7fc] p-4 flex items-center justify-center border border-white/15 shadow-xl overflow-hidden">
            <img
              src={aboutImg}
              alt="Developer working at a desk illustration"
              width={640}
              height={441}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainSection;
