'use client'

import Hero from '@/components/Hero'
import Timeline from '@/components/Timeline'
import CaseStudy from '@/components/CaseStudy'
import Skills from '@/components/Skills'
import WhySplit from '@/components/WhySplit'
import Contact from '@/components/Contact'
import Nav from '@/components/Nav'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Timeline />
      <CaseStudy />
      <Skills />
      <WhySplit />
      <Contact />
      <footer className="py-8 text-center text-ink-400 text-sm font-body bg-stone-warm border-t border-stone-mid">
        <p>Ništa kontra Splita — David Wigemark © 2026</p>
        <p className="mt-1 text-xs text-ink-300">
          Named after the <a href="https://open.spotify.com/track/7sljcRHaxUQXnjl4CDOPXA" target="_blank" rel="noopener" className="underline hover:text-adriatic-500 transition-colors">Dino Dvornik classic</a>. Built with Next.js, deployed on Vercel.
        </p>
      </footer>
    </main>
  )
}
