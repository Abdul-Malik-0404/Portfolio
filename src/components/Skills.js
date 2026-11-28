'use client';

import { useState } from 'react';
import { Package, Maximize2 } from 'lucide-react';
import { HyprWorkspace } from './HyprWindow';

const SKILL_PROJECTS = {
  Rust: ['Hotkeys'],
  Python: ['sfugue', 'Jeb', 'All-rounder'],
  TypeScript: ['sfugue', 'Zawj', 'All-rounder'],
  JavaScript: ['Portfolio', 'All-rounder'],
  Kotlin: ['Zawj'],
  'C++': ['sfugue'],
  Java: ['Academic'],
  'C#': ['Academic'],
  Shell: ['Dotfiles', 'Hotkeys', 'sfugue'],
  HTML: ['Portfolio', 'Jeb'],
  CSS: ['Portfolio', 'Dotfiles'],
  'Linux (Arch)': ['Dotfiles', 'Hotkeys', 'sfugue'],
  Git: ['sfugue', 'Jeb', 'Zawj', 'All-rounder', 'Hotkeys'],
  Docker: ['sfugue', 'Jeb'],
  'Kubernetes (KinD)': ['sfugue'],
  Prometheus: ['sfugue'],
  'Chaos Mesh': ['sfugue'],
  'Android Studio': ['Zawj'],
  Neovim: ['Dotfiles'],
  'VS Code': ['Portfolio', 'All-rounder'],
  'IntelliJ IDEA': ['Zawj'],
  FastAPI: ['Jeb', 'All-rounder'],
  'Next.js': ['Portfolio', 'All-rounder'],
  'Node.js': ['sfugue', 'All-rounder'],
  'Express.js': ['All-rounder'],
  'Apache Kafka': ['Distributed Systems'],
  'WebRTC / Mediasoup': ['sfugue', 'Zawj'],
  PostgreSQL: ['Zawj', 'All-rounder'],
  Firebase: ['All-rounder'],
  'Google Cloud Platform (GCP)': ['Cloud Labs'],
  Pandas: ['sfugue', 'ML Cert'],
  NumPy: ['sfugue', 'ML Cert'],
  'Scikit-Learn': ['ML Cert'],
  Matplotlib: ['sfugue', 'ML Cert'],
};

const PROJECT_FILTERS = ['All', 'sfugue', 'Jeb', 'Zawj', 'All-rounder', 'Dotfiles', 'Hotkeys'];

const skillsData = [
  {
    id: 'skill-languages',
    appClass: 'pacman',
    winTitle: 'pacman -Qs languages',
    title: 'Languages',
    items: [
      'Rust',
      'Python',
      'TypeScript',
      'Kotlin',
      'JavaScript',
      'C++',
      'Java',
      'C#',
      'Shell',
      'HTML',
      'CSS',
    ],
  },
  {
    id: 'skill-cloud-backend',
    appClass: 'btop',
    winTitle: 'btop // cloud-backend-rt',
    title: 'Cloud, Backend & Real-Time',
    items: [
      'WebRTC / Mediasoup',
      'FastAPI',
      'Next.js',
      'Node.js',
      'Express.js',
      'Apache Kafka',
      'PostgreSQL',
      'Firebase',
      'Google Cloud Platform (GCP)',
    ],
  },
  {
    id: 'skill-tools',
    appClass: 'kubectl',
    winTitle: 'kubectl get nodes --devops',
    title: 'Tools & DevOps',
    items: [
      'Linux (Arch)',
      'Kubernetes (KinD)',
      'Docker',
      'Chaos Mesh',
      'Prometheus',
      'Git',
      'Neovim',
      'Android Studio',
      'VS Code',
      'IntelliJ IDEA',
    ],
  },
  {
    id: 'skill-data-science',
    appClass: 'jupyter',
    winTitle: 'python3 -m data_science',
    title: 'Data Science & ML',
    items: ['Pandas', 'NumPy', 'Scikit-Learn', 'Matplotlib'],
  },
  {
    id: 'skill-soft-skills',
    appClass: 'hyprctl',
    winTitle: 'hyprctl clients // core-traits',
    title: 'Engineering & Soft Skills',
    items: [
      'Problem Solving',
      'Critical Thinking',
      'System Architecture',
      'Teamwork',
      'Leadership',
      'Communication',
      'Adaptability',
    ],
  },
];

export default function Skills() {
  const [activeProjectFilter, setActiveProjectFilter] = useState('All');

  const isSkillHighlighted = (item) => {
    if (activeProjectFilter === 'All') return true;
    const usedIn = SKILL_PROJECTS[item] || [];
    return usedIn.includes(activeProjectFilter);
  };

  const filterBar = (
    <div className="hypr-skill-filter-bar" onClick={(e) => e.stopPropagation()}>
      <span className="filter-label">dep-tree:</span>
      {PROJECT_FILTERS.map((proj) => (
        <button
          key={proj}
          type="button"
          className={`hypr-filter-chip ${
            activeProjectFilter === proj ? 'active' : ''
          }`}
          onClick={() => setActiveProjectFilter(proj)}
        >
          {proj}
        </button>
      ))}
    </div>
  );

  const windows = skillsData.map((skill) => ({
    id: skill.id,
    title: skill.winTitle,
    appClass: skill.appClass,
    renderTiled: () => (
      <div className="skill-tile-inner">
        <div className="skill-tile-header">
          <h3>{skill.title}</h3>
          <span className="hypr-click-hint">
            <Maximize2 size={11} style={{ marginRight: 4 }} />
            pacman -Qi ({skill.items.length})
          </span>
        </div>

        <div className="skill-pill-cloud">
          {skill.items.map((item) => {
            const highlighted = isSkillHighlighted(item);
            const deps = SKILL_PROJECTS[item];
            return (
              <span
                key={item}
                className={`hypr-skill-pill ${
                  highlighted ? 'highlighted' : 'dimmed'
                } ${
                  activeProjectFilter !== 'All' && highlighted
                    ? 'filter-match'
                    : ''
                }`}
              >
                <span className="pill-dot" />
                <span>{item}</span>
                {deps && deps.length > 0 && (
                  <span className="pill-dep-tag">{deps[0]}</span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    ),
    renderExpanded: () => (
      <div className="hypr-expanded-view">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '0.4rem',
          }}
        >
          <Package size={24} className="icon-cyan" />
          <h2
            style={{
              color: 'var(--accent-cyan)',
              fontSize: '1.9rem',
              margin: 0,
            }}
          >
            {skill.title}
          </h2>
        </div>
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.85rem',
            borderBottom: '1px solid var(--glass-border)',
            paddingBottom: '0.9rem',
            marginBottom: '1.25rem',
          }}
        >
          $ {skill.winTitle} — showing installed capabilities &amp; project
          dependencies
        </p>

        <div className="pacman-inspector-grid">
          {skill.items.map((item) => {
            const usedIn = SKILL_PROJECTS[item] || ['Core Engineering Workflow'];
            return (
              <div key={item} className="pacman-pkg-card">
                <div className="pacman-pkg-top">
                  <span className="pacman-pkg-name">{item}</span>
                  <span className="pacman-pkg-repo">extra/installed</span>
                </div>
                <div className="pacman-pkg-deps">
                  <span className="deps-label">Required By (Used In):</span>
                  <div className="deps-chips">
                    {usedIn.map((dep) => (
                      <span key={dep} className="deps-chip">
                        {dep}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    ),
  }));

  return (
    <HyprWorkspace
      id="skills"
      wsNumber={3}
      wsName="skills"
      title="Technical Expertise"
      headerExtra={filterBar}
      windows={windows}
    />
  );
}
