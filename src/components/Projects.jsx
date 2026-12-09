import { projectsData } from '../data/projects';

function ProjectCard({ proj, featured = false }) {
  const handleImageError = (e) => {
    const image = e.currentTarget;
    if (!image.dataset.fallback) {
      image.dataset.fallback = 'true';
      image.src = '/images/fallback-placeholder.svg';
    }
  };

  return (
    <article className={`project-card${featured ? ' project-ai-feature' : ''}`}>
      <figure className="project-card-image-wrap project-showcase-cover">
        <img
          src={proj.image}
          alt={proj.imageAlt}
          loading="lazy"
          width={1080}
          height={600}
          decoding="async"
          onError={handleImageError}
        />
        <figcaption>{proj.imageCredit || 'Project illustration'}</figcaption>
      </figure>

      {/* Card Body */}
      <div className="project-card-body">
        <div className="project-badge-row">
          <span className="project-category-tag">{proj.category}</span>
          {proj.awardBadge && (
            <span className="project-award-tag">{proj.awardBadge}</span>
          )}
        </div>

        <h4 className="project-title">{proj.title}</h4>
        <p className="project-tagline">{proj.tagline}</p>
        <p className="project-problem-text">{proj.problem}</p>

        {proj.contributionSummary && (
          <p className="project-contribution"><strong>My contribution:</strong> {proj.contributionSummary}</p>
        )}
        <div className="project-tech-tags">
          {proj.techStack.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
        {(proj.liveDemoUrl || proj.demoVideoUrl) && (
          <div className="project-showcase-actions project-link-list">
            {proj.liveDemoUrl && (
              <a href={proj.liveDemoUrl} className="btn-primary" target="_blank" rel="noopener noreferrer">
                Try the live app <span aria-hidden="true">↗</span>
              </a>
            )}
            {proj.demoVideoUrl && (
              <a href={proj.demoVideoUrl} className="btn-secondary" target="_blank" rel="noopener noreferrer">
                Watch recorded demo <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const aiApps = projectsData.projects.filter((proj) => proj.section === 'ai-apps');
  const otherProjects = projectsData.projects.filter((proj) => proj.section !== 'ai-apps');

  return (
    <section className="portfolio-section" id="projects">
      <div className="container">
        <div className="section-header-box">
          <div className="section-eyebrow">
            <span>//</span>
            <span>{projectsData.sectionSubtitle}</span>
          </div>
          <h2 className="section-title">{projectsData.sectionTitle}</h2>
          <p className="section-intro">{projectsData.intro}</p>
        </div>

        {aiApps.length > 0 && (
          <section className="project-showcase-group" id="ai-apps" aria-labelledby="ai-apps-title">
            <h3 className="project-showcase-group-title" id="ai-apps-title">AI Apps</h3>
            <div className="project-ai-stack">
              {aiApps.map((proj) => <ProjectCard key={proj.id} proj={proj} featured />)}
            </div>
          </section>
        )}

        {otherProjects.length > 0 && (
          <section className="project-showcase-group" aria-labelledby="other-projects-title">
            <h3 className="project-showcase-group-title" id="other-projects-title">Other Projects</h3>
            <div className="projects-grid">
              {otherProjects.map((proj) => <ProjectCard key={proj.id} proj={proj} />)}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
