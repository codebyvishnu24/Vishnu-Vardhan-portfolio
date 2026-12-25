import React from 'react';
import {
  BarChart3,
  Braces,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FileText,
  FlaskConical,
  GitBranch,
  Globe,
  Layers,
  Palette,
  Route,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  Terminal,
  WifiOff,
  Zap,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

const ICON_MAP = {
  BarChart3,
  Braces,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FileText,
  FlaskConical,
  GitBranch,
  Globe,
  Layers,
  Palette,
  Route,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  Terminal,
  WifiOff,
  Zap,
};

export function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal variant="clip" className="section-header">
          <p className="eyebrow">{skills.eyebrow}</p>
          <h2 id="skills-heading" className="section-title">
            {skills.title}
          </h2>
          <p className="section-subtitle">{skills.subtitle}</p>
        </Reveal>

        <div className="skills-grid">
          {skills.groups.map((group, idx) => (
            <Reveal
              key={group.category}
              variant={idx % 2 === 0 ? 'slide-left' : 'slide-right'}
              delay={(idx % 2) * 100}
              className="skill-group-card"
            >
              <div className="skill-group-header">
                <h3 className="skill-group-title">{group.category}</h3>
                <p className="skill-group-desc">{group.description}</p>
              </div>

              <div className="skill-items-grid stagger-grid">
                {group.items.map((item) => {
                  const Icon = ICON_MAP[item.icon] || Terminal;
                  return (
                    <div key={item.name} className="skill-item">
                      <div className="skill-item-icon" aria-hidden="true">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="skill-item-name">{item.name}</p>
                        <p className="skill-item-note">{item.note}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
