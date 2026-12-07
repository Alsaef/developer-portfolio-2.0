import { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import ProjectCard from './ProjectCard';
import { projectsData } from '../data/portfolioData';

const filterCategories = ['All', 'MERN', 'React', 'Next.js', 'UI'];

const ProjectsShowcase = ({ showSearch = false, headingTag = 'h2' }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const Heading = headingTag;

  const featuredProjects = useMemo(
    () => projectsData.filter((p) => p.featured),
    []
  );

  const restProjects = useMemo(() => {
    return projectsData.filter((proj) => {
      if (selectedCategory === 'All' && !searchQuery.trim() && proj.featured) {
        return false;
      }

      const matchesCategory =
        selectedCategory === 'All' ||
        proj.category === selectedCategory ||
        (selectedCategory === 'MERN' &&
          (proj.tags.includes('MongoDB') || proj.tags.includes('Node.js'))) ||
        (selectedCategory === 'React' && proj.tags.includes('React.js')) ||
        (selectedCategory === 'Next.js' && proj.tags.includes('Next.js'));

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        proj.title.toLowerCase().includes(q) ||
        proj.outcome.toLowerCase().includes(q) ||
        proj.tags.some((tag) => tag.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const showFeaturedRow = selectedCategory === 'All' && !searchQuery.trim();

  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-10">
        <Heading className="text-2xl md:text-4xl font-bold text-white tracking-wide">
          Featured <span className="text-[var(--color-primary)]">Projects</span>
        </Heading>
        <p className="text-gray-300 text-base mt-2 max-w-2xl mx-auto">
          Real-world web applications and client deliverables engineered with React, Next.js, Node.js, and MongoDB.
        </p>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          {showSearch && (
            <search className="w-full sm:w-72">
              <label htmlFor="project-search" className="visually-hidden">
                Search projects by title or stack
              </label>
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title or stack..."
                className="w-full min-h-[44px] bg-white/5 border border-white/15 focus:border-[var(--color-primary)] rounded-xl px-4 py-2 text-sm text-white placeholder-gray-400"
              />
            </search>
          )}

          <div
            role="group"
            aria-label="Filter projects by stack"
            className="flex flex-wrap justify-center gap-2"
          >
            {filterCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[var(--color-accent-solid)] text-white shadow'
                      : 'bg-white/5 text-gray-200 hover:bg-white/10 border border-white/15'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top 3 Featured Projects (Larger focus row) */}
      {showFeaturedRow && (
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                featured
                imgPath={project.imgPath}
                title={project.title}
                outcome={project.outcome}
                description={project.description}
                ghLink={project.ghLink}
                demoLink={project.demoLink}
                tags={project.tags}
              />
            ))}
          </div>
        </div>
      )}

      {/* Remaining / Filtered Projects Grid */}
      {restProjects.length === 0 ? (
        <div className="text-center py-12 bg-white/[0.04] rounded-2xl border border-white/10 max-w-md mx-auto">
          <p className="text-gray-300 text-base">No projects matched your filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-4 min-h-[44px] px-5 py-2 rounded-xl bg-[var(--color-accent-solid)] text-white text-sm font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div>
          {showFeaturedRow && (
            <h3 className="text-lg font-semibold text-gray-200 mb-5">
              More Projects &amp; Client Deliverables
            </h3>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {restProjects.map((project) => (
              <ProjectCard
                key={project.id}
                featured={project.featured && !showFeaturedRow}
                imgPath={project.imgPath}
                title={project.title}
                outcome={project.outcome}
                description={project.description}
                ghLink={project.ghLink}
                demoLink={project.demoLink}
                tags={project.tags}
              />
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 text-center">
        <Link
          to="/clients"
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-xl border border-white/20 hover:border-[var(--color-primary)] text-sm font-semibold text-white hover:text-[var(--color-primary)] transition-colors"
        >
          View Client Case Studies →
        </Link>
      </div>
    </section>
  );
};

ProjectsShowcase.propTypes = {
  showSearch: PropTypes.bool,
  headingTag: PropTypes.oneOf(['h1', 'h2']),
};

export default ProjectsShowcase;
