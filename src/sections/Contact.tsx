import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiMail,
  FiMapPin,
  FiLinkedin,
  FiGithub,
  FiSend,
  FiCode,
  FiCheckCircle,
  FiAlertCircle,
} from 'react-icons/fi';
import { FaKaggle } from 'react-icons/fa';

const socialLinks = [
  {
    icon: FiLinkedin,
    href: 'https://linkedin.com/in/muhammad-ali-2989b92a8',
    label: 'LinkedIn',
  },
  {
    icon: FiGithub,
    href: 'https://github.com/Ali7-cell',
    label: 'GitHub',
  },
  {
    icon: FiCode,
    href: 'https://leetcode.com/u/ale_7/',
    label: 'LeetCode',
  },
  {
    icon: FiSend,
    href: 'https://huggingface.co/alee-7',
    label: 'Hugging Face',
  },
  {
    icon: FaKaggle,
    href: 'https://www.kaggle.com/aleekhan7',
    label: 'Kaggle',
  },
];

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setErrorMsg('Please fill out your name, email address, and message.');
      return;
    }

    setErrorMsg('');
    setStatus('submitting');

    const subject = `Portfolio Inquiry from ${trimmedName}`;
    const body = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`;

    window.location.href = `mailto:aliliaqat22731279@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      setStatus('submitted');
    }, 300);
  };

  return (
    <section id="contact" className="relative py-[65px] md:py-[100px] px-5 sm:px-6">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-12"
        >
          <span className="text-label uppercase text-[var(--accent-primary)] block mb-2">
            Contact
          </span>
          <h2 className="heading-section mb-3">Get In Touch</h2>
          <p className="text-body max-w-[580px]">
            Want to discuss AI systems, startup collaboration, or full-stack engineering? Reach out
            directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="clay-card p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                <FiMail size={19} />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                  Email
                </p>
                <a
                  href="mailto:aliliaqat22731279@gmail.com"
                  className="text-[var(--text-primary)] hover:text-[var(--accent-primary)] font-medium text-[15px] break-all transition-colors"
                >
                  aliliaqat22731279@gmail.com
                </a>
              </div>
            </div>

            <div className="clay-card p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                <FiMapPin size={19} />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                  Location
                </p>
                <p className="text-[var(--text-primary)] font-medium text-[15px]">
                  Faisalabad, Punjab, Pakistan
                </p>
              </div>
            </div>

            <div className="clay-card p-6">
              <p className="text-[13px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-4">
                Professional Profiles
              </p>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    title={link.label}
                    className="w-11 h-11 rounded-[12px] clay-pill flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    <link.icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="clay-card p-6 sm:p-8">
              {status !== 'submitted' ? (
                <>
                  <h3 className="heading-card text-[var(--text-primary)] mb-6">
                    Send a Direct Message
                  </h3>

                  {status === 'error' && errorMsg && (
                    <div
                      role="alert"
                      className="mb-5 p-3.5 rounded-[12px] bg-red-500/10 border border-red-500/30 text-red-500 text-[14px] flex items-center gap-2.5"
                    >
                      <FiAlertCircle size={17} className="flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="form-input"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="form-input"
                        placeholder="you@example.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[13px] font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="form-input resize-none"
                        placeholder="Tell me about your project or inquiry..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-primary w-full disabled:opacity-60"
                    >
                      <FiSend size={16} />
                      <span>
                        {status === 'submitting' ? 'Opening Email Client...' : 'Send Message'}
                      </span>
                    </button>
                  </form>
                </>
              ) : (
                <div className="py-8 text-center flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[var(--success-color)] flex items-center justify-center mb-4">
                    <FiCheckCircle size={28} />
                  </div>
                  <h3 className="heading-card text-[var(--text-primary)] mb-2">
                    Message Ready to Send
                  </h3>
                  <p className="text-[var(--text-secondary)] text-[15px] max-w-[360px] mb-6">
                    Your email client has been opened with your message pre-filled. Complete
                    sending from your mail app.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="btn-secondary"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
