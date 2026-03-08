'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function WhySplit() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="split" className="py-24 px-6 bg-stone-warm relative overflow-hidden" ref={ref}>
      {/* Subtle gradient evoking the Adriatic */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-warm via-stone-warm to-adriatic-50 opacity-50" />

      <div className="max-w-3xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-body text-adriatic-500 font-medium text-sm uppercase tracking-wider mb-3">
            Zašto Split
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-ink-900 mb-8">
            This isn&apos;t about a job.<br />
            <span className="text-adriatic-500">It&apos;s about a life.</span>
          </h2>
        </motion.div>

        <div className="space-y-6 font-body text-ink-600 text-lg leading-relaxed">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            My wife is Bosnian. We fell in love across borders — the kind of love that makes
            you rethink where home is.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            We were on holiday while she was pregnant with our son. Our Škoda Octavia had a
            bad alternator and we came off the highway. Our Bosnian rental agency had no
            support available on a Sunday through their insurance. We thought we&apos;d miss
            our ferry to Brač. And then, within five minutes, a car pulled over asking if we
            needed help. Ten minutes after that, a mechanic — with our specific alternator —
            also stopped to ask if we needed help. Forty-five minutes later our car was fixed
            and we made the ferry. It felt like divine intervention in its simplicity.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            That&apos;s Split. That&apos;s Dalmatia. People stop. People help. The coast
            doesn&apos;t just look beautiful — it acts beautiful.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            We want our family to take root here — not in Sweden, where bureaucracy has
            become a way of life, and not in America, where an executive order has literally
            barred my wife&apos;s immigration. That&apos;s not a metaphor. It&apos;s a policy
            that closed a door and clarified everything: the life we want to build exists
            on the Dalmatian coast, in a city that still feels human, where the tech scene
            is growing but the pace of life remembers what matters.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            I&apos;m not here to collect a paycheck and leave in two years. I want value for
            my family. We want to grow old in Dalmatia. I&apos;m looking for a team that values
            what I bring — operational experience, international perspective, and the work ethic
            of someone who went from running a 20-person startup to breaking production records
            on a factory floor because the work needed doing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="pt-6"
          >
            <blockquote className="border-l-4 border-adriatic-300 pl-6 py-2">
              <p className="font-display text-xl text-ink-800 italic">
                &ldquo;I moš govorit kontra mene, i kontra cilog svita — 
                ma neću da čujen ništa, ništa kontra Splita.&rdquo;
              </p>
              <footer className="mt-3 font-body text-sm text-ink-400 not-italic">
                — Dino Dvornik
              </footer>
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="pt-4"
          >
            <div className="flex flex-wrap gap-4 text-sm text-ink-500">
              <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                EU work rights (Swedish citizenship)
              </span>
              <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                No visa or work permit required
              </span>
              <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Ready to relocate immediately
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
