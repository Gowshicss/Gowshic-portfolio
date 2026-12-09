import { projectsData } from '../data/projects';

export default function Projects() {
  const handleImageError = (e) => {
    const image = e.currentTarget;
    if (!image.dataset.fallback) {
      image.dataset.fallback = 'true';
      image.src = '/images/fallback-placeholder.svg';
    }
  };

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

        <div className="projects-grid">
          {projectsData.projects.map((proj) => (
            <article key={proj.id} className="project-card">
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

                <h3 className="project-title">{proj.title}</h3>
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
                {proj.demoVideoUrl && (
                  <div className="project-showcase-actions">
                    <a href={proj.demoVideoUrl} className="btn-secondary" target="_blank" rel="noopener noreferrer">
                      Watch local demo recording <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
