'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const jobs = [
  { label: 'University of New Hampshire', role: 'Laboratory Assistant', start: 2014, end: 2015, color: '#6C5B7B', category: 'research', description: 'Presented research on brain oscillations and the MAO-A gene. Reviewed hundreds of articles on methodology and statistics. Lean methodology for experiments.' },
  { label: 'ICMP', role: 'Forensic Data Analyst', start: 2015, end: 2016, color: '#6C5B7B', category: 'research', description: 'Contributed to locating verified mass graves in Bosnia. Analyzed sensitive data from the U.S. Department of State and the International Criminal Tribunal for the former Yugoslavia.' },
  { label: 'Zeneos', role: 'Founder (holding company)', start: 2015, end: 2022, color: '#E8575A', category: 'founder', description: 'Holding company for multiple ventures including hardware R&D (Bluetooth audio product) and software. Managed investor pipeline of 200+ contacts via HubSpot.' },
  { label: 'BORAM', role: 'Grant Writer', start: 2016, end: 2019, color: '#F7B731', category: 'international', description: 'Identified funding opportunities and tailored applications for USAID, Swiss Cooperation Strategy, and Regional Cooperation Council.' },
  { label: 'A Mobile Platform', role: 'Founder & Product Owner', start: 2017, end: 2022, color: '#E8575A', category: 'founder', highlight: true, description: 'Built and led a 20-person strong team through 7 major product iterations. Ran everything except the code: Jira backlogs, 12 ad campaigns, wireframes, investor relations. Beta tested OpenAI\'s API as an early adopter (2021). Made costly mistakes. Learned from every one.' },
  { label: 'KUMA International', role: "Director's Assistant", start: 2019, end: 2021, color: '#F7B731', category: 'international', description: 'Supported financial resource mobilization and stakeholder engagement for an international cultural organization.' },
  { label: 'Airbnb Hosting', role: 'Property Manager', start: 2022, end: 2026.2, color: '#3DC1D3', category: 'operations', description: 'Led to net-positive within 6 months during a renovation. Superhost rating from 50+ groups and 300+ guests. Managed up to 20 staff.' },
  { label: 'BraunAbility', role: 'Process Improvement & Production', start: 2024.1, end: 2026.2, color: '#4B7BEC', category: 'operations', description: 'Built a Jira automation for improvement tracking. Increased product absorption capacity by 25% without cost increases. Broke production speed records. Identified and fixed a brake system defect at zero cost.' },
]

const milestones = [
  { year: 2015, text: 'B.S. Neuroscience & Behavior — University of New Hampshire' },
  { year: 2017, text: 'Founded a 20-person strong mobile platform startup' },
  { year: 2018, text: 'Built an A-series + investor network via conferences' },
  { year: 2021, text: 'Beta tested OpenAI\'s API as early adopters' },
  { year: 2022, text: 'Airbnb Superhost — 300+ guests served' },
  { year: 2024, text: 'Built Jira automation on a factory floor' },
  { year: 2026, text: 'Chose Split. Built this site. Looking for a team.' },
]

const START = 2014
const END = 2026.5
const RANGE = END - START

const categories = [
  { key: 'all', label: 'All', color: '#1A1A2E' },
  { key: 'founder', label: 'Founder', color: '#E8575A' },
  { key: 'international', label: 'International', color: '#F7B731' },
  { key: 'research', label: 'Research', color: '#6C5B7B' },
  { key: 'operations', label: 'Operations', color: '#3DC1D3' },
]

export default function Timeline() {
  const [activeJob, setActiveJob] = useState(null)
  const [filter, setFilter] = useState('all')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const pct = (val) => ((val - START) / RANGE) * 100
  const years = Array.from({ length: 13 }, (_, i) => 2014 + i)
  const filtered = filter === 'all' ? jobs : jobs.filter(j => j.category === filter)

  return (
    <section id="story" className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl text-ink-900 mb-3">
            The full picture
          </h2>
          <p className="font-body text-ink-500 text-lg mb-10 max-w-2xl">
            Not a list of jobs — a story of parallel workstreams, failure, adjustment, and choosing where to put down roots. Hover or tap any bar.
          </p>
        </motion.div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => { setFilter(cat.key); setActiveJob(null) }}
              className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-all ${
                filter === cat.key
                  ? 'text-white shadow-sm'
                  : 'text-ink-500 bg-stone-light hover:bg-stone-mid'
              }`}
              style={filter === cat.key ? { backgroundColor: cat.color } : {}}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative overflow-x-auto pb-4">
          <div className="min-w-[700px]">
            {/* Year markers */}
            <div className="relative h-8 border-b border-stone-mid mb-2">
              {years.map(y => (
                <div
                  key={y}
                  className="absolute text-xs text-ink-400 font-body font-medium"
                  style={{ left: `${pct(y)}%`, transform: 'translateX(-50%)' }}
                >
                  {y}
                </div>
              ))}
            </div>

            {/* Grid lines */}
            <div className="relative">
              {years.map(y => (
                <div
                  key={`g-${y}`}
                  className="absolute top-0 w-px bg-stone-light"
                  style={{ left: `${pct(y)}%`, height: filtered.length * 48 + 16 }}
                />
              ))}

              {/* Bars */}
              {filtered.map((job, i) => {
                const left = pct(job.start)
                const width = Math.max(pct(job.end) - pct(job.start), 2)
                const isActive = activeJob === i
                const delay = 0.05 * i

                return (
                  <motion.div
                    key={job.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay }}
                    className="relative h-10 mb-2"
                  >
                    <div
                      onClick={() => setActiveJob(isActive ? null : i)}
                      onMouseEnter={() => setActiveJob(i)}
                      className="absolute h-8 rounded-lg cursor-pointer transition-all duration-200 flex items-center px-3 overflow-hidden"
                      style={{
                        left: `${left}%`,
                        width: `${width}%`,
                        backgroundColor: isActive ? job.color : `${job.color}BB`,
                        transform: isActive ? 'scaleY(1.2)' : 'scaleY(1)',
                        boxShadow: isActive ? `0 4px 16px ${job.color}44` : 'none',
                        zIndex: isActive ? 10 : 1,
                        border: job.highlight ? `2px solid ${job.color}` : 'none',
                      }}
                    >
                      <span className="text-white text-xs font-body font-medium whitespace-nowrap overflow-hidden text-ellipsis">
                        {job.label}
                      </span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Detail panel */}
        <motion.div
          initial={false}
          animate={{ height: activeJob !== null ? 'auto' : 0, opacity: activeJob !== null ? 1 : 0 }}
          className="overflow-hidden"
        >
          {activeJob !== null && filtered[activeJob] && (
            <div className="mt-6 p-6 bg-stone-light rounded-xl border border-stone-mid">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-display text-xl text-ink-900">
                    {filtered[activeJob].label}
                  </h3>
                  <p className="font-body text-ink-500 text-sm">
                    {filtered[activeJob].role} · {Math.floor(filtered[activeJob].start)}–{filtered[activeJob].end >= 2026 ? 'Present' : Math.floor(filtered[activeJob].end)}
                  </p>
                </div>
                <span
                  className="w-3 h-3 rounded-full flex-shrink-0 mt-2"
                  style={{ backgroundColor: filtered[activeJob].color }}
                />
              </div>
              <p className="font-body text-ink-600 leading-relaxed">
                {filtered[activeJob].description}
              </p>
            </div>
          )}
        </motion.div>

        {/* Milestones */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
              className="flex gap-4 items-baseline p-4 rounded-lg hover:bg-stone-light transition-colors"
            >
              <span className="font-display text-2xl text-adriatic-500 flex-shrink-0">
                {m.year}
              </span>
              <span className="font-body text-ink-600 text-sm leading-relaxed">
                {m.text}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
