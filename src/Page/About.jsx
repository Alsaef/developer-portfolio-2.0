import { Helmet } from 'react-helmet-async';
import aboutImg from '../assets/Images/Banner/about.webp';
import Github from '../Components/Github';
import Skill from '../Components/Skill';

const highlights = [
  {
    label: 'What I build',
    text: 'Full-stack MERN web applications, responsive React/Next.js frontends, and e-commerce platforms.',
  },
  {
    label: 'For whom',
    text: 'Businesses, startups, and agencies that need reliable, fast, production-ready web solutions.',
  },
  {
    label: 'How I work',
    text: 'Clean, maintainable code with JWT authentication, pagination, dynamic filtering, and Linux/VS Code workflows.',
  },
];

const About = () => {
  return (
    <div className="relative min-h-screen py-12 md:py-16 pb-20">
      <Helmet>
        <title>About Me | Al Saef Ratul</title>
        <meta
          name="description"
          content="Learn more about Md. Al Saef Ratul, a Frontend & MERN Stack Developer in Dhaka building robust web applications and open-source platforms."
        />
        <link rel="canonical" href="https://developer-ratul.netlify.app/about" />
        <meta property="og:type" content="profile" />
        <meta property="og:title" content="About Me | Al Saef Ratul" />
        <meta
          property="og:description"
          content="Frontend & MERN Stack Developer with real-world project experience in modern web technologies."
        />
        <meta property="og:url" content="https://developer-ratul.netlify.app/about" />
        <meta property="og:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Me | Al Saef Ratul" />
        <meta
          name="twitter:description"
          content="Frontend & MERN Stack Developer with real-world project experience."
        />
        <meta name="twitter:image" content="https://developer-ratul.netlify.app/og-image.jpg" />
      </Helmet>

      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 lg:gap-14 bg-white/[0.04] border border-white/10 rounded-2xl p-6 sm:p-8 md:p-10">
          <div className="flex-1 text-left space-y-5">
            <h1 className="text-[32px] md:text-[42px] font-bold text-white tracking-wide">
              Know Who <span className="text-[var(--color-primary)]">I&apos;M</span>
            </h1>

            <p className="text-gray-200 text-base md:text-lg leading-[1.6]">
              Hi, I&apos;m <strong className="text-white">Md. Al Saef Ratul</strong>, a Computer Science student and dedicated web developer specializing in the MERN stack. I build dynamic, responsive applications grounded in core <span className="text-[var(--color-primary)] font-semibold">React.js</span> principles, Tailwind CSS, Node.js, Express.js, and MongoDB.
            </p>

            <ul className="space-y-3 border-l-2 border-[var(--color-primary)] pl-4 py-1">
              {highlights.map((item) => (
                <li key={item.label} className="text-sm md:text-base text-gray-300 leading-[1.6]">
                  <strong className="text-[var(--color-primary)]">{item.label}:</strong> {item.text}
                </li>
              ))}
            </ul>

            <p className="text-gray-300 text-base leading-[1.6]">
              Beyond foundational projects like <em>Code Blog</em> and <em>Dnk Shop</em>, I built <strong>English Window</strong>, an open-source MERN vocabulary learning platform, and engineered real-world business solutions including automated Steadfast Courier webhooks for <strong>Sarail 1 to 99 Plus Shop</strong> and a WhatsApp ordering flow for <strong>Rizik Restaurant</strong>.
            </p>
          </div>

          <div className="shrink-0 flex justify-center">
            <div className="w-[220px] sm:w-[260px] md:w-[320px] aspect-square rounded-2xl bg-[#f8f7fc] p-4 flex items-center justify-center border border-white/15 shadow-xl overflow-hidden">
              <img
                src={aboutImg}
                alt="Md. Al Saef Ratul working on web development"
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

      <div className="mt-8 space-y-8">
        <Skill />
        <Github />
      </div>
    </div>
  );
};

export default About;
