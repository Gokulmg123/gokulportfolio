import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import LocalTime from '../components/LocalTime';
import './Contact.css';

const SOCIALS = [
  {
    label: 'GitHub',
    value: '@Gokulmg123',
    href: 'https://github.com/Gokulmg123',
  },
  {
    label: 'LinkedIn',
    value: 'gokul-m-g',
    href: 'https://www.linkedin.com/in/gokul-m-g-838797362/',
  },
  {
    label: 'Email',
    value: 'gokulmg752@gmail.com',
    href: 'mailto:gokulmg752@gmail.com',
  },
];

const STATUS_COPY = {
  idle: '',
  sending: 'Sending your message…',
  success: 'Message sent. I’ll get back to you shortly.',
  error: 'Something went wrong. Email me directly at gokulmg752@gmail.com.',
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status !== 'idle') setStatus('idle');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('https://formspree.io/f/mwvalqqo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error('Request failed');

      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__lead" data-reveal>
          <span className="label">contact</span>
          <h2 id="contact-title" className="contact__title" data-split>
            Let&apos;s build something.
          </h2>
          <p className="contact__intro">
            I&apos;m always open to new opportunities, collaborations, or just a
            good conversation about technology.
          </p>
          <a className="contact__email" href="mailto:gokulmg752@gmail.com">
            gokulmg752@gmail.com
            <ArrowUpRight size={20} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        <div className="contact__body" data-reveal>
          <aside className="contact__aside">
            <span className="contact__availability">
              <span className="status-dot" aria-hidden="true" />
              Available for internships &amp; freelance
            </span>

            <ul className="contact__socials" aria-label="Elsewhere">
              {SOCIALS.map((item) => (
                <li key={item.label}>
                  <a
                    className="contact__social"
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      item.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                  >
                    <span className="contact__social-label">{item.label}</span>
                    <span className="contact__social-value">{item.value}</span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <dl className="contact__meta">
              <div>
                <dt>Based in</dt>
                <dd>Kerala, India</dd>
              </div>
              <div>
                <dt>Local time</dt>
                <dd>
                  <LocalTime className="contact__clock" />
                </dd>
              </div>
              <div>
                <dt>Response</dt>
                <dd>Within 24 hours</dd>
              </div>
            </dl>
          </aside>

          <form className="contact__form" onSubmit={handleSubmit}>
            <h3 className="contact__form-title">Send a message</h3>

            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="What are you working on?"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn--primary contact__submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
              <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
            </button>

            <p
              className={`contact__status is-${status}`}
              role="status"
              aria-live="polite"
            >
              {STATUS_COPY[status]}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
