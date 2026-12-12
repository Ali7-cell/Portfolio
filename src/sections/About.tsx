import { motion } from 'framer-motion';
import {
  FiBookOpen,
  FiActivity,
  FiUsers,
  FiAward,
  FiBriefcase,
} from 'react-icons/fi';

const startups = [
  {
    icon: FiBookOpen,
    badge: 'Founder · EdTech Startup',
    title: 'KiDoTales',
    description:
      'A children’s Islamic educational storytelling platform across four categories: Daily Islamic, Historic, Moral, and Education. Built with separate frontend and backend connected to Supabase, featuring admin workflows for uploads, drafts, pending review, and publishing.',
    tags: ['React', 'Supabase', 'Admin Workflows'],
  },
  {
    icon: FiActivity,
    badge: 'Founder · Autism-Focused Startup',
    title: 'CalmSteps — Autism-Focused Learning Startup',
    description:
      'A video-based interactive platform designed for autistic children to improve engagement, develop self-grooming habits, and build essential daily-life skills.',
    tags: ['Interactive Video', 'Daily-Life Skills', 'Low-Stimulation UI'],
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-[65px] md:py-[100px] px-5 sm:px-6"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-10"
        >
          <span className="text-label uppercase text-[var(--accent-primary)] block mb-2">
            About Me
          </span>
          <h2 className="heading-section">
            Startups, Teaching &amp; Engineering
          </h2>
        </motion.div>

        {/* 1. STARTUPS FIRST */}
        <div className="mb-12">
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="heading-sub mb-5"
          >
            My Startups
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {startups.map((st, idx) => (
              <motion.div
                key={st.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -5 }}
                className="clay-card p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--accent-primary)] bg-[var(--accent-soft)] px-3 py-1 rounded-full">
                      {st.badge}
                    </span>
                    <div className="w-11 h-11 rounded-[14px] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                      <st.icon size={20} />
                    </div>
                  </div>

                  <h4 className="heading-card text-[var(--text-primary)] mb-2.5">
                    {st.title}
                  </h4>
                  <p className="text-[var(--text-secondary)] text-[15px] leading-[1.68] mb-5">
                    {st.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {st.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[12px] font-medium px-2.5 py-1 rounded-[8px] bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. TEACHING EXPERIENCE & PROFILE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-4 flex justify-center lg:justify-start"
          >
            <div className="w-full max-w-[330px] clay-card overflow-hidden">
              <div className="aspect-[4/5] overflow-hidden bg-[var(--bg-secondary)]">
                <img
                  src="/assets/images/ali_portrait.jpg"
                  alt="Muhammad Ali — AI Engineer and Startup Founder"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-4 border-t border-[var(--border-color)] bg-[var(--bg-surface)]">
                <p className="text-[var(--text-primary)] font-semibold text-[15px]">
                  Muhammad Ali Liaqat
                </p>
                <p className="text-[var(--text-secondary)] text-[13px] mt-0.5">
                  Faisalabad, Pakistan · BS IT (UAF)
                </p>
              </div>
            </div>
          </motion.div>

          {/* Teaching & Engineering Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-8 space-y-5"
          >
            {/* Teaching Highlight */}
            <div className="clay-card p-6">
              <div className="flex items-center gap-3 mb-2.5">
                <div className="w-10 h-10 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                  <FiUsers size={19} />
                </div>
                <div>
                  <h3 className="heading-card text-[var(--text-primary)]">
                    Teaching Experience — iCodeGuru
                  </h3>
                  <p className="text-[13px] font-medium text-[var(--accent-primary)]">
                    DSA Instructor &amp; Agentic AI Workshop Lead
                  </p>
                </div>
              </div>
              <p className="text-[var(--text-secondary)] text-[15px] leading-[1.68]">
                Taught 200+ students Data Structures, Algorithms, programming fundamentals, and time
                complexity at iCodeGuru, and led hands-on technical workshops on Agentic AI, LLMs,
                tool use, and business automation.
              </p>
            </div>

            {/* Product Management + Education */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="clay-card p-5 flex items-start gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                  <FiBriefcase size={18} />
                </div>
                <div>
                  <p className="text-[var(--text-primary)] text-[15px] font-semibold">
                    CalmSteps Product Manager
                  </p>
                  <p className="text-[var(--text-secondary)] text-[13px] mt-0.5">
                    Leading product execution, AI systems &amp; full-stack delivery
                  </p>
                </div>
              </div>

              <div className="clay-card p-5 flex items-start gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                  <FiAward size={18} />
                </div>
                <div>
                  <p className="text-[var(--text-primary)] text-[15px] font-semibold">
                    BS Information Technology
                  </p>
                  <p className="text-[var(--text-secondary)] text-[13px] mt-0.5">
                    University of Agriculture Faisalabad · CGPA 3.4 / 4.00 · 400+ LeetCode
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
