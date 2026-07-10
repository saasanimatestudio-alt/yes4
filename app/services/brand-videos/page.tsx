import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/reveal';
import { ArrowRight, Heart, Sparkles, Eye, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Brand Videos | SaaS Animate',
  description: 'Professional SaaS brand videos that capture your company\'s soul. We create manifesto films, culture pieces, origin stories, and company story videos that build emotional connection and trust with your audience.',
  keywords: 'SaaS brand video, company story video, brand manifesto film, culture video production, SaaS origin story, corporate brand video, tech company video, startup brand film, SaaS culture video, brand identity video',
  alternates: {
    canonical: 'https://saasanimate.com/services/brand-videos',
  },
};

const benefits = [
  {
    icon: Heart,
    title: 'Emotional Resonance',
    description: "Logic makes people think. Emotion makes people act. Our brand videos tap into the feelings behind your mission—purpose, ambition, care—creating an authentic bond that distinguishes your SaaS company from every competitor in a crowded market.",
  },
  {
    icon: Eye,
    title: 'Visual Identity Amplifier',
    description: "A brand video is the purest expression of your visual identity in motion. We translate your brand guidelines into living, breathing animation that reinforces recognition across every touchpoint—from your homepage to conference stages and social feeds.",
  },
  {
    icon: Sparkles,
    title: 'Cultural Magnet',
    description: "Top SaaS talent chooses companies with a compelling story. A powerful brand video serves as a cultural beacon that attracts not just customers but the engineers, designers, and leaders who will propel your company forward.",
  },
];

const process = [
  {
    num: '01',
    title: 'Brand Deep Dive',
    description: 'We immerse ourselves in your company. Founders, leadership, and team members share their vision, values, and the moments that define your culture. We study your brand voice, visual identity, competitive positioning, and the emotional territory your brand owns.',
  },
  {
    num: '02',
    title: 'Narrative Architecture',
    description: 'Great brand videos are not informational—they are transformational. Our writers craft a narrative arc that takes viewers on a journey: from the world before your company to the world you are building. Every word is chosen to evoke feeling and conviction.',
  },
  {
    num: '03',
    title: 'Art Direction & Production',
    description: 'Our motion designers develop a bespoke visual language for your brand video—custom color palettes, illustration styles, and animation techniques that feel unmistakably yours. We produce, animate, and score the film with cinematic attention to detail.',
  },
  {
    num: '04',
    title: 'Deliver & Deploy',
    description: 'You receive a master film plus optimized cuts for every channel: a 90-second hero version, 60-second and 30-second social cuts, and a 15-second teaser. We provide placement guidance for your website, LinkedIn, YouTube, and investor presentations.',
  },
];

const useCases = [
  {
    title: 'Brand Manifesto Film',
    description: 'A bold declaration of what your company believes and where it is headed. Manifesto films are ideal for homepage heroes, conference openers, and moments when you need to make a powerful statement about your SaaS company\'s mission and vision.',
  },
  {
    title: 'Company Origin Story',
    description: 'Every great SaaS company started with a problem and a conviction. Origin story videos chronicle your founding journey—the insight, the struggle, the breakthrough—humanizing your brand and building credibility with prospects, partners, and investors alike.',
  },
  {
    title: 'Culture & Team Video',
    description: 'Show the world who builds your product and why they love doing it. Culture videos feature real team members, authentic moments, and the energy of your workplace. They are essential for employer branding and building trust with potential customers.',
  },
  {
    title: 'Investor Relations Film',
    description: 'Communicate traction, vision, and market opportunity in a format that commands attention. A polished brand video for investors demonstrates professionalism, scale ambition, and the narrative discipline that VCs and board members value in leadership teams.',
  },
  {
    title: 'Conference & Event Opener',
    description: 'Set the tone for your annual summit, product launch event, or team offsite. Event opener videos unify your audience around a shared narrative and create an emotional high point that energizes attendees and reinforces community belonging.',
  },
  {
    title: 'Social Media Brand Film',
    description: 'Short-form brand content designed for LinkedIn, Instagram, and Twitter that captures attention in the first three seconds. These films distill your brand essence into punchy, scroll-stopping formats that extend your reach and drive engagement.',
  },
];

const stats = [
  { value: '54%', label: 'Higher Brand Recall' },
  { value: '4.3x', label: 'More Engagement' },
  { value: '82%', label: 'Stronger Brand Trust' },
  { value: '3.1x', label: 'More Shares' },
];

export default function BrandVideosPage() {
  return (
    <>
      <section className="pt-40 pb-28 px-10">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="section-label">SaaS Brand Videos</div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight max-w-5xl mb-8">
              The soul of your <em className="text-accent">brand</em>, told in motion.
            </h1>
            <p className="text-fg-dim text-lg max-w-3xl leading-relaxed">
              Brand videos are more than marketing assets—they are the emotional core of your company&apos;s 
              public identity. We craft manifesto films, culture pieces, origin stories, and company story 
              videos that transform your SaaS brand from a logo into a living, breathing entity that people 
              remember, trust, and advocate for.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((stat, i) => (
              <Reveal key={i} delay={i * 50}>
                <div className="text-center p-6 bg-bg-2 rounded-xl border border-border">
                  <div className="text-accent font-serif text-3xl md:text-4xl mb-2">{stat.value}</div>
                  <div className="text-fg-muted text-sm">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 px-10 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight max-w-4xl mb-16">
              Why invest in professional <em className="text-accent">brand videos</em>?
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="service-card h-full">
                  <div className="w-14 h-14 rounded-xl bg-accent-soft flex items-center justify-center mb-7 text-accent">
                    <benefit.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl tracking-tight mb-4">{benefit.title}</h3>
                  <p className="text-fg-dim text-base leading-relaxed">{benefit.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 px-10 border-t border-border bg-bg-2">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight max-w-4xl mb-6">
              Where brand videos <em className="text-accent">drive results</em>.
            </h2>
            <p className="text-fg-dim text-lg max-w-3xl mb-16">
              From homepage heroes to investor decks, our brand videos create emotional 
              impact at every critical touchpoint in your company&apos;s growth journey.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((useCase, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="p-8 bg-bg rounded-xl border border-border hover:border-accent/50 transition-colors">
                  <h3 className="font-serif text-xl mb-3">{useCase.title}</h3>
                  <p className="text-fg-dim text-sm leading-relaxed">{useCase.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 px-10 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight max-w-4xl mb-20">
              Our <em className="text-accent">proven process</em>.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-border">
            {process.map((step, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className={`process-step ${i < 3 ? 'lg:border-r' : ''} ${i >= 2 ? 'border-b md:border-b-0 lg:border-b-0' : ''}`}>
                  <div className="text-accent text-sm font-medium mb-6 tracking-wide">{step.num}</div>
                  <h3 className="font-serif text-2xl mb-4 leading-tight">{step.title}</h3>
                  <p className="text-fg-dim text-sm leading-relaxed">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 px-10 border-t border-border bg-bg-2">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight max-w-4xl mb-8">
              Ready to bring your <em className="text-accent">brand story</em> to life?
            </h2>
            <p className="text-fg-dim text-lg max-w-3xl mb-12">
              Whether you are a Series A startup defining your identity or an enterprise SaaS company 
              refreshing your narrative, our brand video team will craft a film that captures the 
              essence of who you are and where you are going.
            </p>
          </Reveal>

          <div className="flex flex-col sm:flex-row gap-4">
            <Reveal delay={100}>
              <Link href="/booking" className="btn btn-primary">
                Book a Strategy Call <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Reveal>
            <Reveal delay={200}>
              <Link href="/portfolio" className="btn btn-ghost">
                View Brand Video Portfolio
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal delay={300}>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-white mb-1">SaaS-Native Storytelling</h4>
                  <p className="text-fg-dim text-sm">We understand the SaaS landscape, which means we speak your audience&apos;s language fluently and authentically.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={400}>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-white mb-1">Cinematic Quality</h4>
                  <p className="text-fg-dim text-sm">Every brand film is produced with the craft and attention of a studio production—no templates, no shortcuts.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={500}>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-white mb-1">Multi-Format Delivery</h4>
                  <p className="text-fg-dim text-sm">Master film plus social cuts, event versions, and teaser formats—ready for every channel and occasion.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}