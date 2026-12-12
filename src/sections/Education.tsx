import { motion } from 'framer-motion';
import { FiBriefcase, FiAward, FiBookOpen, FiCalendar } from 'react-icons/fi';

interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  description: string;
}

const experienceList: ExperienceItem[] = [
  {
    role: 'Product Manager',
    organization: 'CalmSteps',
    period: 'Present',
    description:
      'Leading product strategy, execution, and interactive learning workflows for CalmSteps.',
  },
  {
    role: 'Startup Founder',
    organization: 'KiDoTales & CalmSteps',
    period: 'Ongoing',
    description:
      'Building KiDoTales (children’s Islamic educational storytelling platform) and CalmSteps — a video-based interactive platform designed for autistic children to improve engagement, develop self-grooming habits, and build essential daily-life skills.',
  },
  {
    role: 'DSA Instructor & Agentic AI Workshop Lead',
    organization: 'iCodeGuru',
    period: 'Teaching Faculty',
    description:
      'Taught 200+ students Data Structures, Algorithms, and time complexity, and conducted hands-on workshops on Agentic AI, LLMs, and business automation.',
  },
  {
    role: 'Flutter Development Intern',
    organization: 'Developer Hub',
    period: 'Nov – Dec 2025',
    description:
      'Developed responsive Flutter UI screens and state-managed components for a cross-platform Todo application.',
  },
  {
    role: 'API Development Intern',
    organization: 'Nexus AI',
    period: 'Oct – Nov 2025',
    description:
      'Worked on REST API development, endpoint architecture, and backend integration.',
  },
  {
    role: 'Mobile Application Development Intern',
    organization: 'Developer Hub',
    period: 'Jul – Sep 2025',
    description:
      'Contributed to mobile application development and cross-platform feature implementation.',
  },
];

const achievements = [
  {
    title: 'Harvard CS50x Puzzle Day — Global 1st Place',
    detail: 'Solved 8/9 and 9/9 puzzles across the 2024 and 2025 global challenges.',
  },
  {
    title: 'Google AI Seekho Hackathon (Challenge 3)',
    detail: 'Built CIRO Lahore — a crisis detection and response automation pipeline using FastAPI.',
  },
  {
    title: 'Banoqabil PK / UCP Lahore Hackathon',
    detail: 'Collaborated on AgriLux, an agriculture-focused technology advisory platform.',
  },
  {
    title: '400+ LeetCode Problems & Coding Competitions',
    detail: 'Participant in Meta Hacker Cup 2024 and Calico — UC Berkeley Coding Challenge.',
  },
  {
    title: 'AI Engineer: Certified Specialist — SMIT',
    detail: 'Completed AI & Data Science / Agentic AI training at Saylani Mass IT Training.',
  },
];

const educationList = [
  {
    degree: 'BS Information Technology (BS IT)',
    institution: 'University of Agriculture Faisalabad (UAF)',
    period: '2024 – 2028',
    detail: 'CGPA: 3.4 / 4.00 · HEC Need-Based Scholar · CM Laptop Scheme Recipient',
  },
  {
    degree: 'AI & Data Science / Agentic AI',
    institution: 'Saylani Mass IT Training (SMIT)',
    period: '2025 – 2026',
    detail: 'Python, FastAPI, databases, LLMs, LangChain, LangGraph, CrewAI, n8n, Make.com, OpenAI SDK.',
  },
];

export default function Education() {
  return (
    <section
      id="experience"
      className="relative py-[65px] md:py-[100px] px-5 sm:px-6"
    >
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-12"
        >
          <span className="text-label uppercase text-[var(--accent-primary)] block mb-2">
            Background
          </span>
          <h2 className="heading-section mb-3">Experience &amp; Achievements</h2>
          <p className="text-body max-w-[620px]">
            Startup building, internships, DSA instruction at iCodeGuru, hackathons, and university
            education.
          </p>
        </motion.div>

        {/* Experience Grid */}
        <div className="mb-14">
          <div className="flex items-center gap-2.5 mb-6">
            <FiBriefcase className="text-[var(--accent-primary)]" size={20} />
            <h3 className="heading-sub">Experience &amp; Teaching</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experienceList.map((exp, idx) => (
              <motion.div
                key={`${exp.role}-${exp.organization}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: 'easeOut' }}
                whileHover={{ y: -4 }}
                className="clay-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[13px] font-semibold text-[var(--accent-primary)]">
                      {exp.organization}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-secondary)] bg-[var(--bg-elevated)] border border-[var(--border-color)] px-2.5 py-1 rounded-[8px]">
                      <FiCalendar size={12} />
                      {exp.period}
                    </span>
                  </div>
                  <h4 className="heading-card text-[var(--text-primary)] mb-2">{exp.role}</h4>
                  <p className="text-[var(--text-secondary)] text-[15px] leading-[1.65]">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements + Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-6">
              <FiAward className="text-[var(--accent-primary)]" size={20} />
              <h3 className="heading-sub">Hackathons &amp; Achievements</h3>
            </div>
            <div className="space-y-4">
              {achievements.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: 'easeOut' }}
                  className="clay-card p-5"
                >
                  <h4 className="text-[16px] font-semibold text-[var(--text-primary)] mb-1">
                    {item.title}
                  </h4>
                  <p className="text-[var(--text-secondary)] text-[14px] leading-[1.6]">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-6">
              <FiBookOpen className="text-[var(--accent-primary)]" size={20} />
              <h3 className="heading-sub">Education</h3>
            </div>
            <div className="space-y-4">
              {educationList.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06, ease: 'easeOut' }}
                  className="clay-card p-6 border-l-4 border-l-[var(--accent-primary)]"
                >
                  <span className="text-[12px] font-semibold text-[var(--accent-primary)] block mb-1">
                    {edu.period}
                  </span>
                  <h4 className="heading-card text-[var(--text-primary)] mb-1">{edu.degree}</h4>
                  <p className="text-[var(--text-primary)]/80 text-[14px] font-medium mb-2">
                    {edu.institution}
                  </p>
                  <p className="text-[var(--text-secondary)] text-[14px] leading-[1.6]">
                    {edu.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
