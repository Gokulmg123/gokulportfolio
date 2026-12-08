import { useState } from 'react';
import SectionHead from '../components/SectionHead';
import './Skills.css';

const CATEGORIES = {
  Frontend: ['React', 'HTML5', 'CSS3', 'JavaScript', 'Vite', 'Flutter'],
  Backend: ['Python', 'Dart', 'Node.js', 'Express', 'MySQL', 'MongoDB', 'C', 'C++','Java'],
 'AI/ML': [
  'Machine Learning',
  'Model Training',
  'Reinforcement Learning',
  'Deep Learning',
  'Neural Networks',
  'Generative AI'
],
  Tools: ['Git', 'GitHub', 'VS Code', 'Figma', 'Postman', 'Canva','opencode'],
};

const TABS = ['All', ...Object.keys(CATEGORIES)];
const TOTAL = Object.values(CATEGORIES).reduce((sum, items) => sum + items.length, 0);

export default function Skills() {
  const [active, setActive] = useState('All');

  const groups = active === 'All' ? Object.entries(CATEGORIES) : [[active, CATEGORIES[active]]];

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead
          id="skills-title"
          label="stack"
          title="The tools I build with"
          note={`${TOTAL} technologies across four disciplines.`}
        />

        <div className="skills__layout" data-reveal>
          <div className="skills__aside">
            <div className="skills__tabs" role="group" aria-label="Filter skills by category">
              {TABS.map((tab) => {
                const count = tab === 'All' ? TOTAL : CATEGORIES[tab].length;

                return (
                  <button
                    key={tab}
                    type="button"
                    className={`skills__tab${active === tab ? ' is-active' : ''}`}
                    aria-pressed={active === tab}
                    onClick={() => setActive(tab)}
                  >
                    <span>{tab}</span>
                    <span className="skills__count">{String(count).padStart(2, '0')}</span>
                  </button>
                );
              })}
            </div>

            <p className="skills__note">
              No ratings, no percentages — just the tools I reach for and the categories they
              belong to.
            </p>
          </div>

          <div
            className="skills__manifest"
            key={active}
            role="region"
            aria-label={`${active === 'All' ? 'All' : active} skills`}
          >
            {groups.map(([category, items]) => (
              <div className="skill-group" key={category}>
                <div className="skill-group__head">
                  <span className="label">{category.toLowerCase()}</span>
                  <span className="mono">{String(items.length).padStart(2, '0')}</span>
                </div>

                <ul className="skill-list">
                  {items.map((skill, index) => (
                    <li
                      className="skill-row"
                      key={skill}
                      style={{ '--i': index }}
                    >
                      <span className="skill-row__index">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="skill-row__name">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
