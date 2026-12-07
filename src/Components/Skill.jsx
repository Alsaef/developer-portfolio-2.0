import PropTypes from 'prop-types';
import {
  SiBootstrap,
  SiCss3,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLinux,
  SiMongodb,
  SiMongoose,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVisualstudiocode,
} from 'react-icons/si';
import { AiOutlineApi } from 'react-icons/ai';
import { BsLayers } from 'react-icons/bs';
import { TbWebhook } from 'react-icons/tb';
import { skillCategories, additionalSkills } from '../data/portfolioData';

const skillIconMap = {
  'React.js': SiReact,
  'Next.js': SiNextdotjs,
  JavaScript: SiJavascript,
  HTML5: SiHtml5,
  CSS3: SiCss3,
  'Tailwind CSS': SiTailwindcss,
  Bootstrap: SiBootstrap,
  'Context API': BsLayers,
  GSAP: SiGreensock,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  'REST APIs': AiOutlineApi,
  'JWT Auth': SiJsonwebtokens,
  Firebase: SiFirebase,
  'Webhook Integrations': TbWebhook,
  MongoDB: SiMongodb,
  Mongoose: SiMongoose,
  Git: SiGit,
  GitHub: SiGithub,
  'VS Code': SiVisualstudiocode,
  Linux: SiLinux,
  Postman: SiPostman,
  Vercel: SiVercel,
  Netlify: SiNetlify,
  TypeScript: SiTypescript,
  Python: SiPython,
  'Redux Toolkit': SiRedux,
};

const SkillChip = ({ name, variant = 'default' }) => {
  const Icon = skillIconMap[name];
  const baseClass =
    variant === 'accent'
      ? 'border-[var(--color-primary)]/40 text-white bg-[var(--color-primary)]/10'
      : 'border-white/10 text-gray-200 bg-white/5 hover:border-[var(--color-primary)]/40';

  return (
    <li
      className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${baseClass}`}
    >
      {Icon && (
        <Icon
          className="text-[var(--color-primary)] shrink-0"
          size={14}
          aria-hidden="true"
        />
      )}
      <span>{name}</span>
    </li>
  );
};

SkillChip.propTypes = {
  name: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(['default', 'accent']),
};

const Skill = () => {
  return (
    <section id="skills" className="py-12 md:py-16 px-4 sm:px-6 max-w-6xl mx-auto relative z-10">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-4xl font-bold text-white tracking-wide">
          Technical <span className="text-[var(--color-primary)]">Skillset</span>
        </h2>
        <p className="text-gray-300 text-base mt-2 max-w-xl mx-auto">
          Technologies I actively use across production client work and full-stack projects.
        </p>
      </div>

      {/* Category cards: Frontend / Backend / Database / Tools */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 flex flex-col hover:border-[var(--color-primary)]/40 transition-colors"
          >
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" aria-hidden="true" />
              <span>{category.title}</span>
            </h3>
            <ul className="flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <SkillChip key={skill} name={skill} />
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Already learned special / additional skills */}
      <div className="mt-6 bg-white/[0.03] border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <h3 className="text-sm font-semibold text-white">Additional &amp; Specialized Skills</h3>
          <p className="text-xs text-gray-300 mt-0.5">
            Already learned and ready for production beyond the core MERN stack.
          </p>
        </div>
        <ul className="flex flex-wrap justify-center sm:justify-end gap-2">
          {additionalSkills.map((item) => (
            <SkillChip key={item} name={item} variant="accent" />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skill;
