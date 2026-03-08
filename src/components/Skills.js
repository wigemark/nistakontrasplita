'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skillGroups = [
  {
    title: 'Product & Project Management',
    icon: '◇',
    color: '#1E87B5',
    skills: ['Jira', 'Scrum & Kanban', 'Backlog Prioritization', 'Sprint Planning', 'Gantt Charts', 'MS Project', 'Trello', 'Roadmapping', 'User Stories'],
    proof: 'Ran 7 product iterations with Jira backlogs for a 20-person team. Built a Jira automation system at BraunAbility.',
  },
  {
    title: 'Marketing & Growth',
    icon: '△',
    color: '#D4813E',
    skills: ['Google Ads', 'Meta/FB Ads', 'Google Analytics', 'FB Analytics', 'LinkedIn Ads', 'A/B Testing', 'Campaign Management', 'YouTube', 'Instagram'],
    proof: 'Planned, launched, and optimized 12 ad campaigns across Google and Meta. Managed creative, targeting, and budget allocation directly.',
  },
  {
    title: 'CRM & Sales Operations',
    icon: '○',
    color: '#E8575A',
    skills: ['HubSpot', 'Stripe', 'Docusign', 'Pandadoc', 'Crunchbase', 'Investor Relations', 'Pipeline Management'],
    proof: 'Built and managed an investor pipeline of 200+ contacts via HubSpot. Integrated Stripe for subscription payments.',
  },
  {
    title: 'Design & Prototyping',
    icon: '□',
    color: '#6C5B7B',
    skills: ['Adobe XD', 'Adobe Illustrator', 'Invision', 'Canva', 'Keynote', 'Wireframing', 'User Flows', 'Storyboards'],
    proof: 'Designed wireframes and user flows for 7 product versions. Created all pitch decks and investor materials.',
  },
  {
    title: 'Infrastructure & Tools',
    icon: '⬡',
    color: '#3DC1D3',
    skills: ['AWS Config', 'Cloudflare', 'Zendesk', 'GSuite', 'Slack', 'Discord', 'Readymag', 'Wix'],
    proof: 'Managed deployment infrastructure, support systems, and team communication tools across all ventures.',
  },
]

const languages = [
  { lang: 'English', level: 'Native', pct: 100 },
  { lang: 'Swedish', level: 'Native', pct: 100 },
  { lang: 'French', level: 'Practical', pct: 55 },
  { lang: 'Bosnian', level: 'Practical', pct: 45 },
]

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-body text-adriatic-500 font-medium text-sm uppercase tracking-wider mb-3">
            What I Bring
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-ink-900 mb-3">
            Not a specialist — an operator
          </h2>
          <p className="font-body text-ink-500 text-lg mb-12 max-w-2xl">
            Founders don&apos;t get to be specialists. I&apos;ve touched every part of building 
            a business, and I can prove each one.
          </p>
        </motion.div>

        {/* Skill group selector */}
        <div className="grid sm:grid-cols-5 gap-3 mb-8">
          {skillGroups.map((group, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              onClick={() => setActiveGroup(i)}
              className={`p-4 rounded-xl text-left transition-all border ${
                activeGroup === i
                  ? 'bg-white shadow-md border-transparent'
                  : 'bg-stone-light border-transparent hover:bg-stone-warm'
              }`}
              style={activeGroup === i ? { borderColor: group.color } : {}}
            >
              <span className="text-2xl block mb-2" style={{ color: group.color }}>
                {group.icon}
              </span>
              <span className="font-body text-sm font-medium text-ink-800 block leading-tight">
                {group.title}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Active group detail */}
        <motion.div
          key={activeGroup}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-stone-warm rounded-xl p-8 mb-16"
        >
          <div className="flex flex-wrap gap-2 mb-6">
            {skillGroups[activeGroup].skills.map((skill, i) => (
              <span
                key={i}
                className="px-4 py-2 rounded-lg text-sm font-body font-medium text-white"
                style={{ backgroundColor: `${skillGroups[activeGroup].color}CC` }}
              >
                {skill}
              </span>
            ))}
          </div>
          <div className="flex items-start gap-3">
            <span className="text-adriatic-500 mt-0.5 flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </span>
            <p className="font-body text-ink-600 leading-relaxed">
              <strong className="text-ink-800">Proof:</strong> {skillGroups[activeGroup].proof}
            </p>
          </div>
        </motion.div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h3 className="font-display text-xl text-ink-900 mb-6">Languages</h3>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
            {languages.map((lang, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-20 font-body text-sm text-ink-700 font-medium">
                  {lang.lang}
                </div>
                <div className="flex-1 h-2 bg-stone-light rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${lang.pct}%` } : {}}
                    transition={{ duration: 0.8, delay: 0.7 + i * 0.1 }}
                    className="h-full rounded-full bg-adriatic-400"
                  />
                </div>
                <div className="w-16 font-body text-xs text-ink-400 text-right">
                  {lang.level}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
