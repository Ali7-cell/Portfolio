import { motion } from 'framer-motion';
import {
  FiArrowLeft,
  FiAlertCircle,
  FiCheckCircle,
  FiBookOpen,
  FiPlayCircle,
  FiLayers,
} from 'react-icons/fi';

interface StartupProps {
  onBackToHome: () => void;
}

const problems = [
  {
    title: 'Entertainment-led viewing',
    detail:
      'Children spend time on digital videos, but much of that viewing may not have a clear learning purpose.',
  },
  {
    title: 'Scattered learning content',
    detail:
      'Islamic teachings, moral stories, history and general education may be spread across separate sources.',
  },
  {
    title: 'Parent concerns',
    detail:
      'Families want confidence that the content children explore is educational, positive and appropriate.',
  },
  {
    title: 'Learning beyond viewing',
    detail:
      'Parents want screen time to support knowledge, good manners and positive character—not only entertainment.',
  },
];

const solutions = [
  {
    title: 'One learning destination',
    detail: 'Educational videos are organized in one simple, child-friendly app.',
  },
  {
    title: 'Four focused categories',
    detail: 'Daily Islamic, Moral Stories, Historic Stories and Education.',
  },
  {
    title: 'Child-led discovery',
    detail: 'Children browse categories, choose videos and learn at their own pace.',
  },
  {
    title: 'Positive learning outcomes',
    detail:
      'Content encourages knowledge, good manners, positive values and independent thinking.',
  },
];

const categories = [
  'Daily Islamic',
  'Moral Stories',
  'Historic Stories',
  'Education',
];

export default function Startup({ onBackToHome }: StartupProps) {
  return (
    <div className="relative min-h-screen pt-24 pb-20 px-5 sm:px-6">
      <div className="max-w-[1050px] mx-auto">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-10 pb-5 border-b border-[var(--border-color)]">
          <button type="button" onClick={onBackToHome} className="btn-secondary">
            <FiArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </button>

          <span className="inline-flex items-center gap-2 px-4 py-1.5 clay-pill text-[13px] font-semibold text-[var(--accent-primary)]">
            <FiBookOpen size={15} />
            <span>Founder Startup · KiDoTales</span>
          </span>
        </div>

        {/* Hero Banner with Uploaded KiDoTales Logo */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="clay-card p-6 sm:p-10 mb-10 text-center"
        >
          <div className="max-w-[420px] mx-auto mb-6 p-4 rounded-[20px] bg-white shadow-sm border border-[var(--border-color)]">
            <img
              src="/assets/images/kidotales_logo.png"
              alt="KiDoTales Logo"
              className="w-full h-auto object-contain"
            />
          </div>

          <h1 className="heading-section mb-3">
            KiDoTales — Purposeful Self-Learning for Children
          </h1>
          <p className="text-body max-w-[700px] mx-auto mb-6">
            A child-friendly video platform that brings four learning areas together in one place —
            turning screen time into meaningful knowledge, positive values, and good character.
          </p>

          <div className="flex flex-wrap justify-center gap-2.5">
            {categories.map((cat) => (
              <span
                key={cat}
                className="px-4 py-1.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)] text-[13px] font-semibold"
              >
                {cat}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Problem & Solution Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Problem Card */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="clay-card p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-[12px] bg-amber-500/15 text-amber-500 flex items-center justify-center flex-shrink-0">
                <FiAlertCircle size={20} />
              </div>
              <span className="text-[12px] font-semibold uppercase tracking-wider text-amber-500">
                The Problem KiDoTales Addresses
              </span>
            </div>

            <h2 className="heading-sub mb-2">
              Not all screen time leads to meaningful learning
            </h2>
            <p className="text-[var(--text-secondary)] text-[15px] leading-[1.65] mb-6">
              Parents need one child-friendly place for content that builds knowledge, positive
              values and good character.
            </p>

            <ul className="space-y-4">
              {problems.map((item) => (
                <li
                  key={item.title}
                  className="p-4 rounded-[14px] bg-[var(--bg-elevated)] border border-[var(--border-color)]"
                >
                  <p className="text-[15px] font-semibold text-[var(--text-primary)] mb-1">
                    {item.title}
                  </p>
                  <p className="text-[14px] text-[var(--text-secondary)] leading-[1.6]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </motion.section>

          {/* Solution Card */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="clay-card p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                <FiCheckCircle size={20} />
              </div>
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                How KiDoTales Solves It
              </span>
            </div>

            <h2 className="heading-sub mb-2">
              KiDoTales turns video time into purposeful self-learning
            </h2>
            <p className="text-[var(--text-secondary)] text-[15px] leading-[1.65] mb-6">
              A child-friendly video platform that brings four learning areas together in one place.
            </p>

            <ul className="space-y-4">
              {solutions.map((item) => (
                <li
                  key={item.title}
                  className="p-4 rounded-[14px] bg-[var(--bg-elevated)] border border-[var(--border-color)]"
                >
                  <p className="text-[15px] font-semibold text-[var(--text-primary)] mb-1">
                    {item.title}
                  </p>
                  <p className="text-[14px] text-[var(--text-secondary)] leading-[1.6]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        {/* Platform Architecture Summary */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="clay-card p-6 sm:p-8 mb-12"
        >
          <div className="flex items-center gap-2.5 mb-3">
            <FiLayers className="text-[var(--accent-primary)]" size={20} />
            <h2 className="heading-sub">Technical Architecture</h2>
          </div>
          <p className="text-[var(--text-secondary)] text-[15px] leading-[1.7]">
            Built with a separate frontend and backend connected to{' '}
            <span className="text-[var(--text-primary)] font-semibold">Supabase</span>, featuring
            structured admin workflows for video uploads, drafts, pending review, and publishing
            across all four educational categories.
          </p>
        </motion.section>

        {/* KiDoTales Video Previews from startup kidotals folder */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="clay-card p-6 sm:p-8"
        >
          <div className="flex items-center gap-2.5 mb-6">
            <FiPlayCircle className="text-[var(--accent-primary)]" size={20} />
            <h2 className="heading-sub">KiDoTales Video Previews</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="overflow-hidden rounded-[16px] border border-[var(--border-color)] bg-black">
              <video
                src="/assets/kidotales/kidotales_video_1.mp4"
                controls
                preload="metadata"
                playsInline
                className="w-full aspect-video object-contain"
              >
                Your browser does not support video playback.
              </video>
            </div>

            <div className="overflow-hidden rounded-[16px] border border-[var(--border-color)] bg-black">
              <video
                src="/assets/kidotales/kidotales_video_2.mp4"
                controls
                preload="metadata"
                playsInline
                className="w-full aspect-video object-contain"
              >
                Your browser does not support video playback.
              </video>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
