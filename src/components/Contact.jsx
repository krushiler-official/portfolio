import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Download, Send, CheckCircle2, AlertCircle, Loader2, Copy, Check } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
});

const contactLinks = [
  {
    icon: <Mail size={17} />,
    label: 'Email',
    value: 'krushilprajapati.er@gmail.com',
    href: 'mailto:krushilprajapati.er@gmail.com',
  },
  {
    icon: <Linkedin size={17} />,
    label: 'LinkedIn',
    value: 'in/krushil-prajapati',
    href: 'https://linkedin.com/in/krushil-prajapati',
  },
  {
    icon: <Github size={17} />,
    label: 'GitHub',
    value: '@krushiler-official',
    href: 'https://github.com/krushiler-official',
  },
];

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('submitting');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `Portfolio contact from ${form.name}`,
          from_name: 'Krushil Portfolio',
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('krushilprajapati.er@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const Field = ({ id, label, error, children }) => (
    <div>
      <label htmlFor={id} className="block text-xs font-medium mb-1.5" style={{ color: 'var(--color-text-2)' }}>
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-xs flex items-center gap-1" style={{ color: 'var(--color-rose)' }}>
          <AlertCircle size={11} /> {error}
        </p>
      )}
    </div>
  );

  return (
    <section id="contact" className="py-24" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp()} className="mb-14">
          <span className="section-label mb-4 inline-flex">Contact</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            Let's <span className="text-gradient">work together</span>
          </h2>
          <p className="mt-3 text-base max-w-xl" style={{ color: 'var(--color-text-2)' }}>
            Open to full-time roles, freelance projects, and interesting collaborations. Drop a message or reach out directly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left — info */}
          <motion.div {...fadeUp(0.08)} className="space-y-4">
            {/* Contact links */}
            <div className="card p-6 space-y-4">
              {contactLinks.map(c => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : '_self'}
                  rel="noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="btn-icon shrink-0" style={{ color: 'var(--color-primary)' }}>{c.icon}</div>
                  <div>
                    <p className="text-xs" style={{ color: 'var(--color-text-3)' }}>{c.label}</p>
                    <p className="text-sm font-medium transition-colors group-hover:text-white"
                      style={{ color: 'var(--color-text-2)' }}>{c.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <a href="/resume.pdf" download="Krushil_Prajapati_Resume.pdf" className="btn btn-primary flex-1 justify-center">
                <Download size={15} /> Download Resume
              </a>
              <button onClick={copyEmail} className="btn btn-ghost px-4" aria-label="Copy email">
                {copied ? <Check size={15} style={{ color: 'var(--color-emerald)' }} /> : <Copy size={15} />}
              </button>
            </div>

            {/* Location note */}
            <p className="text-sm px-1" style={{ color: 'var(--color-text-3)' }}>
              📍 Based in Bopal, Ahmedabad, Gujarat, India · Available remotely worldwide
            </p>
          </motion.div>

          {/* Right — form */}
          <motion.div {...fadeUp(0.16)} className="card p-6">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center gap-4">
                <CheckCircle2 size={40} style={{ color: 'var(--color-emerald)' }} />
                <h3 className="font-display font-bold text-lg" style={{ color: 'var(--color-text)' }}>Message sent!</h3>
                <p className="text-sm" style={{ color: 'var(--color-text-2)' }}>
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
                <button onClick={() => setStatus('idle')} className="btn btn-ghost mt-2">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <Field id="name" label="Name" error={errors.name}>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="input"
                    placeholder="Your name"
                    style={errors.name ? { borderColor: 'var(--color-rose)' } : {}}
                  />
                </Field>
                <Field id="email" label="Email" error={errors.email}>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="input"
                    placeholder="you@example.com"
                    style={errors.email ? { borderColor: 'var(--color-rose)' } : {}}
                  />
                </Field>
                <Field id="message" label="Message" error={errors.message}>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="input resize-none"
                    placeholder="Hi Krushil, I'd like to discuss..."
                    style={errors.message ? { borderColor: 'var(--color-rose)' } : {}}
                  />
                </Field>

                {status === 'error' && (
                  <p className="text-sm flex items-center gap-1.5" style={{ color: 'var(--color-rose)' }}>
                    <AlertCircle size={14} /> Something went wrong. Please email me directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn btn-primary w-full justify-center py-3"
                >
                  {status === 'submitting' ? (
                    <><Loader2 size={16} className="animate-spin" /> Sending…</>
                  ) : (
                    <><Send size={15} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
