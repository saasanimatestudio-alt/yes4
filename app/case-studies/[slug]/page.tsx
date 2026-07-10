import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { caseStudies } from '@/lib/case-study-data';
import { Reveal } from '@/components/reveal';
import { VideoCard } from '@/components/video-card';
import { ArrowRight, ArrowLeft, Clock, BarChart3, Wrench, Calendar, Quote } from 'lucide-react';

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((cs) => cs.slug === slug);
  if (!study) return { title: 'Case Study Not Found' };
  return {
    title: `${study.client} — ${study.title} | SaaS Animate Case Study`,
    description: `How SaaS Animate helped ${study.client} create a ${study.duration} ${study.catLabel.toLowerCase()} that delivered measurable results.`,
    openGraph: {
      title: `${study.client} — ${study.title} | SaaS Animate`,
      description: `How SaaS Animate helped ${study.client} create a ${study.duration} ${study.catLabel.toLowerCase()} that delivered measurable results.`,
    },
  };
}

function parseMarkdown(text: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return <br key={i} />;
    if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
      return <h4 key={i} className="font-serif text-lg text-white mb-2 mt-6">{trimmed.replace(/\*\*/g, '')}</h4>;
    }
    if (trimmed.startsWith('**')) {
      const parts = trimmed.split('**');
      return <p key={i} className="text-fg-dim leading-relaxed mb-3">{parts.map((part, j) => j % 2 === 1 ? <strong key={j} className="text-white">{part}</strong> : part)}</p>;
    }
    return <p key={i} className="text-fg-dim leading-relaxed mb-3">{trimmed}</p>;
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((cs) => cs.slug === slug);
  if (!study) notFound();

  const currentIndex = caseStudies.findIndex((cs) => cs.slug === slug);
  const prevStudy = currentIndex < caseStudies.length - 1 ? caseStudies[currentIndex + 1] : null;
  const nextStudy = currentIndex > 0 ? caseStudies[currentIndex - 1] : null;

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-16 px-10">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm text-fg-muted hover:text-accent transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </Link>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">
                {study.catLabel}
              </span>
              <span className="text-sm text-fg-muted">{study.industry}</span>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight mb-4">
              {study.title} <span className="text-fg-muted">for {study.client}</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-xl md:text-2xl text-fg-dim leading-relaxed max-w-3xl font-serif italic mb-8">
              &ldquo;{study.heroQuote}&rdquo;
            </p>
          </Reveal>

          <Reveal delay={250}>
            <div className="flex flex-wrap gap-6 text-sm text-fg-muted">
              <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {study.duration}</span>
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {study.timeline}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Video */}
      <section className="px-10 pb-20">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <VideoCard
              videoId={study.videoId}
              title={study.title}
              subtitle={study.subtitle}
              category={study.catLabel}
            />
          </Reveal>
        </div>
      </section>

      {/* Results */}
      <section className="px-10 py-20 border-t border-border bg-bg-2">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="section-label">The Results</div>
            <h2 className="font-serif text-3xl md:text-4xl tracking-tight mb-12">
              Numbers that <em className="text-accent">speak for themselves</em>.
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {study.results.map((result, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="bg-bg border border-border rounded-2xl p-8 text-center">
                  <div className="font-serif text-3xl md:text-4xl text-accent mb-3">{result.value}</div>
                  <div className="text-sm text-fg-muted">{result.metric}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="px-10 py-20 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="section-label">The Challenge</div>
            <h2 className="font-serif text-3xl md:text-4xl tracking-tight mb-8">
              What {study.client} was <em className="text-accent">up against</em>.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="prose-custom">
              {parseMarkdown(study.challenge)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Approach */}
      <section className="px-10 py-20 border-t border-border bg-bg-2">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="section-label">Our Approach</div>
            <h2 className="font-serif text-3xl md:text-4xl tracking-tight mb-8">
              How we <em className="text-accent">tackled it</em>.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="prose-custom">
              {parseMarkdown(study.approach)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Solution */}
      <section className="px-10 py-20 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="section-label">The Solution</div>
            <h2 className="font-serif text-3xl md:text-4xl tracking-tight mb-8">
              What we <em className="text-accent">delivered</em>.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="prose-custom">
              {parseMarkdown(study.solution)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Project Details */}
      <section className="px-10 py-20 border-t border-border bg-bg-2">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-bg border border-border rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Wrench className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-serif text-xl">Services</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {study.services.map((s, i) => (
                    <span key={i} className="px-3 py-1 rounded-full text-xs font-medium bg-bg-2 border border-border text-fg-dim">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-bg border border-border rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-serif text-xl">Tools</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {study.tools.map((t, i) => (
                    <span key={i} className="px-3 py-1 rounded-full text-xs font-medium bg-bg-2 border border-border text-fg-dim">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-bg border border-border rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-serif text-xl">Timeline</h3>
                </div>
                <p className="text-fg-dim text-sm leading-relaxed">{study.timeline}</p>
                <p className="text-fg-muted text-xs mt-2">{study.duration} final deliverable</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonial */}
      <section className="px-10 py-20 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <Quote className="w-10 h-10 text-accent/30 mx-auto mb-6" />
            <blockquote className="font-serif text-2xl md:text-3xl leading-relaxed text-white mb-8">
              &ldquo;{study.testimonial.quote}&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-[#0a0a0a] font-semibold">
                {study.testimonial.initials}
              </div>
              <div className="text-left">
                <div className="font-medium text-white">{study.testimonial.name}</div>
                <div className="text-sm text-fg-muted">{study.testimonial.role}</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Navigation */}
      <section className="px-10 py-12 border-t border-border bg-bg-2">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-between items-center gap-4">
          {prevStudy ? (
            <Link href={`/case-studies/${prevStudy.slug}`} className="flex items-center gap-2 text-fg-dim hover:text-accent transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">{prevStudy.client} — {prevStudy.title}</span>
            </Link>
          ) : <div />}
          {nextStudy ? (
            <Link href={`/case-studies/${nextStudy.slug}`} className="flex items-center gap-2 text-fg-dim hover:text-accent transition-colors">
              <span className="text-sm">{nextStudy.client} — {nextStudy.title}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : <div />}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-10 text-center relative overflow-hidden border-t border-border">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(184,255,62,0.08),transparent_60%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative">
          <Reveal>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight tracking-tight mb-6">
              Want results like <em className="text-accent">these</em>?
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-fg-dim text-lg mb-10">
              Book a free 30-minute strategy call. We&apos;ll scope your project and send a proposal within 24 hours.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="flex justify-center gap-4">
              <Link href="/booking" className="btn btn-primary">
                Book a Call <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
              <Link href="/portfolio" className="btn btn-ghost">
                See All Work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}