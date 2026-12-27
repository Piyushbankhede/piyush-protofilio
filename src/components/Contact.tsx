import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import Reveal from './Reveal';

const EMAIL = 'bankhedepiyush25@gmail.com';

const encodeForm = (data: Record<string, string>) =>
  Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (status !== 'idle') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeForm({
          'form-name': 'contact',
          ...formData,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        // Fallback confirmation for local/non-Netlify static previews
        const isLocal =
          window.location.hostname === 'localhost' ||
          window.location.hostname === '127.0.0.1';
        if (isLocal) {
          console.log('Form submitted:', formData);
          setStatus('success');
          setFormData({ name: '', email: '', message: '' });
        } else {
          setStatus('error');
        }
      }
    } catch {
      setStatus('error');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-24 bg-surface-soft border-t border-slate-200/70 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-accent-dark mb-3">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy tracking-tight mb-4">
              Let&apos;s Build Something Reliable Together.
            </h2>
            <p className="text-base text-navy-muted leading-relaxed">
              Open to DevOps, Cloud Engineering, and Infrastructure roles. Reach out to discuss opportunities, collaborations, or projects.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Contact Details */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-card space-y-5">
              {/* Email */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-teal-accent-light border border-teal-accent-border flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-teal-accent-dark" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400 mb-0.5">
                      Email
                    </p>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-sm sm:text-[15px] font-semibold text-navy hover:text-teal-accent-dark transition-colors break-all"
                    >
                      {EMAIL}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="p-2 rounded-lg border border-slate-200 text-navy-muted hover:text-teal-accent-dark hover:border-teal-accent transition-colors flex-shrink-0"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-teal-accent-dark" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="h-px bg-slate-100" />

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-teal-accent-light border border-teal-accent-border flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-teal-accent-dark" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400 mb-0.5">
                    Phone
                  </p>
                  <a
                    href="tel:+919630817308"
                    className="text-sm sm:text-[15px] font-semibold text-navy hover:text-teal-accent-dark transition-colors"
                  >
                    +91 9630817308
                  </a>
                </div>
              </div>

              <div className="h-px bg-slate-100" />

              {/* Location */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-teal-accent-light border border-teal-accent-border flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-teal-accent-dark" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400 mb-0.5">
                    Location
                  </p>
                  <p className="text-sm sm:text-[15px] font-semibold text-navy">
                    Chhindwara, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Cards */}
            <div className="grid grid-cols-2 gap-3.5">
              <a
                href="https://linkedin.com/in/piyush-bankhede"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 bg-white rounded-xl py-3.5 px-4 border border-slate-200/80 shadow-sm hover:border-teal-accent hover:text-teal-accent-dark text-sm font-semibold text-navy transition-all duration-200"
              >
                <Linkedin className="w-4 h-4 text-teal-accent" />
                LinkedIn
              </a>
              <a
                href="https://github.com/Piyushbankhede"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 bg-white rounded-xl py-3.5 px-4 border border-slate-200/80 shadow-sm hover:border-teal-accent hover:text-teal-accent-dark text-sm font-semibold text-navy transition-all duration-200"
              >
                <Github className="w-4 h-4 text-navy" />
                GitHub
              </a>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-card">
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Don&apos;t fill this out if you&apos;re human:{' '}
                    <input name="bot-field" />
                  </label>
                </p>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-navy mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-soft border border-slate-200 text-navy placeholder:text-slate-400 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-accent/30 focus:border-teal-accent transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-navy mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-soft border border-slate-200 text-navy placeholder:text-slate-400 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-accent/30 focus:border-teal-accent transition-all duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-navy mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about the role, project, or how I can help..."
                    className="w-full px-4 py-3 rounded-xl bg-surface-soft border border-slate-200 text-navy placeholder:text-slate-400 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-accent/30 focus:border-teal-accent transition-all duration-200 resize-y"
                  />
                </div>

                {status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-teal-accent-light border border-teal-accent-border text-sm text-teal-accent-dark"
                  >
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>
                      Thanks for reaching out! Your message has been received. You can also email me directly at{' '}
                      <a href={`mailto:${EMAIL}`} className="font-semibold underline">
                        {EMAIL}
                      </a>
                      .
                    </span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700"
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>
                      Unable to submit right now. Please email me directly at{' '}
                      <a href={`mailto:${EMAIL}`} className="font-semibold underline">
                        {EMAIL}
                      </a>
                      .
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-accent hover:bg-teal-accent-hover disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-sm hover:shadow-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-accent focus-visible:ring-offset-2"
                >
                  <Send className="w-4 h-4" />
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
