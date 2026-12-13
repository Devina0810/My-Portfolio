import React from 'react';
import { LazyMotion, domAnimation, m } from 'framer-motion';
import { FaBriefcase, FaUsers } from 'react-icons/fa';

/* ------------------------------------------------------------------
   STATIC DATA  (from resume)
------------------------------------------------------------------ */
const experiences = [
  {
    role: 'SDE Intern',
    company: 'Amazon',
    period: 'July 2026 – December 2026',
    location: 'Gurugram, Haryana',
    icon: FaBriefcase,
    points: [
      'Built a production dashboard over 303M tax filing and transformation records using AWS Glue, S3, Athena and QuickSight, so questions that needed manual database scans are answered in under a minute.',
      'Reworked a transaction details page to show per-entity results and errors, and fixed failing file downloads using server-side file lookup and short-lived S3 presigned URLs.',
      'Built a dedicated AWS execution cell for a major reporting client and a priority-based capacity model designed to raise its concurrent report limit from 10 to 40.',
      'Built a self-serve API with dry run and verified execution to replace 2–4 hour manual database edits, and moved 8 pipelines to full continuous deployment with automated rollback.'
    ],
    tags: ['AWS Glue', 'S3', 'Athena', 'QuickSight', 'CI/CD']
  },
  {
    role: 'Student Placement Coordinator Trainee, Batch ’27',
    company: 'Training and Placement Cell, IIIT Kota',
    period: 'October 2025 – Present',
    location: 'Kota, Rajasthan',
    icon: FaUsers,
    points: [
      'Coordinated placement activities for the 2026 batch including company outreach, student data management, and pre-placement preparation.',
      'Maintained a structured tracking system for company drives and student participation; assisted in organizing mock interviews and resume workshops.'
    ],
    tags: ['Coordination', 'Outreach', 'Mentoring']
  }
];

function Decorations() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <span className="projects-orb orb-p1" />
      <span className="projects-orb orb-p2" />
      <span className="projects-orb orb-p3" />
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} className={`projects-particle part-p${i}`} />
      ))}
    </div>
  );
}

function ExperienceCard({ item, idx }) {
  const Icon = item.icon;
  return (
    <m.div
      initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: idx * 0.15 }}
      viewport={{ once: true }}
      className="relative bg-black/70 backdrop-blur-xl rounded-2xl border border-cyan-400/20 shadow-2xl p-6 md:p-8 hover:shadow-[0_0_30px_rgba(6,182,212,0.35)] transition-shadow duration-300"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center shadow-lg">
          <Icon className="text-white text-xl" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl md:text-2xl font-bold text-white">{item.role}</h3>
          <p className="text-cyan-300 font-semibold">{item.company}</p>
          <p className="text-gray-300 text-sm mt-1">
            {item.period} · {item.location}
          </p>
        </div>
      </div>

      <ul className="space-y-3 mb-5">
        {item.points.map((p, i) => (
          <li key={i} className="flex items-start text-gray-100 leading-relaxed">
            <span className="mt-2 mr-3 h-2 w-2 flex-shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {item.tags.map(t => (
          <span key={t} className="text-xs px-3 py-1 bg-cyan-500/30 text-cyan-100 border border-cyan-400/40 rounded-full font-medium">
            {t}
          </span>
        ))}
      </div>
    </m.div>
  );
}

function Experience() {
  return (
    <LazyMotion features={domAnimation}>
      <section id="experience" className="relative py-20 overflow-hidden projects-section">
        <div className="absolute inset-0 projects-bg-animation" />
        <Decorations />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 container mx-auto px-6 max-w-4xl">
          <m.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 relative"
          >
            <span className="projects-title-gradient font-extrabold">Experience</span>
            <m.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full shadow-lg shadow-cyan-400/50"
            />
          </m.h2>

          <div className="space-y-8">
            {experiences.map((e, i) => (
              <ExperienceCard key={i} item={e} idx={i} />
            ))}
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}

export default React.memo(Experience);
