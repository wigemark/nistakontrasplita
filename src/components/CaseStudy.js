'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const iterations = [
  { version: 'v1–v2', label: 'Concept & Validation', detail: 'Wireframes in Adobe XD. User flows. First hire. Defined the core loop: real-world tasks wrapped in game mechanics.' },
  { version: 'v3–v4', label: 'Team & Product Build', detail: 'Scaled to 20 staff. Built Jira backlogs, Scrum sprints, Gantt charts. Managed HR, payroll, and business planning simultaneously.' },
  { version: 'v5–v6', label: 'Growth & Campaigns', detail: 'Launched 12 ad campaigns across Google Ads and Meta. A/B tested creative, audiences, and budgets. Iterated product based on campaign data.' },
  { version: 'v7', label: 'AI Integration & Exit', detail: 'Beta tested OpenAI\'s API as early adopters (2021). Integrated AI capabilities into the platform. A larger force ended the run — our lawyers ghosted us at the critical moment our trademark was expiring, coinciding with a major tech company\'s competing product launch.' },
]

const stats = [
  { number: '20', label: 'Team members managed' },
  { number: '7', label: 'Product iterations shipped' },
  { number: '12', label: 'Ad campaigns launched' },
  { number: '200+', label: 'Investor contacts via HubSpot' },
]

export default function CaseStudy() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="proof" className="py-24 px-6 bg-stone-warm" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-body text-adriatic-500 font-medium text-sm uppercase tracking-wider mb-3">
            Case Study
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-ink-900 mb-3">
            A mobile platform — from zero to 20 people
          </h2>
          <p className="font-body text-ink-500 text-lg mb-4 max-w-3xl">
            I built a mobile game with an integrated real-world task marketplace. 
            I ran everything except the code — I defined what got built, how it got 
            tested, and when it shipped. I also made mistakes that cost real money 
            and real trust.
          </p>
          <p className="font-body text-ink-400 text-base mb-12 max-w-3xl">
            This is the story told the way I&apos;d present it to a client — 
            because telling stories about product work is half the job. Including 
            the parts that went wrong.
          </p>
        </motion.div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="bg-white rounded-xl p-6 text-center shadow-sm"
            >
              <div className="font-display text-3xl text-adriatic-600 mb-1">
                {stat.number}
              </div>
              <div className="font-body text-ink-500 text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Iteration timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-adriatic-200 lg:-translate-x-px" />

          {iterations.map((item, i) => {
            const isRight = i % 2 === 1

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isRight ? 30 : -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
                className={`relative flex items-start mb-12 ${
                  isRight ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 lg:left-1/2 w-3 h-3 bg-adriatic-500 rounded-full -translate-x-1.5 mt-2 ring-4 ring-stone-warm z-10" />

                {/* Content */}
                <div className={`ml-12 lg:ml-0 lg:w-[45%] ${
                  isRight ? 'lg:mr-auto lg:pr-12 lg:text-right' : 'lg:ml-auto lg:pl-12'
                }`}>
                  <span className="inline-block font-body text-xs font-semibold text-adriatic-500 bg-adriatic-50 px-3 py-1 rounded-full mb-3">
                    {item.version}
                  </span>
                  <h3 className="font-display text-xl text-ink-900 mb-2">
                    {item.label}
                  </h3>
                  <p className="font-body text-ink-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Mistakes I'll never make again */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-8 p-8 bg-white rounded-xl border border-stone-mid"
        >
          <h3 className="font-display text-xl text-ink-900 mb-6">
            Mistakes I&apos;ll never make again
          </h3>
          <div className="space-y-5">
            <div className="flex gap-4">
              <span className="text-terra-400 text-lg flex-shrink-0 mt-0.5">01</span>
              <div>
                <p className="font-body text-ink-700 font-medium mb-1">Migrated infrastructure at 90% completion</p>
                <p className="font-body text-ink-500 text-sm leading-relaxed">
                  We moved from Firebase to AWS because our CTO wanted a bigger stack — not because
                  the MVP needed it. We burned months rebuilding what already worked. The agile thing
                  would have been to ship, then migrate. I chose &ldquo;go big or go home&rdquo; over
                  &ldquo;get it out the door.&rdquo; Never again.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-terra-400 text-lg flex-shrink-0 mt-0.5">02</span>
              <div>
                <p className="font-body text-ink-700 font-medium mb-1">$150,000 in AWS credits burned in a month</p>
                <p className="font-body text-ink-500 text-sm leading-relaxed">
                  Our fleet configuration was mismanaged. Permissions were wrong, cost notifications
                  weren&apos;t set up properly. By the time we caught it, nearly $150,000 in credits were
                  gone. A permissions and notification management failure that was entirely preventable.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-terra-400 text-lg flex-shrink-0 mt-0.5">03</span>
              <div>
                <p className="font-body text-ink-700 font-medium mb-1">Let NDAs slide with people we trusted</p>
                <p className="font-body text-ink-500 text-sm leading-relaxed">
                  Powerful, close family friends didn&apos;t sign NDAs because we trusted the
                  relationship. One of them leaked a business plan to a criminal. Trust is not a
                  substitute for process.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-terra-400 text-lg flex-shrink-0 mt-0.5">04</span>
              <div>
                <p className="font-body text-ink-700 font-medium mb-1">Chose budget legal support over reliable legal support</p>
                <p className="font-body text-ink-500 text-sm leading-relaxed">
                  Our lawyers had all our data and ghosted us right when our trademark&apos;s
                  pending status was expiring — the moment we would have otherwise achieved
                  registered status. You get what you pay for, and sometimes less.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-stone-mid">
            <p className="font-body text-ink-600 leading-relaxed">
              After all of this, I fled my failure to Sweden, to my deceased grandmother&apos;s
              house. At least my wife and I would live rent-free, I thought. I went to a factory
              floor, loaded welding machines, and broke production records. I built a Jira
              automation there too, because I can&apos;t help myself. These failures taught me
              something I wouldn&apos;t trade: the difference between building for ego and
              building for value. I&apos;m looking for the second kind now.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
