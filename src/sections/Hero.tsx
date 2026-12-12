import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiFileText, FiLayers } from 'react-icons/fi';

interface HeroProps {
  onOpenCaseStudy?: () => void;
}

const roles = [
  'AI Engineer',
  'Startup Founder of KiDoTales',
  'CalmSteps Product Manager',
];

export default function Hero({ onOpenCaseStudy }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentRole.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };

    const speed = isDeleting ? 45 : 85;
    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-[92dvh] flex items-center justify-center pt-28 pb-16 md:pt-32 md:pb-20 px-5 sm:px-6 overflow-hidden"
    >
      {/* Blurred Background Photo */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <img
          src="/assets/images/hero_bg.jpg"
          alt=""
          className="w-full h-full object-cover object-center scale-105 opacity-65 dark:opacity-50"
          style={{ filter: 'blur(5px)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4F8FF]/50 via-[#F4F8FF]/35 to-[#F4F8FF] dark:from-[#0B1120]/55 dark:via-[#0B1120]/45 dark:to-[#0B1120]" />
      </div>

      {/* Open Main Body Content (No White Container) */}
      <div className="relative z-10 max-w-[820px] w-full mx-auto text-center">
        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="heading-hero mb-4"
        >
          Muhammad <span className="text-accent-gradient">Ali</span>
        </motion.h1>

        {/* Character-by-Character Typewriter Role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="min-h-[44px] sm:min-h-[52px] flex items-center justify-center mb-10"
        >
          <p className="heading-sub text-[var(--accent-primary)] font-semibold">
            <span>{displayedText}</span>
            <span
              className="inline-block w-[2.5px] h-[1.1em] bg-[var(--accent-primary)] ml-1 align-middle animate-pulse"
              aria-hidden="true"
            />
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary w-full sm:w-auto"
          >
            <span>Explore Projects</span>
            <FiArrowRight size={17} />
          </a>

          {onOpenCaseStudy && (
            <button
              type="button"
              onClick={onOpenCaseStudy}
              className="btn-secondary w-full sm:w-auto"
            >
              <FiLayers size={17} />
              <span>My Journey</span>
            </button>
          )}

          <a
            href="/assets/images/muhammad_ali_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary w-full sm:w-auto"
          >
            <FiFileText size={17} />
            <span>Download CV</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
