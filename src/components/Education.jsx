import React from 'react';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useProfile } from '../context/ProfileContext';
import { Reveal } from './Reveal';

export function Education() {
  const { education } = portfolioData;
  const { profile } = useProfile();

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <Reveal variant="clip" className="section-header">
          <p className="eyebrow">{education.eyebrow}</p>
          <h2 id="education-heading" className="section-title">
            {education.title}
          </h2>
        </Reveal>

        {education.entries.map((entry, idx) => (
          <Reveal
            key={entry.institution}
            variant="scale-in"
            delay={idx * 100}
            className="education-card"
          >
            <div className="education-top">
              <div className="education-identity">
                <div className="education-icon" aria-hidden="true">
                  <GraduationCap size={26} />
                </div>
                <div>
                  <h3 className="education-degree">{idx === 0 ? profile.degree : entry.degree}</h3>
                  <p className="education-spec">{entry.specialization}</p>
                  <div className="education-inst">
                    <span className="education-meta-item">
                      <strong>{idx === 0 ? profile.college : entry.institution}</strong>
                    </span>
                    <span className="education-meta-item">
                      <MapPin size={14} aria-hidden="true" />
                      <span>{entry.location}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="education-badges">
                <span className="badge badge--blue">
                  <Calendar size={13} aria-hidden="true" />
                  <span>{entry.period}</span>
                </span>
                <span className="badge badge--green">{entry.currentYear}</span>
                {entry.cgpa && <span className="badge">CGPA: {entry.cgpa}</span>}
              </div>
            </div>

            {entry.highlights?.length > 0 && (
              <div className="education-highlights stagger-grid">
                {entry.highlights.map((item) => (
                  <p key={item} className="education-highlight-item">
                    {item}
                  </p>
                ))}
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
