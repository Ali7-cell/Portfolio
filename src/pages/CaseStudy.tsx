import { motion } from 'framer-motion';
import {
  FiArrowLeft,
  FiFileText,
  FiMapPin,
  FiClock,
  FiBookOpen,
  FiActivity,
  FiCheckCircle,
} from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';

interface CaseStudyProps {
  onBackToHome: () => void;
}

const milestones = [
  {
    phase: 'Stage 01 · 2024',
    title: 'Starting BS Information Technology at UAF',
    summary:
      'Enrolled in BS Information Technology at the University of Agriculture Faisalabad (2024–2028) and built a strong foundation in Programming Fundamentals (C++), logic building, and problem decomposition.',
    highlights: [
      'Mastered core programming fundamentals, control flow, functions, and arrays',
      'Awarded HEC Need-Based Scholarship and CM Laptop Scheme laptop',
      'Maintained strong academic standing (CGPA 3.4 / 4.00)',
    ],
  },
  {
    phase: 'Stage 02 · Semester Break',
    title: 'Self-Directed OOP & Flutter Mobile Engineering',
    summary:
      'Used the semester break to independently learn Object-Oriented Programming and Flutter cross-platform mobile development, shipping functional mobile apps outside the classroom.',
    highlights: [
      'Built cross-platform mobile applications with Flutter, Firebase, and REST APIs',
      'Expanded into React, Next.js, Node.js, Express, and relational/NoSQL databases',
    ],
  },
  {
    phase: 'Stage 03 · 2025',
    title: 'AI & Agentic Systems at Saylani SMIT + Internships',
    summary:
      'Joined Saylani Mass IT Training (SMIT) for AI, Data Science, and Agentic AI while completing three software engineering internships across mobile and backend API development.',
    highlights: [
      'SMIT AI & Agentic AI: Python, FastAPI, LLMs, LangChain, LangGraph, CrewAI, n8n, OpenAI SDK',
      'Developer Hub — Mobile App Development Intern (Jul–Sep 2025) & Flutter Intern (Nov–Dec 2025)',
      'Nexus AI — API Development Intern (Oct–Nov 2025)',
    ],
  },
  {
    phase: 'Stage 04 · 2025 – 2026',
    title: 'Teaching at iCodeGuru & Global Competitions',
    summary:
      'Stepped into technical leadership as a DSA Instructor and Agentic AI Workshop Lead at iCodeGuru while competing in international coding challenges and hackathons.',
    highlights: [
      'Taught 200+ students Data Structures, Algorithms, and time complexity at iCodeGuru',
      'Harvard CS50x Puzzle Day Global 1st-place winner (8/9 and 9/9 puzzles solved)',
      '400+ LeetCode problems solved; participated in Meta Hacker Cup 2024 & UC Berkeley Calico',
    ],
  },
  {
    phase: 'Stage 05 · Present (2026)',
    title: 'Startup Founder & Production AI Systems',
    summary:
      'Building and scaling my own startups — KiDoTales and CalmSteps (AutiApp) — alongside live client platforms and hackathon-winning AI automation systems.',
    highlights: [
      'KiDoTales (Founder): Children’s Islamic educational storytelling platform with Supabase & admin publishing workflows',
      'CalmSteps — Autism-Focused Learning Startup (Founder): A video-based interactive platform designed for autistic children to improve engagement, develop self-grooming habits, and build essential daily-life skills.',
      'Live & Hackathon Systems: Care 360 / ClinicFlow, HealthGuard / SehatAI, AgriLux, CIRO Lahore (Google AI Seekho), TrailCall AI',
    ],
  },
];

const founderStartups = [
  {
    icon: FiBookOpen,
    name: 'KiDoTales',
    role: 'Founder & Full-Stack Architect',
    description:
      'A children’s Islamic educational storytelling platform organized into Daily Islamic, Historic, Moral, and Education categories. Separate frontend and backend connected to Supabase with admin workflows for uploads, drafts, pending review, and publishing.',
  },
  {
    icon: FiActivity,
    name: 'CalmSteps — Autism-Focused Learning Startup',
    role: 'Founder & Product Builder',
    description:
      'A video-based interactive platform designed for autistic children to improve engagement, develop self-grooming habits, and build essential daily-life skills.',
  },
];

export default function CaseStudy({ onBackToHome }: CaseStudyProps) {
  return (
    <div className="relative min-h-screen pt-24 pb-20 px-5 sm:px-6">
      <div className="max-w-[1000px] mx-auto">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-10 pb-5 border-b border-[var(--border-color)]">
          <button type="button" onClick={onBackToHome} className="btn-secondary">
            <FiArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </button>

          <a
            href="/assets/images/muhammad_ali_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <FiFileText size={16} />
            <span>Download CV</span>
          </a>
        </div>

        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="clay-card p-6 sm:p-10 mb-12"
        >
          <span className="text-label uppercase text-[var(--accent-primary)] block mb-2">
            Engineering Case Study · University to Present
          </span>
          <h1 className="heading-section mb-4">
            From First Semester at UAF to{' '}
            <span className="text-accent-gradient">AI Engineer &amp; Startup Founder</span>
          </h1>
          <p className="text-body max-w-[780px] mb-6">
            A concise record of how I progressed from starting BS Information Technology at the
            University of Agriculture Faisalabad in 2024 to building Agentic AI systems, completing
            three internships, teaching 200+ students at iCodeGuru, and founding KiDoTales and
            CalmSteps.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[var(--text-secondary)] pt-4 border-t border-[var(--border-color)]">
            <span className="font-semibold text-[var(--text-primary)]">Muhammad Ali Liaqat</span>
            <span className="inline-flex items-center gap-1.5">
              <FaGraduationCap className="text-[var(--accent-primary)]" />
              BS IT · University of Agriculture Faisalabad
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiMapPin className="text-[var(--accent-primary)]" />
              Faisalabad, Pakistan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiClock className="text-[var(--accent-primary)]" />
              2024 – Present
            </span>
          </div>
        </motion.div>

        {/* University-to-Current Timeline */}
        <div className="space-y-6 mb-14">
          {milestones.map((item, idx) => (
            <motion.article
              key={item.phase}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: 'easeOut' }}
              className="clay-card p-6 sm:p-7"
            >
              <span className="inline-block text-[12px] font-semibold uppercase tracking-wider text-[var(--accent-primary)] bg-[var(--accent-soft)] px-3 py-1 rounded-full mb-3">
                {item.phase}
              </span>
              <h2 className="heading-sub mb-2.5">{item.title}</h2>
              <p className="text-[var(--text-secondary)] text-[15px] leading-[1.65] mb-4">
                {item.summary}
              </p>
              <ul className="space-y-2">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] sm:text-[15px] text-[var(--text-primary)]"
                  >
                    <FiCheckCircle
                      className="text-[var(--accent-primary)] flex-shrink-0 mt-1"
                      size={15}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Founder Startups Spotlight */}
        <div className="mb-12">
          <h2 className="heading-sub mb-6">Founder Startups</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {founderStartups.map((st) => (
              <div key={st.name} className="clay-card p-6">
                <div className="w-11 h-11 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center mb-4">
                  <st.icon size={20} />
                </div>
                <h3 className="heading-card text-[var(--text-primary)] mb-1">{st.name}</h3>
                <p className="text-[13px] font-semibold text-[var(--accent-primary)] mb-3">
                  {st.role}
                </p>
                <p className="text-[var(--text-secondary)] text-[14px] leading-[1.65]">
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
