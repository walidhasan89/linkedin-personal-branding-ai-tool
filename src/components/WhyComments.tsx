import { useScrollReveal } from "../hooks/useScrollReveal";

const stats = [
  { value: "10–20x", label: "More reach through strategic commenting vs posting alone" },
  { value: "50K+", label: "Unique people reached weekly with just 20 comments/day" },
  { value: "3–4 wks", label: "To start building recognition with your target audience" },
];

const phases = [
  { week: "Week 1–2", phase: "Visibility Phase", desc: "People start noticing your name in comment sections subconsciously." },
  { week: "Week 3–4", phase: "Recognition Phase", desc: "People start recognizing your name. They click through to your profile." },
  { week: "Week 5–8", phase: "Association Phase", desc: "You become 'the person who always has sharp insights about [your niche]'." },
  { week: "Week 9–12", phase: "Authority Phase", desc: "People tag you in discussions and reference your comments." },
  { week: "Month 4+", phase: "Opportunity Phase", desc: "Speaking invites, podcasts, job offers, and partnerships start flowing." },
];

export default function WhyComments() {
  const ref = useScrollReveal();

  return (
    <section id="why-comments" ref={ref} className="relative py-24 overflow-hidden" style={{ background: "#070b14" }}>
      {/* BG accent */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #3b82f630, transparent)" }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 sr-item opacity-0 translate-y-8 transition-all duration-700">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-3 px-3 py-1 rounded-full" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
            The Insight
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
            Why Comments Are the Fastest Path<br className="hidden sm:block" /> to Personal Branding
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Most LinkedIn advice focuses on creating content. But for every 1 person who builds a brand through posting, there are 10 who build it through commenting.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="sr-item opacity-0 translate-y-8 transition-all duration-700 relative p-6 rounded-2xl text-center group hover:scale-105 transition-transform"
              style={{
                transitionDelay: `${i * 100}ms`,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(59,130,246,0.15)",
              }}
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.05), rgba(30,64,175,0.05))" }}></div>
              <div className="relative text-4xl font-extrabold mb-2 bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #3b82f6, #93c5fd)" }}>
                {stat.value}
              </div>
              <div className="relative text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Two column */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          <div className="sr-item opacity-0 translate-x-[-30px] transition-all duration-700">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Comments Reach Audiences You Can't Access Through Posts</h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              When you publish a LinkedIn post, who sees it? Your connections. Your followers. Maybe some of their connections if the algorithm amplifies you. Your post's reach is <strong className="text-white">limited to your existing network.</strong>
            </p>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Now consider what happens when you comment on someone else's post. Your comment's reach is defined by <strong className="text-white">THEIR audience — not yours.</strong>
            </p>
            <div className="p-5 rounded-xl mb-4" style={{ background: "rgba(59,130,246,0.07)", border: "1px solid rgba(59,130,246,0.2)" }}>
              <p className="text-blue-300 font-semibold mb-2">💡 The Math Is Staggering</p>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>📈 Posting daily → <span className="text-white">3,000–5,000 unique people/week</span></li>
                <li>💬 Commenting on 20 posts/day from larger creators → <span className="text-white">50,000–100,000+ unique people/week</span></li>
              </ul>
              <p className="text-blue-300 font-semibold text-sm mt-3">That's a 10–20x multiplier — through commenting, not more content.</p>
            </div>
            <p className="text-gray-400 leading-relaxed">
              When someone reads your comment, they're evaluating your <em className="text-white">thinking</em>. That raw, real-time demonstration of expertise is far more impressive and memorable than any polished post.
            </p>
          </div>

          <div className="sr-item opacity-0 translate-x-[30px] transition-all duration-700">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">The Authority Accumulation Effect</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Authority is built when people see your name attached to intelligent commentary <strong className="text-white">again and again</strong>, across different conversations, over weeks and months.
            </p>
            <div className="space-y-3">
              {phases.map((phase, i) => (
                <div key={i} className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-16 text-xs font-semibold text-blue-400 pt-0.5">{phase.week}</div>
                  <div className="flex-1 p-3 rounded-xl transition-all duration-200 group-hover:bg-white/5" style={{ borderLeft: "2px solid rgba(59,130,246,0.4)" }}>
                    <div className="text-white font-semibold text-sm mb-0.5">{phase.phase}</div>
                    <div className="text-gray-400 text-sm">{phase.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="sr-item opacity-0 translate-y-8 transition-all duration-700 text-center p-8 rounded-2xl" style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(30,64,175,0.08))", border: "1px solid rgba(59,130,246,0.15)" }}>
          <p className="text-white text-xl font-bold mb-2">ReplyChief makes consistency effortless.</p>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">Ten minutes in the morning. Twenty comments. Every day. No matter how busy you are. The AI never has writer's block. It never burns out.</p>
          <a
            href="https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/30"
            style={{ background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)" }}
          >
            Add ReplyChief to Chrome – It's Free
          </a>
        </div>
      </div>

      <style>{`
        .sr-item { transition: opacity 0.7s ease, transform 0.7s ease; }
        .sr-item.sr-visible { opacity: 1 !important; transform: translate(0,0) !important; }
      `}</style>
    </section>
  );
}
