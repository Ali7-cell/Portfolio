import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGithub,
  FiExternalLink,
  FiChevronDown,
  FiChevronUp,
  FiBookOpen,
} from 'react-icons/fi';

interface ProjectsProps {
  onOpenCaseStudy?: () => void;
}

interface Project {
  image?: string;
  title: string;
  category:
    | 'Live Client Project'
    | 'Live Hackathon Project'
    | 'Live AI Product'
    | 'Hackathon / AI System'
    | 'Personal / University'
    | 'Practice Project';
  tags: string[];
  description: string;
  github?: string;
  demo?: string;
  secondaryDemo?: string;
  hasCaseStudy?: boolean;
}

const featuredProjects: Project[] = [
  // TOP 3 FEATURED DEPLOYED PROJECTS (#1, #2, #3)
  {
    image: '/assets/images/clinicflow_dashboard.jpg',
    title: 'Care 360 — Clinic & Inventory Management System',
    category: 'Live Client Project',
    tags: ['Python', 'React'],
    description:
      'A clinic management and inventory software designed to manage clinic information, handle inventory operations, and generate invoices through a centralized system.',
    demo: 'https://clinicsoftware.c360greenavenue.workers.dev/login',
    hasCaseStudy: true,
  },
  {
    image: '/assets/images/healthguard_preview.jpg',
    title: 'SehatAI — LLM-Based Healthcare Chatbot',
    category: 'Live AI Product',
    tags: ['Python', 'Next.js', 'LLMs', 'Machine Learning'],
    description:
      'An LLM-based healthcare web chatbot integrating trained machine learning models for disease prediction and AI-powered healthcare interactions.',
    demo: 'https://sehatai.mrkahn425.workers.dev/',
    hasCaseStudy: true,
  },
  {
    image: '/assets/images/flight_management.jpg',
    title: 'Skyway — Agentic Flight Management System',
    category: 'Live AI Product',
    tags: ['Python', 'React', 'LangGraph', 'Email Automation'],
    description:
      'An agentic AI-powered flight management system developed using LangGraph, featuring flight management workflows and automated email notifications.',
    demo: 'https://flightmanagements.vercel.app/',
  },
];

// ADDITIONAL PROJECTS (Revealed when clicking "See More Projects")
const additionalProjects: Project[] = [
  {
    image: '/assets/images/healthguard_preview.jpg',
    title: 'HealthGuard / SehatAI',
    category: 'Live AI Product',
    tags: ['FastAPI', 'AI / LLM', 'Cloudflare Workers', 'Multilingual'],
    description:
      'Multilingual healthcare AI assistant and symptom triage platform supporting Urdu, Roman Urdu, and English patient interactions.',
    demo: 'https://health-guard.mrkahn425.workers.dev/',
    secondaryDemo: 'https://sehatai.mrkahn425.workers.dev/',
    hasCaseStudy: true,
  },
  {
    image: '/assets/images/agrilux_preview.jpg',
    title: 'AgriLux — Smart Agro-Tech Advisory',
    category: 'Live Hackathon Project',
    tags: ['Next.js', 'AI Analytics', 'Vercel', 'Agri-Tech'],
    description:
      'Team-built Banoqabil PK / UCP Lahore Hackathon platform delivering digital crop advisories, soil diagnostics, and agro-market insights.',
    demo: 'https://agrilux.vercel.app/',
    hasCaseStudy: true,
  },
  {
    image: '/assets/images/law_agent_app.png',
    title: 'Law Agent — Legal AI Assistant',
    category: 'Personal / University',
    tags: ['LangChain', 'RAG', 'VectorDB', 'FastAPI'],
    description:
      'Retrieval-augmented legal AI assistant mapping Pakistani legal cases and penal statutes to relevant PPC sections.',
    github: 'https://github.com/Ali7-cell/Law_agent.git',
  },
  {
    image: '/assets/images/captigen_app.png',
    title: 'CaptiGen — AI Caption Generator',
    category: 'Personal / University',
    tags: ['Flutter', 'OpenAI SDK', 'FastAPI'],
    description:
      'Cross-platform mobile app generating contextual English and Urdu image captions powered by OpenAI vision models.',
    github: 'https://github.com/Ali7-cell/CaptiGen',
  },
  {
    image: '/assets/images/business_assistant_app.png',
    title: 'CIRO Lahore — Crisis Detection & Response',
    category: 'Hackathon / AI System',
    tags: ['FastAPI', 'Agentic AI', 'PostgreSQL', 'Google AI Seekho'],
    description:
      'Google AI Seekho Hackathon Challenge 3 system: Crisis Detector → Confidence Gate → Response Planner → Action Executor across Lahore zones Z01–Z12.',
  },
  {
    image: '/assets/images/truck_dealership_app.png',
    title: 'TrailCall AI / Amy — AI Voice Agent',
    category: 'Hackathon / AI System',
    tags: ['Retell AI', 'n8n', 'Supabase', 'Calendly', 'Slack'],
    description:
      'Automated AI voice-agent workflow integrating Retell AI, n8n, Supabase, calendar scheduling, Calendly, and Slack notifications.',
  },
  {
    image: '/assets/images/finora_app.png',
    title: 'Finora Class Flow',
    category: 'Personal / University',
    tags: ['TypeScript', 'Node.js', 'Express', 'MongoDB'],
    description:
      'Academic schedule and class workflow management system for students, faculty timetables, and performance tracking.',
    github: 'https://github.com/Ali7-cell/Finora',
  },
  {
    image: '/assets/images/social_connect_app.png',
    title: 'Social Connect App',
    category: 'Practice Project',
    tags: ['Flutter', 'Node.js', 'MongoDB', 'Firebase'],
    description:
      'Cross-platform social networking mobile app featuring real-time messaging, user profiles, and media sharing.',
    github: 'https://github.com/Ali7-cell/social-connect-app.git',
  },
  {
    image: '/assets/images/tech_feed_app.png',
    title: 'Tech Feed App',
    category: 'Practice Project',
    tags: ['Flutter', 'Node.js', 'REST APIs'],
    description:
      'Mobile technology news aggregator delivering curated industry updates and technical feeds via REST APIs.',
    github: 'https://github.com/Ali7-cell/tech_new_feged_app.git',
  },
  {
    image: '/assets/images/daily_updates_agent.png',
    title: 'Daily Updates AI Agent',
    category: 'Practice Project',
    tags: ['Python', 'AI Agents', 'Automation'],
    description:
      'Scheduled autonomous Python agent that filters, aggregates, and summarizes daily technical updates.',
    github: 'https://github.com/Ali7-cell/Daily_updates-Agent',
  },
  {
    image: '/assets/images/job_agent.png',
    title: 'AI Job Assistant Agent',
    category: 'Practice Project',
    tags: ['Python', 'LangChain', 'AI'],
    description:
      'Agentic workflow built to assist with resume alignment, job matching, and automated application preparation.',
    github: 'https://github.com/Ali7-cell/job_agent',
  },
  {
    image: '/assets/images/todo_manager_1770081740913.png',
    title: 'To-Do Task Manager',
    category: 'Practice Project',
    tags: ['Flutter', 'Firebase', 'Firestore'],
    description:
      'Cross-platform daily task manager with real-time cloud synchronization and user authentication.',
    github: 'https://github.com/Ali7-cell/Daily-Task-Manager',
  },
];

function ProjectCard({
  project,
  index,
  onOpenCaseStudy,
}: {
  project: Project;
  index: number;
  onOpenCaseStudy?: () => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2), ease: 'easeOut' }}
      whileHover={{ y: -5 }}
      className="clay-card overflow-hidden flex flex-col justify-between group"
    >
      <div>
        {project.image && (
          <div className="aspect-video overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--border-color)] relative">
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {project.demo && (
              <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-surface)]/95 backdrop-blur-sm border border-[var(--border-color)] text-[var(--text-primary)] text-[12px] font-semibold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[var(--success-color)]" />
                Live
              </span>
            )}
          </div>
        )}

        <div className="p-6 pb-4">
          <span className="text-[12px] font-semibold text-[var(--accent-primary)] uppercase tracking-wider block mb-2">
            {project.category}
          </span>

          <h3 className="heading-project text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors mb-2.5">
            {project.title}
          </h3>

          <p className="text-[var(--text-secondary)] text-[14px] sm:text-[15px] leading-[1.65] mb-4">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[12px] font-medium px-2.5 py-1 rounded-[8px] bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 flex flex-wrap items-center gap-2.5">
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-[14px] py-2.5 px-4 min-h-[44px]"
          >
            <span>Live Demo</span>
            <FiExternalLink size={14} />
          </a>
        )}

        {project.secondaryDemo && (
          <a
            href={project.secondaryDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-[14px] py-2.5 px-3.5 min-h-[44px]"
          >
            <span>Mirror</span>
            <FiExternalLink size={13} />
          </a>
        )}

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-[14px] py-2.5 px-4 min-h-[44px]"
          >
            <FiGithub size={15} />
            <span>GitHub</span>
          </a>
        )}

        {project.hasCaseStudy && onOpenCaseStudy && (
          <button
            type="button"
            onClick={onOpenCaseStudy}
            className="btn-secondary text-[14px] py-2.5 px-3.5 min-h-[44px]"
          >
            <FiBookOpen size={14} />
            <span>Journey</span>
          </button>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects({ onOpenCaseStudy }: ProjectsProps) {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="projects" className="relative py-[65px] md:py-[100px] px-5 sm:px-6">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-12"
        >
          <span className="text-label uppercase text-[var(--accent-primary)] block mb-2">
            Selected Work
          </span>
          <h2 className="heading-section mb-3">Featured Projects</h2>
          <p className="text-body max-w-[640px]">
            Ordered by impact: live client software, live hackathon &amp; AI products, and
            personal engineering builds.
          </p>
        </motion.div>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {featuredProjects.map((project, idx) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={idx}
              onOpenCaseStudy={onOpenCaseStudy}
            />
          ))}
        </div>

        {/* Expandable Additional Projects */}
        <AnimatePresence>
          {showMore && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="mb-10"
            >
              <div className="flex items-center gap-3 mb-6 pt-4 border-t border-[var(--border-color)]">
                <h3 className="heading-sub">More AI Systems &amp; Practice Builds</h3>
                <span className="text-[13px] text-[var(--text-muted)]">
                  ({additionalProjects.length})
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {additionalProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    index={idx}
                    onOpenCaseStudy={onOpenCaseStudy}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* See More & GitHub Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setShowMore(!showMore)}
            className="btn-secondary"
          >
            <span>
              {showMore
                ? 'Show Fewer Projects'
                : `See More Projects (${additionalProjects.length} More)`}
            </span>
            {showMore ? <FiChevronUp size={18} /> : <FiChevronDown size={18} />}
          </button>

          <a
            href="https://github.com/Ali7-cell"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <FiGithub size={17} />
            <span>View GitHub Profile</span>
          </a>
        </div>
      </div>
    </section>
  );
}
