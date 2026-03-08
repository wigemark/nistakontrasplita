'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16 bg-stone-warm relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231a1a2e' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="max-w-5xl mx-auto w-full relative">
        <div className="grid md:grid-cols-[1fr,auto] gap-12 md:gap-16 items-center">
          <div>
            {/* Swedish/Croatian flag dots as subtle branding */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#006AA7]" title="Swedish" />
              <span className="w-2 h-2 rounded-full bg-[#FECC00]" title="Swedish" />
              <span className="w-2 h-2 rounded-full bg-[#FF0000]" title="Croatian" />
              <span className="w-2 h-2 rounded-full bg-[#FFFFFF] border border-stone-mid" title="Croatian" />
              <span className="w-2 h-2 rounded-full bg-[#171796]" title="Croatian" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl text-ink-900 leading-[1.1] mb-6"
            >
              I built a company,<br />
              watched it break,<br />
              <span className="text-adriatic-500">and chose Split.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-body text-lg text-ink-600 max-w-xl leading-relaxed mb-8"
            >
              I&apos;m David Wigemark — a Swedish-American founder turned all-rounder.
              I ran everything except the code for a 20-person startup: Jira backlogs,
              12 ad campaigns, investor pipelines, wireframes, and go/no-go decisions.
              We were early adopters of OpenAI&apos;s API. I made mistakes I&apos;ll never
              repeat. Now I&apos;m looking for a team and a city to build something lasting.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <a
                href="#story"
                className="px-6 py-3 bg-adriatic-500 text-white font-body font-medium rounded-lg hover:bg-adriatic-600 transition-colors"
              >
                See my story
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-ink-300 text-ink-700 font-body font-medium rounded-lg hover:border-adriatic-400 hover:text-adriatic-600 transition-colors"
              >
                Get in touch
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-10 flex items-center gap-6 text-sm text-ink-400 font-body"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" /></svg>
                EU work rights (Swedish citizen)
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>
                EN · SV · FR · BS
              </span>
            </motion.div>
          </div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block"
          >
            <div className="relative w-64 lg:w-72">
              <div className="absolute -inset-4 bg-adriatic-100 rounded-2xl -rotate-3" />
              <div className="absolute -inset-4 bg-terra-100 rounded-2xl rotate-2" />
              <img
                src="/david.jpg"
                alt="David Wigemark"
                className="relative w-full rounded-xl shadow-lg object-cover aspect-[3/4]"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-5 h-8 border-2 border-ink-300 rounded-full flex justify-center pt-1"
        >
          <div className="w-1 h-2 bg-ink-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
