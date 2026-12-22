import { useState } from 'react';
import { Check, Copy, Mail, Send, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, type SocialLinkItem } from '../data/siteConfig';
import { Reveal } from './ui/MotionPrimitives';

interface ContactSectionProps {
  onPlaceholderLink: (label: string, configPath: string, currentValue: string) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: 'General Question',
  message: '',
};

export function ContactSection({ onPlaceholderLink }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 12) {
      next.message = 'Please share a brief message (at least 12 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSocialClick = (e: React.MouseEvent<HTMLAnchorElement>, social: SocialLinkItem) => {
    if (social.isPlaceholder) {
      e.preventDefault();
      onPlaceholderLink(
        `${social.label} Link`,
        'src/data/siteConfig.ts → socialLinks',
        social.url
      );
    }
  };

  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[COINLYTE] ${form.subject}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#05070E] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-blue-300">Contact</p>
          <h2
            className="mt-3 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Questions about courses, collaborations, or learning?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Reach out using the form below or send an email directly. Every inquiry is
            handled with care.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7">
            <div className="glass-surface rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-blue-400/35 bg-blue-500/15 text-blue-300">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                    Message validated and ready to send
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                    Thank you, {form.name}. Connect this form to your preferred email service
                    (such as Formspree, EmailJS, or Hostinger SMTP) before launch, or open your
                    mail client below to send directly.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-sky-400"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open Email Draft
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/[0.14] px-5 py-2.5 text-sm font-medium text-slate-200 cursor-pointer hover:bg-white/[0.06]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-200"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your name"
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.14] bg-[#05070E]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-300" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-200"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.14] bg-[#05070E]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-300" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-slate-200"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                      className="mt-2 min-h-[44px] w-full rounded-xl border border-white/[0.14] bg-[#05070E]/90 px-4 py-2.5 text-sm text-white focus:border-blue-400 focus:outline-none"
                    >
                      <option value="General Question">General Question</option>
                      <option value="Online Courses">Online Courses</option>
                      <option value="YouTube Collaboration">YouTube Collaboration</option>
                      <option value="Educational Feedback">Educational Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Write your question or inquiry..."
                      className="mt-2 w-full rounded-xl border border-white/[0.14] bg-[#05070E]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-300" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-8 py-3 text-sm font-semibold text-white cursor-pointer transition-all duration-150 hover:from-blue-500 hover:to-sky-400 active:scale-[0.98]"
                  >
                    Send Message
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Direct Email & Social Links */}
          <Reveal delay={0.1} className="space-y-6 lg:col-span-5">
            <div className="glass-surface rounded-2xl p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>Direct Email</span>
              </div>
              <p className="mt-3 font-mono text-base text-blue-200 break-all">
                {SITE_CONFIG.contactEmail}
              </p>
              <p className="mt-1.5 text-xs text-slate-400">{SITE_CONFIG.responseWindow}</p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:border-blue-400/50 hover:bg-blue-500/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.14] px-4 py-2 text-xs font-semibold text-slate-200 hover:border-white/[0.3] hover:text-white"
                >
                  Open Mail App
                </a>
              </div>
              {SITE_CONFIG.isEmailPlaceholder && (
                <p className="mt-4 text-xs text-slate-400">
                  Placeholder email — replace inside{' '}
                  <span className="font-mono text-slate-300">src/data/siteConfig.ts</span>.
                </p>
              )}
            </div>

            <div className="glass-surface rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-white">
                Social Channels
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Follow COINLYTE for ongoing educational updates.
              </p>

              <ul className="mt-5 divide-y divide-white/[0.07]">
                {SITE_CONFIG.socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleSocialClick(e, social)}
                      className="flex min-h-[48px] items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:text-blue-300"
                    >
                      <span className="font-medium text-white">{social.label}</span>
                      <span className="flex items-center gap-1.5 text-xs text-slate-400">
                        <span className="truncate max-w-[180px]">{social.handle}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
