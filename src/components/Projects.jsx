import React, { useState } from 'react';
import { CheckCircle2, Clock3, ExternalLink, Github } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ProjectShowcaseVisual } from './ProjectShowcaseVisual';
import { ProjectScreenshotShowcase } from './ProjectScreenshotShowcase';
import { Reveal } from './Reveal';

function ProjectCard({ project, delay, variant }) {
  const [imageError, setImageError] = useState(false);
  const hasScreenshots = Array.isArray(project.screenshots) && project.screenshots.length > 0;
  const showCustomImage = Boolean(project.image) && !imageError;

  return (
    <Reveal variant={variant} delay={delay} as="article" className="project-card">
      <div className="project-media">
        {hasScreenshots ? (
          <ProjectScreenshotShowcase project={project} />
        ) : showCustomImage ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <ProjectShowcaseVisual type={project.visualType} />
        )}
        {project.imageCaption && (
          <span className="project-media-caption">{project.imageCaption}</span>
        )}
      </div>

      <div className="project-body">
        <div className="project-meta-row">
          <span className="badge badge--blue">{project.category}</span>
          <span className="badge">Role: {project.role}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-tagline">{project.tagline}</p>
        <p className="project-summary">{project.summary}</p>

        <div className="project-features">
          <div>
            <p className="feature-group-label feature-group-label--green">
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>Implemented / Core Focus</span>
            </p>
            <ul className="feature-list">
              {project.implementedFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          {project.inDevelopmentFeatures?.length > 0 && (
            <div>
              <p className="feature-group-label feature-group-label--amber">
                <Clock3 size={13} aria-hidden="true" />
                <span>In Development</span>
              </p>
              <ul className="feature-list">
                {project.inDevelopmentFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="project-tags" aria-label="Project focus tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="project-actions">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled
              title="Add the GitHub URL in src/data/portfolioData.js"
              aria-label={`${project.title} ${project.githubPlaceholderLabel || 'GitHub link pending'}`}
            >
              <Github size={16} aria-hidden="true" />
              <span>{project.githubPlaceholderLabel || 'GitHub (Pending Link)'}</span>
            </button>
          )}

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled
              title="Add the Live Demo URL in src/data/portfolioData.js"
              aria-label={`${project.title} ${project.demoPlaceholderLabel || 'Live Demo link pending'}`}
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>{project.demoPlaceholderLabel || 'Live Demo (Pending Link)'}</span>
            </button>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <Reveal variant="clip" className="section-header">
          <p className="eyebrow">{projects.eyebrow}</p>
          <h2 id="projects-heading" className="section-title">
            {projects.title}
          </h2>
          <p className="section-subtitle">{projects.subtitle}</p>
        </Reveal>

        <div className="projects-grid">
          {projects.items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              variant={index % 2 === 0 ? 'slide-left' : 'slide-right'}
              delay={index * 120}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
