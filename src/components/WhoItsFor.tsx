import { useScrollReveal } from "../hooks/useScrollReveal";

const audiences = [
  {
    emoji: "🚀",
    title: "Founders & CEOs",
    desc: "Your personal brand IS your company's brand. Investors, customers, and talent Google you before engaging with your company.",
    points: [
      "Comment on investor & VC content to stay visible in funding circles",
      "Demonstrate domain expertise through consistent commentary",
      "Maintain brand momentum during the chaos of building",
    ],
  },
  {
    emoji: "💼",
    title: "Executives & Senior Leaders",
    desc: "Promotions, board seats, advisory roles, and speaking opportunities flow to executives who are known in their industry.",
    points: [
      "Build thought leadership without hours on LinkedIn daily",
      "Engage with board members, industry peers, C-suite networks",
      "Create a brand that transcends your current company",
    ],
  },
  {
    emoji: "📈",
    title: "Sales & Business Development",
    desc: "Your personal brand directly impacts your pipeline. Prospects who recognize your name are far more likely to book meetings.",
    points: [
      "Warm up prospects through strategic commenting before outreach",
      "Build credibility as an industry expert, not just a salesperson",
      "Scale social selling without time-consuming manual commenting",
    ],
  },
  {
    emoji: "📝",
    title: "Content Creators & Influencers",
    desc: "Your audience expects you to be everywhere. ReplyChief helps you maintain omnipresence without the burnout.",
    points: [
      "Reply to every comment on your posts to boost algorithmic reach",
      "Engage with peer creators to build collaborative relationships",
      "Maintain daily consistency even during busy weeks",
    ],
  },
  {
    emoji: "🎓",
    title: "Career Changers & Job Seekers",
    desc: "In 2026, your LinkedIn presence is your resume. Recruiters evaluate your activity before your application.",
    points: [
      "Comment on target companies' and hiring managers' content",
      "Demonstrate expertise in your target role through commentary",
      "Overcome the 'empty LinkedIn' problem that hurts applications",
    ],
  },
  {
    emoji: "🌍",
    title: "Non-Native English Speakers",
    desc: "Your expertise deserves to be heard — regardless of which language you think in.",
    points: [
      "Engage confidently in English-language conversations",
      "Build personal brands in global professional communities",
      "Improve your English writing by learning from AI suggestions",
    ],
  },
  {
    emoji: "🏢",
    title: "Marketing Teams",
    desc: "Many companies invest in executive personal branding as a marketing strategy. ReplyChief scales this effortlessly.",
    points: [
      "Manage commenting for 5–20+ executive profiles simultaneously",
      "Configure unique voice profiles for each executive",
      "Track engagement metrics and optimize strategy at the team level",
    ],
  },
];

export default function WhoItsFor() {
  const ref = useScrollReveal();

  return (
    <section id="who-its-for" ref={ref} className="relative py-24 overflow-hidden" style={{ background: "linear-gradient(180deg, #0a0f1e 0%, #070b14 100%)" }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #3b82f630, transparent)" }}></div>
      {/* Decorative orb */}
      <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 sr-item opacity-0 translate-y-8 transition-all duration-700">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-3 px-3 py-1 rounded-full" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
            Who It's For
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
            Who ReplyChief Is<br className="hidden sm:block" /> Built For
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            ReplyChief serves anyone who understands that personal branding on LinkedIn isn't optional — it's a career strategy.
          </p>
        </div>

        {/* Audience grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((aud, i) => (
            <div
              key={i}
              className="sr-item opacity-0 translate-y-8 transition-all duration-700 relative p-6 rounded-2xl group hover:scale-[1.02] transition-transform cursor-default"
              style={{
                transitionDelay: `${i * 80}ms`,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.05), transparent)" }}></div>
              <div className="relative">
                <div className="text-3xl mb-3">{aud.emoji}</div>
                <h3 className="text-lg font-bold text-white mb-2">{aud.title}</h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{aud.desc}</p>
                <ul className="space-y-1.5">
                  {aud.points.map((p, j) => (
                    <li key={j} className="flex items-start gap-2 text-gray-400 text-sm">
                      <svg className="w-3.5 h-3.5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          {/* SEO links card */}
          <div
            className="sr-item opacity-0 translate-y-8 transition-all duration-700 relative p-6 rounded-2xl flex flex-col justify-center"
            style={{
              transitionDelay: `${audiences.length * 80}ms`,
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(59,130,246,0.12)",
            }}
          >
            <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold mb-4">Specialized tools</p>
            <div className="space-y-3">
              <a href="https://replychief.com/linkedin-commenting-tool-for-sales" className="flex items-center gap-2 text-sm text-gray-400 hover:text-blue-400 transition-colors group">
                <svg className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                LinkedIn commenting tool for sales
              </a>
              <a href="https://replychief.com/linkedin-comment-generator-for-founders" className="flex items-center gap-2 text-sm text-gray-400 hover:text-blue-400 transition-colors group">
                <svg className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                LinkedIn comment generator for founders
              </a>
              <a href="https://replychief.com/free-linkedin-comment-generator" className="flex items-center gap-2 text-sm text-gray-400 hover:text-blue-400 transition-colors group">
                <svg className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                Free LinkedIn comment generator
              </a>
              <a href="https://replychief.com/best-linkedin-engagement-tools-2026" className="flex items-center gap-2 text-sm text-gray-400 hover:text-blue-400 transition-colors group">
                <svg className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                Best LinkedIn engagement tools 2026
              </a>
            </div>
          </div>

          {/* CTA card */}
          <div
            className="sr-item opacity-0 translate-y-8 transition-all duration-700 relative p-6 rounded-2xl flex flex-col items-center justify-center text-center"
            style={{
              transitionDelay: `${(audiences.length + 1) * 80}ms`,
              background: "linear-gradient(135deg, rgba(59,130,246,0.1), rgba(30,64,175,0.1))",
              border: "1px solid rgba(59,130,246,0.25)",
            }}
          >
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-white mb-3">That's You?</h3>
            <p className="text-gray-400 text-sm mb-5">Join 10,000+ professionals already building their personal brands with ReplyChief.</p>
            <a
              href="https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
              style={{ background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)" }}
            >
              Get Started Free
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .sr-item { transition: opacity 0.7s ease, transform 0.7s ease; }
        .sr-item.sr-visible { opacity: 1 !important; transform: translate(0,0) !important; }
      `}</style>
    </section>
  );
}
