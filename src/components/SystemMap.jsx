import { useState } from 'react';
import LocalTime from './LocalTime';
import './SystemMap.css';

const CORE = {
  id: 'core',
  label: 'CORE',
  box: 'GM',
  desc: 'Gokul MG · full-stack developer',
  x: 50,
  y: 50,
};

const NODES = [
  { id: 'ui', label: 'INTERFACE', box: 'UI', desc: 'React · Flutter · CSS', x: 15, y: 24 },
  { id: 'api', label: 'SERVICES', box: 'API', desc: 'Node.js · Express', x: 50, y: 12 },
  { id: 'data', label: 'DATA', box: 'DB', desc: 'MySQL · MongoDB', x: 85, y: 26 },
  { id: 'ai', label: 'MODELS', box: 'AI', desc: 'Python · OpenCV · Gemini', x: 22, y: 78 },
  { id: 'tools', label: 'TOOLS', box: 'TL', desc: 'Git · Figma · Postman', x: 80, y: 76 },
];

const ALL_NODES = [CORE, ...NODES];

export default function SystemMap({ active: activeProp, onActiveChange }) {
  const [localActive, setLocalActive] = useState('core');
  const active = activeProp ?? localActive;
  const activeNode = ALL_NODES.find((node) => node.id === active) ?? CORE;
  const activeLink = NODES.find((node) => node.id === active);

  const setActive = (next) => {
    if (onActiveChange) {
      onActiveChange(next);
    } else {
      setLocalActive(next);
    }
  };

  return (
    <div
      className="system-map"
      role="group"
      aria-label="Interactive map of Gokul's technical stack"
    >
      <div className="system-map__head">
        <span>system / map</span>
        <span className="system-map__live">
          <span className="status-dot" aria-hidden="true" />
          online
          <span className="system-map__sep" aria-hidden="true">
            /
          </span>
          <LocalTime className="system-map__clock" />
        </span>
      </div>

      <div className="system-map__canvas">
        <div className="system-map__grid" aria-hidden="true" />

        <svg
          className="system-map__lines"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {NODES.map((node) => (
            <line
              key={node.id}
              x1={CORE.x}
              y1={CORE.y}
              x2={node.x}
              y2={node.y}
              className={active === 'core' || active === node.id ? 'is-active' : ''}
            />
          ))}

          {activeLink && (
            <line
              key={`signal-${activeLink.id}`}
              x1={CORE.x}
              y1={CORE.y}
              x2={activeLink.x}
              y2={activeLink.y}
              pathLength="100"
              className="system-map__signal"
            />
          )}
        </svg>

        {ALL_NODES.map((node) => (
          <button
            key={node.id}
            type="button"
            className={`system-map__node${node.id === 'core' ? ' system-map__node--core' : ''}`}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            aria-pressed={active === node.id}
            aria-label={`${node.label}: ${node.desc}`}
            onMouseEnter={() => setActive(node.id)}
            onFocus={() => setActive(node.id)}
            onClick={() => setActive(node.id)}
          >
            <span className="system-map__box" aria-hidden="true">
              {node.box}
            </span>
            <span className="system-map__label">{node.label}</span>
          </button>
        ))}
      </div>

      <div className="system-map__readout">
        <div className="system-map__readout-main" key={active}>
          <span className="system-map__readout-key">{activeNode.label}</span>
          <p>{activeNode.desc}</p>
        </div>
        <span className="system-map__readout-meta">06 nodes</span>
      </div>
    </div>
  );
}
