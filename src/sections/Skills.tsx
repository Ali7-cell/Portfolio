import { motion } from 'framer-motion';
import {
  FiCpu,
  FiCode,
  FiLayout,
  FiServer,
  FiDatabase,
  FiCloud,
} from 'react-icons/fi';

interface SkillGroup {
  title: string;
  icon: React.ComponentType<{ size?: number }>;
  items: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: 'AI & Agentic Systems',
    icon: FiCpu,
    items: [
      'Agentic AI',
      'LLMs',
      'LangChain',
      'LangGraph',
      'RAG',
      'MCP',
      'CrewAI',
      'OpenAI Agents SDK',
      'Claude Code SDK',
      'n8n',
      'Make.com',
      'PyTorch',
      'TensorFlow',
    ],
  },
  {
    title: 'Programming Languages',
    icon: FiCode,
    items: ['Python', 'C / C++', 'JavaScript (ES6+)', 'TypeScript', 'Dart', 'SQL', 'C#'],
  },
  {
    title: 'Frontend & Mobile',
    icon: FiLayout,
    items: [
      'React',
      'Next.js',
      'Flutter',
      'React Native',
      'Expo',
      'Tailwind CSS',
      'HTML5 / CSS3',
      'Redux Toolkit',
    ],
  },
  {
    title: 'Backend & APIs',
    icon: FiServer,
    items: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'BLE Sensor Integration'],
  },
  {
    title: 'Databases',
    icon: FiDatabase,
    items: [
      'PostgreSQL',
      'Supabase',
      'Neon',
      'MongoDB Atlas',
      'Firebase / Firestore',
      'MySQL',
      'SQLite',
    ],
  },
  {
    title: 'Cloud & DevOps Tools',
    icon: FiCloud,
    items: [
      'Git',
      'GitHub',
      'GitHub Actions',
      'Docker',
      'Cloudflare',
      'Vercel',
      'AWS',
      'GCP',
      'Postman',
      'Cursor',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-[65px] md:py-[100px] px-5 sm:px-6">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-12"
        >
          <span className="text-label uppercase text-[var(--accent-primary)] block mb-2">
            Technical Stack
          </span>
          <h2 className="heading-section mb-3">Skills &amp; Technologies</h2>
          <p className="text-body max-w-[600px]">
            Core frameworks, AI tooling, databases, and cloud platforms powering my startups,
            client builds, and hackathon systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
              className="clay-card p-6 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                  <group.icon size={19} />
                </div>
                <h3 className="heading-card text-[var(--text-primary)]">{group.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-[10px] bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--text-primary)] text-[13px] font-medium hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
