export interface CaseStudy {
  slug: string;
  videoId: string;
  client: string;
  industry: string;
  category: string;
  catLabel: string;
  title: string;
  subtitle: string;
  duration: string;
  thumbnail: string;
  heroQuote: string;
  challenge: string;
  approach: string;
  solution: string;
  results: { metric: string; value: string }[];
  testimonial: { quote: string; name: string; role: string; initials: string };
  services: string[];
  tools: string[];
  timeline: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'northwind-saas-explainer',
    videoId: 'IawDTvGuWo4',
    client: 'Northwind Analytics',
    industry: 'B2B SaaS — Data Analytics',
    category: 'explainer',
    catLabel: 'SaaS Explainer',
    title: 'SaaS Explainer Video',
    subtitle: 'Product Launch',
    duration: '90 seconds',
    thumbnail: '/images/case-studies/northwind-thumb.jpg',
    heroQuote: 'We needed to explain a complex product in under 90 seconds — and make it feel effortless.',
    challenge: `Northwind Analytics had built a powerful but complex data platform. Their homepage featured 2,400 words of copy and a 12-minute product walkthrough video. Neither was converting.

Their sales team reported that prospects would book demos but arrive without understanding the core value proposition. The qualification calls took 20 minutes longer than they should have because reps were re-explaining the basics every time.

The marketing team had tried three different agencies before us. Each delivered a generic "what we do" video that felt like an animated brochure — technically correct, but emotionally flat. Bounce rate on the homepage was 73%, and the average time on page was just 11 seconds.

Northwind needed a video that could do the heavy lifting of their homepage copy in a format people actually wanted to watch. It had to work for their primary audience — VP-level decision-makers at mid-market companies — who have zero patience for fluff.`,
    approach: `We started with a deep-dive discovery session with Northwind's CEO, Head of Product, and VP Marketing. The goal wasn't to understand what the product does — we can read a product page for that. We wanted to understand why it matters.

Through that session, we identified the core narrative tension: data teams are drowning in dashboards, and business leaders can't get the answers they need fast enough. Northwind collapses that gap. That insight became the emotional backbone of the script.

We wrote three script drafts. The first was too feature-heavy. The second was too abstract. The third hit the sweet spot — opening with a visceral problem statement, building to the "aha moment" of Northwind's approach, and closing with a single, clear CTA.

The visual direction was inspired by editorial illustration — clean, geometric, with a limited color palette pulled directly from Northwind's brand. We avoided the typical SaaS animation trap of floating UI mockups and generic isometric illustrations.`,
    solution: `The final 90-second video follows a four-act structure:

**Act 1 — The Problem (0–15s):** We open on a data dashboard overload. Metrics, charts, and notifications fill the screen chaotically. The message is immediate: "Your data is everywhere. Your answers are nowhere."

**Act 2 — The Shift (15–40s):** We introduce Northwind's approach — unified intelligence. Instead of showing features, we show outcomes. A frustrated executive becomes a confident decision-maker through visual metaphors of clarity and speed.

**Act 3 — The Proof (40–75s):** Social proof layer — client logos, a single powerful metric ("3× faster decisions"), and a quick visual walkthrough of how the platform actually works. This is where we show the product, but only enough to build trust, not to teach.

**Act 4 — The CTA (75–90s):** A single, bold call to action. "See it for yourself." No filler, no hedging.

The animation style uses a custom illustration system built specifically for Northwind. Every visual element — from data visualizations to UI components — was hand-crafted to match their design language. No stock assets, no templates.`,
    results: [
      { metric: 'Homepage Conversion Rate', value: '+41%' },
      { metric: 'Average Time on Page', value: '11s → 3:24' },
      { metric: 'Demo Booking Rate', value: '+67%' },
      { metric: 'Sales Qualification Time', value: '−20 min/call' },
    ],
    testimonial: {
      quote: "SaaS Animate didn't just make us a video — they gave us the definitive story of our product. Homepage conversion jumped 41% in the first month.",
      name: 'Sarah Chen',
      role: 'VP Marketing, Northwind Analytics',
      initials: 'SC',
    },
    services: ['Explainer Video', 'Script Writing', 'Storyboarding', 'Illustration Design', 'Animation', 'Sound Design'],
    tools: ['After Effects', 'Illustrator', 'Premiere Pro', 'Custom Illustration'],
    timeline: '3 weeks from kickoff to final delivery',
  },
  {
    slug: 'lattice-product-demo',
    videoId: '4SDvXMt7P5c',
    client: 'Lattice HR',
    industry: 'B2B SaaS — HR Platform',
    category: 'demo',
    catLabel: 'Product Demo',
    title: 'Product Demo Video',
    subtitle: 'Feature Showcase',
    duration: '2:30',
    thumbnail: '/images/case-studies/lattice-thumb.jpg',
    heroQuote: 'Our product demo was putting people to sleep. We needed something that felt like a film, not a tutorial.',
    challenge: `Lattice HR is a comprehensive people management platform used by over 5,000 companies. Their existing demo video was a 15-minute screen recording with a voiceover that sounded like it was reading from a manual. Completion rate was 8%.

The product marketing team knew they needed something better, but they faced a specific challenge: Lattice has 14 core product modules, and each prospect cares about different ones. A linear demo couldn't serve all audiences.

They also had a brand problem. Competitors were producing sleek, high-production-value videos. Lattice's demo looked like it was made in 2019 — because it was. The visual gap was costing them credibility with enterprise buyers who judge vendor maturity by presentation quality.

The goal was a single hero demo that could serve as the centerpiece of their marketing, while also being cut into shorter, module-specific versions for paid social and email campaigns.`,
    approach: `We took a fundamentally different approach to the demo format. Instead of walking through features sequentially, we structured the video around user stories.

First, we interviewed 12 Lattice customers to understand the moments that matter most. The themes that emerged were consistent: performance reviews that actually drive growth, goals that connect to business outcomes, and engagement data that predicts turnover before it happens.

Those three themes became the backbone of the video. Each section opens with a real-world scenario, shows how Lattice addresses it, and closes with a tangible outcome.

For the visual approach, we used a hybrid technique: real UI capture enhanced with motion graphics overlays. This gives the authenticity of a real product walkthrough but the polish and energy of a produced video. Every UI element was carefully composed — we didn't just record the screen, we directed it.

The pacing was critical. We used a technique we call "breathing rhythm" — 15 seconds of narrative, 10 seconds of product demonstration, 5 seconds of outcome visualization. This rhythm keeps viewers engaged because it constantly shifts between story and proof.`,
    solution: `The 2:30 hero demo is structured as a three-chapter film:

**Chapter 1 — Performance That Drives Growth (0–50s):**
We follow a fictional manager, "Alex," who's struggling to run effective performance reviews. Through motion-enhanced UI, we show Alex discovering Lattice's review cycle feature, setting up a 360 review in real-time, and watching her team's engagement scores rise. The section ends with a data callout: "Teams using Lattice see 24% higher employee engagement."

**Chapter 2 — Goals That Connect (50–110s):**
The camera shifts to a different scenario — a company aligning individual goals to OKRs. We show the goal cascade feature, the real-time progress tracking, and the automated check-in reminders. The visual language shifts slightly to emphasize connection and alignment — nodes connecting, progress bars syncing, dashboards unifying.

**Chapter 3 — Data That Predicts (110–140s):**
The final chapter focuses on Lattice's engagement analytics. We show the heatmap view, the eNPS tracking, and the turnover risk dashboard. This is the most data-heavy section, so we used animated data visualizations overlaid on the real UI to make the numbers feel alive.

**Outro (140–150s):**
A clean, confident CTA with Lattice's logo and "Request a personalized demo."

The video was also cut into three 45-second standalone clips and six 15-second social cuts, each with its own opening hook optimized for silent autoplay.`,
    results: [
      { metric: 'Video Completion Rate', value: '8% → 62%' },
      { metric: 'Demo Requests from Video Page', value: '+89%' },
      { metric: 'Sales Cycle Length', value: '−14 days' },
      { metric: 'Social Cuts CTR', value: '3.2× industry avg',
      },
    ],
    testimonial: {
      quote: "The best video agency we've ever worked with. They just get SaaS. Our demo went from our weakest asset to our strongest in three weeks.",
      name: 'Marcus Webb',
      role: 'Founder, Lattice HR',
      initials: 'MW',
    },
    services: ['Demo Video', 'Product Capture', 'Motion Design', 'Video Editing', 'Social Cuts', 'Sound Design'],
    tools: ['After Effects', 'Premiere Pro', 'Screen Capture', 'Motion Graphics'],
    timeline: '4 weeks from kickoff to final delivery',
  },
  {
    slug: 'forma-ux-ui-animation',
    videoId: 'A9qRIhEcZIY',
    client: 'Forma Design',
    industry: 'B2B SaaS — Design Tool',
    category: 'uxui',
    catLabel: 'UX/UI Video',
    title: 'UX/UI Animation',
    subtitle: 'Interface Design',
    duration: '60 seconds',
    thumbnail: '/images/case-studies/forma-thumb.jpg',
    heroQuote: 'We needed our interface to look as good in motion as it does in Figma.',
    challenge: `Forma is a next-generation design tool built for design systems at scale. Their static screenshots looked stunning, but their existing video content — recorded screen captures with mouse movements — failed to convey the fluidity and intelligence of their product.

The company was preparing for a Series B fundraise and needed a hero video for their pitch deck and website redesign. Investors were increasingly asking, "Why can't I just use Figma?" Forma needed a video that answered that question without saying a single word.

The design team had spent months perfecting micro-interactions, transition states, and animation curves within the product. But none of that polish came through in standard screen recordings. They needed someone who could capture the feel of using Forma, not just the features.

The challenge was technical as well as creative: Forma's canvas is GPU-intensive, and standard screen capture tools introduced stuttering and frame drops. We needed to build a custom capture pipeline that could record 60fps UI animations without any performance degradation.`,
    approach: `We approached this as a product visualization project, not a typical demo video. The goal was to create a 60-second piece that felt like a choreographed performance of the Forma interface.

First, we spent a full day with Forma's lead designer walking through every interaction, every transition, and every micro-animation in the product. We catalogued over 40 unique motion behaviors — from the way objects snap to grids, to the subtle spring physics in the drag handles.

From that catalogue, we selected the 12 most visually impressive interactions and scripted a "journey" through the product that showcased them in sequence. The flow was designed to feel organic — like watching an expert designer use the tool at full speed.

For the capture pipeline, we used a high-FPS recording setup with hardware acceleration, capturing at 4K/60fps. We then enhanced the raw captures in post-production with subtle zoom movements, speed ramps, and depth-of-field effects that make the UI feel three-dimensional.

The color grading was critical. We applied a slight desaturation to the background UI and boosted the saturation of interactive elements, creating a natural focus guide that draws the eye to exactly where we want it.`,
    solution: `The 60-second video is a single, continuous flow through Forma's interface:

**Opening (0–10s):** A blank canvas. An element appears with a satisfying spring animation. The camera slowly pushes in as the interface builds around it — toolbars, panels, layers. The message: "This is a workspace designed for serious work."

**Build Sequence (10–30s):** Rapid-fire design actions — creating components, applying design tokens, resizing with smart constraints. Each action has a visual payoff: the component library populates in real-time, design tokens cascade across the system, and responsive variants generate automatically.

**System Showcase (30–45s):** The pace slows. We show the design system view — a bird's-eye look at how components relate to each other. Animated connection lines, dependency maps, and version history. This is the "aha" moment for investors: this isn't just a design tool, it's a system intelligence layer.

**Collaboration (45–55s):** A second cursor appears. Two designers work simultaneously on the same file. Real-time collaboration with conflict resolution, branching, and commenting. The message: "Built for teams, not solo designers."

**Close (55–60s):** The full design system at rest. Clean, organized, beautiful. The Forma logo appears with a single tagline: "Design systems, delivered."

Every frame was color-graded to match Forma's brand. Every transition was custom-animated — no default easing curves. The result feels less like a product demo and more like a product film.`,
    results: [
      { metric: 'Series B Raised', value: '$42M' },
      { metric: 'Pitch Deck Video View Rate', value: '94%' },
      { metric: 'Website Dwell Time', value: '+156%' },
      { metric: 'Designer Signups (Launch Week)', value: '+340%' },
    ],
    testimonial: {
      quote: "From script to final cut, the process was flawless. They understood our product faster than our sales team.",
      name: 'David Park',
      role: 'Head of Growth, Forma Design',
      initials: 'DP',
    },
    services: ['UX/UI Video', 'Product Capture', 'Color Grading', 'Motion Enhancement', 'Sound Design'],
    tools: ['After Effects', 'Premiere Pro', 'Custom Capture Pipeline', 'DaVinci Resolve'],
    timeline: '2.5 weeks from kickoff to final delivery',
  },
  {
    slug: 'pulse-brand-launch-film',
    videoId: 'BGqK-Yioarw',
    client: 'Pulse DevOps',
    industry: 'B2B SaaS — DevOps Platform',
    category: 'launch',
    catLabel: 'Launch Video',
    title: 'Brand Launch Film',
    subtitle: 'Campaign Launch',
    duration: '1:15',
    thumbnail: '/images/case-studies/pulse-thumb.jpg',
    heroQuote: 'We were launching on Product Hunt and needed a video that would make people stop scrolling.',
    challenge: `Pulse was preparing for their public launch on Product Hunt. They had 6 months of runway left and this launch needed to work. The founders had seen competitors launch with mediocre videos and get buried. They wanted something that would dominate the day.

The challenge was multifaceted. Product Hunt audiences are sophisticated — they've seen hundreds of launch videos and can spot a template from a mile away. A generic explainer wouldn't cut it. Pulse needed a video that felt native to the Product Hunt audience: technical, authentic, and visually impressive.

Pulse's product is a real-time DevOps monitoring platform. The core value proposition — "see your entire infrastructure in real-time" — is inherently visual. But the existing screen recordings looked like noise. Dashboards flickering, logs scrolling, metrics updating. It was technically accurate but completely incomprehensible to anyone who wasn't already a DevOps engineer.

The founders also wanted the video to serve double duty: as the Product Hunt launch asset AND as the hero video on their new website. It needed to work with and without sound, at 16:9 and 1:1 crop, and as a 30-second cutdown for Twitter and LinkedIn.`,
    approach: `We knew this video needed to feel like an event, not an ad. We drew inspiration from Apple product launches and Tesla reveal videos — the idea that the product itself is the star, and our job is to present it with maximum dramatic impact.

The creative direction was built around a single concept: "The Pulse of Your Infrastructure." Every visual element would reinforce the idea of a heartbeat — a living, breathing system that Pulse makes visible.

For the visual language, we developed a custom motion system around Pulse's brand colors. We used a technique called "data choreography" — taking real monitoring data (anonymized) and animating it as if it were a visual instrument. Server pings became rhythmic pulses. Error rates became tension curves. Deploy events became crescendos.

The sound design was equally important. We commissioned a custom score that blended electronic music with data sonification — the sound of servers breathing, requests flowing, and systems recovering. The audio alone tells the story.

We prepped three deliverables: a 1:15 hero film, a 0:45 Product Hunt optimized version, and six social cuts (three horizontal, three vertical) each with a different hook.`,
    solution: `The 1:15 brand launch film follows a cinematic three-act structure:

**Act 1 — The Invisible Problem (0–20s):**
The video opens in darkness. A single data point appears — a server response time. Then another. Then hundreds. They form a landscape of metrics that's visually stunning but completely overwhelming. The message: "Your infrastructure is alive, and you can't see it."

The visual approach here was inspired by data art. We used generative techniques to turn real infrastructure data into flowing, organic shapes — waves of green and amber that feel more like a nature documentary than a tech demo.

**Act 2 — The Pulse Moment (20–55s):**
A single pulse of light cuts through the chaos. This is the Pulse moment — literally and figuratively. The data landscape transforms. Chaotic metrics organize into clear dashboards. Alerts become actionable. The viewer experiences the product's value through visual storytelling.

This section features real UI elements from Pulse, but presented cinematically. Dashboard panels slide in with physics-based animations. Alert notifications cascade with purpose. The real-time updating feels alive, not overwhelming.

**Act 3 — The Rallying Cry (55–75s):**
The pace accelerates. Quick cuts between features: incident management, deployment tracking, team collaboration. Each cut is exactly 2 seconds — fast enough to create energy, slow enough to register.

The video closes on a single frame: the Pulse logo over a calm, organized dashboard. The tagline appears: "See everything. Miss nothing." A final pulse of the brand color, and cut to black.

The Product Hunt version follows the same structure but cuts the opening act shorter and front-loads the product reveal. The social cuts each focus on a single feature with a hook optimized for silent viewing.`,
    results: [
      { metric: 'Product Hunt Ranking', value: '#1 Product of the Day' },
      { metric: 'Launch Day Visitors', value: '12,400' },
      { metric: 'Upvotes', value: '1,847' },
      { metric: 'Waitlist Signups (Launch Week)', value: '4,200+' },
    ],
    testimonial: {
      quote: "Our Product Hunt launch video got 1,847 upvotes. SaaS Animate made it feel like a real event.",
      name: 'Priya Raman',
      role: 'Co-founder, Pulse DevOps',
      initials: 'PR',
    },
    services: ['Launch Video', 'Creative Direction', 'Custom Motion System', 'Sound Design', 'Social Cuts', 'Product Hunt Strategy'],
    tools: ['After Effects', 'Cinema 4D', 'Premiere Pro', 'Custom Data Visualization'],
    timeline: '3.5 weeks from kickoff to final delivery',
  },
  {
    slug: 'stackline-brand-story',
    videoId: 'L8eXTx2C-J0',
    client: 'Stackline',
    industry: 'B2B SaaS — E-commerce Intelligence',
    category: 'brand',
    catLabel: 'Brand Film',
    title: 'Brand Story Video',
    subtitle: 'Company Culture',
    duration: '2:00',
    thumbnail: '/images/case-studies/stackline-thumb.jpg',
    heroQuote: 'We didn\'t want a corporate video. We wanted something that made people feel what it\'s like to work here.',
    challenge: `Stackline is a 300-person e-commerce intelligence company that had grown rapidly through Series C. As the company scaled, leadership noticed something concerning: the culture that drove their early success was getting diluted. New hires didn't feel the same sense of mission that the founding team had.

The CEO wanted a brand story video — not for customers, but for their team. The goal was internal alignment: a piece that would make every employee, from the newest intern to the most senior VP, feel connected to the same story.

But this wasn't a typical "about us" project. The CEO explicitly said, "No talking heads. No office footage. No stock music. I want something that makes people cry — in a good way."

The challenge was creating an emotional brand film for a B2B SaaS company without any of the traditional corporate video tropes. It needed to feel authentic, human, and deeply personal while still being unmistakably Stackline.

There was also a practical consideration: the video would be shown at their all-hands meeting, embedded in their careers page, and used in recruiter outreach. It needed to work in a crowded conference room, on a laptop screen, and on a phone.`,
    approach: `We started with a "story mining" workshop. Instead of asking about company milestones and product features, we asked a different set of questions: "What moment made you realize this company was special?" "What's the hardest conversation you've had with a customer?" "If Stackline were a person, what would they say to a struggling e-commerce brand?"

The answers revealed a consistent theme: Stackline exists because e-commerce brands are flying blind. They have data everywhere and insights nowhere. Every person at Stackline — regardless of their role — is driven by the desire to give brands the clarity they need to thrive.

That insight became the emotional core of the video: "We help brands see what others can't."

For the visual approach, we took an unusual direction. Instead of showing the product, we showed the people and the problem. The video is entirely animation — no live footage — but the animation style is warm, textured, and hand-crafted. Think: a graphic novel meets a Pixar short, rendered in Stackline's brand palette.

We developed a visual metaphor system: brands navigating fog, data scattered like puzzle pieces, and finally — clarity. The fog lifts. The pieces connect. The brand can see. This metaphor runs through the entire video and creates an emotional arc that doesn't require a single word of voiceover.`,
    solution: `The 2:00 brand film is a wordless narrative told entirely through animation, music, and typography:

**Opening — The Fog (0–30s):**
We meet a fictional e-commerce brand owner — rendered as a simplified, warm illustration. She's surrounded by screens, spreadsheets, and conflicting data. The visual style is intentionally cluttered and overwhelming. Colors are muted. The animation is anxious — quick cuts, shaking elements, overlapping text.

A custom ambient score builds tension. There are no words, but the feeling is universal: "I have too much information and not enough understanding."

**Middle — The Turning Point (30–80s):**
A single light appears — the Stackline brand color. It's subtle at first, almost imperceptible. But as the brand owner interacts with it, the fog begins to lift. Data points that were chaotic start to organize. Competitor pricing that was opaque becomes clear. Market trends that were invisible emerge.

The animation style shifts here — from frantic to fluid. The color palette warms up. The score transitions from ambient tension to hopeful melody. The visual metaphor is clear: Stackline brings clarity.

**Climax — The Team (80–105s):**
We pull back to reveal that the "light" isn't just a product — it's a team. Dozens of illustrated figures, each representing a Stackline employee, working in concert. Engineers, data scientists, customer success managers — all connected by the same mission.

This section uses a parallax animation technique that creates depth and scale. The team grows from a handful to the full 300-person company, each person adding their unique contribution to the collective clarity.

**Close — The Promise (105–120s):**
We return to our brand owner. She's no longer in the fog. She's standing on a clear vantage point, looking out at her market with confidence. The final frame is simple: the Stackline logo with the tagline "See what others can't."

The music swells and fades. No voiceover. No call to action. Just the feeling.

**Sound Design:** The entire score was custom-composed. We used a blend of piano, ambient electronics, and subtle sound design elements (keyboard clicks, notification sounds, data processing whispers) to create an audio landscape that feels both digital and deeply human.`,
    results: [
      { metric: 'Employee NPS (After Viewing)', value: '+34 points' },
      { metric: 'Careers Page Conversion', value: '+52%' },
      { metric: 'Recruiter Outreach Response Rate', value: '2.8× higher' },
      { metric: 'Internal Video Views (First Month)', value: '890 (of 300 employees)' },
    ],
    testimonial: {
      quote: "They turned a complex B2B product into a story my mom could understand. Our board was blown away.",
      name: 'James O\'Connor',
      role: 'Founder, Stackline',
      initials: 'JO',
    },
    services: ['Brand Film', 'Script Development', 'Illustration', 'Animation', 'Custom Music Composition', 'Sound Design'],
    tools: ['After Effects', 'Illustrator', 'Logic Pro', 'Custom Illustration Pipeline'],
    timeline: '5 weeks from kickoff to final delivery',
  },
];