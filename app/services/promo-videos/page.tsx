import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/reveal';
import { ArrowRight, Clock, CheckCircle, Target, Zap, Play } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Promo Videos | SaaS Animate',
  description: 'High-impact SaaS promo videos crafted for paid social, display ads, and landing pages. Short-form 6, 15, and 30-second animated cuts designed to stop the scroll and drive conversions.',
  keywords: 'SaaS promo video, software promotional video, paid social video ads, display ad animation, landing page video, short-form SaaS video, product promo animation, startup promo video, B2B promotional video, tech marketing video',
  alternates: {
    canonical: 'https://saasanimate.com/services/promo-videos',
  },
};

const benefits = [
  {
    icon: Zap,
    title: 'Optimized for Every Platform',
    description: "Each promo video is delivered in platform-native formats and aspect ratios. Whether it's a 1:1 square for Instagram, 9:16 for Stories and TikTok, or 16:9 for LinkedIn and YouTube, we ensure your content looks native and performs flawlessly wherever your audience scrolls.",
  },
  {
    icon: Clock,
    title: '6, 15, and 30-Second Cuts',
    description: "Attention spans are shrinking, and your first frame is your only chance. We deliver multiple duration variants from a single production, so you can test, iterate, and scale across ad networks without paying for separate video projects. Every second is engineered to hold attention and drive action.",
  },
  {
    icon: Target,
    title: 'Performance-Driven Creative',
    description: "Our promo videos are not just visually striking—they are built with conversion psychology baked into every frame. From the hook in the first 2 seconds to the CTA at the close, we structure each video to maximize click-through rates, reduce cost per acquisition, and deliver measurable return on ad spend.",
  },
];

const process = [
  {
    num: '01',
    title: 'Audience & Offer Mapping',
    description: 'We begin by understanding your target audience segments, ad platform strategy, and the specific offers or messages each promo will support. This ensures every video we produce is aligned with a clear campaign objective and speaks directly to the right viewers at the right stage of the funnel.',
  },
  {
    num: '02',
    title: 'Hook-First Scripting',
    description: 'Our copywriters craft scripts built around a powerful opening hook—the single most important element of any promo. We write for scroll-stopping impact, using benefit-led language, urgency cues, and concise storytelling that communicates value within the first 3 seconds.',
  },
  {
    num: '03',
    title: 'Animation & Format Production',
    description: 'Our motion design team produces polished animations across all required formats simultaneously. Square, vertical, and horizontal cuts are crafted from the same visual language, maintaining brand consistency while optimizing composition for each platform and placement.',
  },
  {
    num: '04',
    title: 'Delivery & Iteration',
    description: 'Receive your complete package of ready-to-upload video files with platform-specific specs. We provide thumbnail recommendations, caption copy, and guidance on A/B testing strategies. Need a tweak after launch? We include revision rounds to keep your ads performing at their peak.',
  },
];

const useCases = [
  {
    title: 'Paid Social Campaigns',
    description: 'Fuel your Meta, LinkedIn, and X ad campaigns with scroll-stopping animated content. Promo videos consistently outperform static images, delivering higher engagement rates and lower cost per click across all major social platforms.',
  },
  {
    title: 'Display & Programmatic Ads',
    description: 'Capture attention in banner and native ad placements with motion. Animated promos stand out in crowded feeds and sidebars, increasing viewability scores and driving qualified traffic directly to your landing pages.',
  },
  {
    title: 'Landing Page Hero Videos',
    description: 'Reduce bounce rates and increase time on page with a compelling promo above the fold. A well-crafted animated video communicates your value proposition in seconds, giving visitors an immediate reason to explore further.',
  },
  {
    title: 'Product Launch Announcements',
    description: 'Make your next feature release or product launch impossible to ignore. Short, punchy promo videos generate buzz on social channels, drive event registrations, and create shareable moments that amplify your launch reach organically.',
  },
  {
    title: 'Retargeting & Remarketing',
    description: 'Win back visitors who didn&apos;t convert with tailored retargeting promos. Different messages for different audience segments—whether addressing objections, highlighting social proof, or offering incentives to return.',
  },
  {
    title: 'Email Marketing Embeds',
    description: 'Boost email open rates and click-through rates by embedding animated GIF previews or linked video thumbnails. Promo videos in email campaigns can increase engagement by up to 300% compared to text-only content.',
  },
];

const stats = [
  { value: '49%', label: 'Faster Revenue Growth' },
  { value: '86%', label: 'Higher Ad Engagement' },
  { value: '3.2x', label: 'More Click-Throughs' },
  { value: '72%', label: 'Better Brand Recall' },
];

export default function PromoVideosPage() {
  return (
    <>
      <section className="pt-40 pb-28 px-10">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="section-label">SaaS Promo Videos</div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight max-w-5xl mb-8">
              Scroll-stopping content that <em className="text-accent">converts</em>.
            </h1>
            <p className="text-fg-dim text-lg max-w-3xl leading-relaxed">
              Short-form animated videos designed for paid social, display ads, and landing pages. 
              We deliver 6-second, 15-second, and 30-second cuts that grab attention in the first frame, 
              communicate value instantly, and drive qualified traffic to your funnels. 
              Every promo video is purpose-built for the platform where it lives.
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
              Why invest in professional <em className="text-accent">promo videos</em>?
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
              Where promo videos <em className="text-accent">drive results</em>.
            </h2>
            <p className="text-fg-dim text-lg max-w-3xl mb-16">
              From top-of-funnel awareness campaigns to bottom-of-funnel retargeting, 
              our promo videos are built to perform across every stage of the buyer journey 
              and every platform your customers use.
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
              Ready to create promo videos that <em className="text-accent">actually perform</em>?
            </h2>
            <p className="text-fg-dim text-lg max-w-3xl mb-12">
              Whether you're scaling a paid social campaign, launching a new feature, or refreshing 
              your landing page creative, our promo videos help SaaS companies capture attention 
              and convert it into pipeline. Let's talk about what you're running next.
            </p>
          </Reveal>

          <div className="flex flex-col sm:flex-row gap-4">
            <Reveal delay={100}>
              <Link href="/booking" className="btn btn-primary">
                Book a Strategy Call <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Reveal>
            <Reveal delay={200}>
              <Link href="/portfolio" className="btn btn-secondary">
                View Promo Portfolio
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal delay={300}>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-white mb-1">Multi-Format Delivery</h4>
                  <p className="text-fg-dim text-sm">Every project includes square, vertical, and horizontal cuts ready for every platform.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={400}>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-white mb-1">Ad-Native Creative</h4>
                  <p className="text-fg-dim text-sm">Built to perform in ad environments, not just look good in a portfolio.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={500}>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-white mb-1">2-3 Week Turnaround</h4>
                  <p className="text-fg-dim text-sm">Launch-ready promo videos fast, so your campaigns never wait on creative.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}