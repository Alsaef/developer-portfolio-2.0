import PropTypes from 'prop-types';
import { CgWebsite } from 'react-icons/cg';
import { BsGithub } from 'react-icons/bs';

const ProjectCard = ({
  imgPath,
  title,
  outcome,
  description,
  ghLink,
  demoLink,
  tags = [],
  featured = false,
}) => {
  const summary = outcome || description;

  return (
    <article
      className={`group flex flex-col h-full bg-white/[0.04] border rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)]/50 ${
        featured
          ? 'border-[var(--color-primary)]/35 shadow-[0_8px_30px_rgba(var(--color-primary-rgb),0.12)]'
          : 'border-white/10'
      }`}
    >
      {/* Unified 16:9 thumbnail */}
      <div className="relative w-full aspect-video overflow-hidden border-b border-white/10 bg-[#141320]">
        {featured && (
          <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[var(--color-accent-solid)] text-white shadow">
            Featured
          </span>
        )}
        <img
          src={imgPath}
          alt={`${title} web application preview`}
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Unified Card Body */}
      <div className="flex flex-col flex-grow p-5 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold text-white tracking-wide group-hover:text-[var(--color-primary)] transition-colors">
          {title}
        </h3>

        <p className="text-gray-300 text-sm leading-[1.6] mt-2 mb-4 line-clamp-2 flex-grow">
          {summary}
        </p>

        {/* Tech stack chips */}
        {tags.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 mb-5" aria-label={`${title} tech stack`}>
            {tags.map((tag) => (
              <li
                key={tag}
                className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/25"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        {/* Live + GitHub Buttons (44px+ tap targets) */}
        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/10">
          {demoLink && demoLink !== '#' && demoLink.length > 1 && (
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit live demo of ${title}`}
              className="flex-1 inline-flex justify-center items-center gap-2 min-h-[44px] px-3 py-2 rounded-xl bg-[var(--color-accent-solid)] hover:bg-[var(--color-accent-solid-hover)] text-white font-semibold text-sm transition-colors"
            >
              <CgWebsite size={17} aria-hidden="true" />
              <span>Live</span>
            </a>
          )}

          {ghLink && ghLink !== '#' && ghLink.length > 1 && (
            <a
              href={ghLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} source code on GitHub`}
              className="flex-1 inline-flex justify-center items-center gap-2 min-h-[44px] px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[var(--color-primary)]/50 text-white font-medium text-sm transition-colors"
            >
              <BsGithub size={17} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

ProjectCard.propTypes = {
  imgPath: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  outcome: PropTypes.string,
  description: PropTypes.string,
  ghLink: PropTypes.string,
  demoLink: PropTypes.string,
  tags: PropTypes.arrayOf(PropTypes.string),
  featured: PropTypes.bool,
};

export default ProjectCard;
