import SectionHead from '../components/SectionHead';
import './About.css';

const ROLES = ['Full-stack developer', 'Flutter engineer', 'Python developer', 'AI enthusiast'];

const INFO = [
  { label: 'Location', value: 'Kerala, India' },
  { label: 'Email', value: 'gokulmg752@gmail.com' },
  { label: 'Availability', value: 'Open to work', accent: true },
  { label: 'Specialization', value: 'AI & full-stack' },
];
const STATS = [
  { num: '5+', label: 'Projects explored' },
  { num: '∞', label: 'Ideas to build' },
  { num: '24/7', label: 'Curiosity mode' },
  { num: '01', label: 'Mindset: Keep building' },
];

const EDUCATION = [
  {
    num: '01',
    degree: 'MSc Computer Science',
    year: '2025 – 2027',
    school: 'Dept of Computer Science, University of Kerala',
    score: null,
  },
  {
    num: '02',
    degree: 'BSc Computer Science',
    year: '2022 – 2025',
    school: 'Govt College Kariavattom, University of Kerala',
    score: 'CGPA: 8.5',
  },
  {
    num: '03',
    degree: 'Higher Secondary',
    year: '2020 – 2022',
    school: 'GHSS Thonnakkal (Computer Science)',
    score: '97.3%',
  },
];

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHead
          id="about-title"
          label="about"
          title="A developer with a systems mindset"
          note="Background, education, and the way I work."
        />

        <div className="about__grid">
          <div className="about__narrative" data-reveal>
            <p className="about__lead">
              I&apos;m <strong>Gokul MG</strong>, a full-stack developer & AI/ML enthusiast based in Trivandrum, Kerala,
              focused on building scalable, user-centric digital solutions. I specialise in{' '}
              <strong>Machine Learning, Flutter, and modern web technologies</strong>, combining clean design
              with efficient engineering.
            </p>

            <p className="about__body">
              Driven by a deep interest in Artificial Intelligence and Machine Learning, I aim to
              build intelligent systems that go beyond functionality — delivering meaningful,
              real-world impact.
            </p>

            <ul className="about__roles" aria-label="Roles">
              {ROLES.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>

            <dl className="about__facts">
              {INFO.map(({ label, value, accent }) => (
                <div className="about__fact" key={label}>
                  <dt>{label}</dt>
                  <dd className={accent ? 'is-accent' : undefined}>
                    {accent && <span className="status-dot" aria-hidden="true" />}
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="about__side" data-reveal>
            <div className="about__stats">
              {STATS.map((stat) => (
                <div className="about__stat" key={stat.num}>
                  <span className="about__stat-num">{stat.num}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="about__now">
              <span className="label">currently</span>
              <p>
                Pursuing an MSc in Computer Science at the University of Kerala while building AI
                and full-stack projects.
              </p>
            </div>
          </aside>
        </div>

        <div className="about__education">
          <div className="about__education-head" data-reveal>
            <span className="label">education</span>
            <span className="mono">03 records</span>
          </div>

          <ol className="edu" data-reveal-group>
            {EDUCATION.map((item) => (
              <li className="edu__row" key={item.num} data-reveal-item>
                <span className="edu__num">{item.num}</span>
                <span className="edu__year">{item.year}</span>
                <div className="edu__main">
                  <h3>{item.degree}</h3>
                  <p>{item.school}</p>
                </div>
                {item.score && <span className="edu__score">{item.score}</span>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
