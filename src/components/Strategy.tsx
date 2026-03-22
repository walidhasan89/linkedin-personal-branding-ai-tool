import { useScrollReveal } from "../hooks/useScrollReveal";

const visibilityTable = [
  { type: "Viral post (500+ reactions) from industry leader", score: 5, priority: "Highest — comment immediately" },
  { type: "Trending topic post from 10K+ follower author", score: 5, priority: "Highest — comment within 30 min" },
  { type: "Original thought leadership from niche expert", score: 4, priority: "High — comment within 1 hour" },
  { type: "Company announcement from major brand", score: 4, priority: "High — comment within 2 hours" },
  { type: "Peer's original content in your niche", score: 3, priority: "Medium — comment same day" },
];

const steps = [
  {
    num: "01",
    title: "Choose Your Niche Topics (2–3 max)",
    desc: "The most common mistake: trying to be known for everything. Your comments should consistently cluster around 2–3 core topics. Topical consistency creates a clear, memorable brand identity.",
    tip: "Primary topic (50–60%), Secondary (25–30%), Supporting (10–20%)",
  },
  {
    num: "02",
    title: "Engage with High-Visibility Posts",
    desc: "Not all posts deliver equal personal branding value. Prioritize early engagement signals, high follower count authors, controversial topics, and trending industry news.",
    tip: "Speed is critical — ReplyChief generates comments in under 2 seconds",
  },
  {
    num: "03",
    title: "Be the First to Comment",
    desc: "LinkedIn's algorithm gives preferential treatment to early comments. First comments are most likely shown as 'most relevant' — visible to every subsequent viewer of the post.",
    tip: "Morning scan (7–8 AM) + midday check + post notifications for key leaders",
  },
];

export default function Strategy() {
  const ref = useScrollReveal();

  return (
    <section id="strategy" ref={ref} className="relative py-24 overflow-hidden" style={{ background: "#070b14" }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #3b82f630, transparent)" }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 sr-item opacity-0 translate-y-8 transition-all duration-700">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-3 px-3 py-1 rounded-full" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
            The Playbook
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
            Personal Branding<br className="hidden sm:block" /> Commenting Strategy
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            The most successful personal brand builders pair ReplyChief with a deliberate strategy. Here's the complete playbook.
          </p>
        </div>

        {/* Strategy steps */}
        <div className="space-y-8 mb-20">
          {steps.map((step, i) => (
            <div
              key={i}
              className="sr-item opacity-0 translate-x-[-30px] transition-all duration-700 flex gap-6 p-7 rounded-2xl group hover:bg-white/[0.02] transition-colors"
              style={{ transitionDelay: `${i * 120}ms`, border: "1px solid rgba(59,130,246,0.1)" }}
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center font-black text-xl" style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(30,64,175,0.2))", color: "#3b82f6", border: "1px solid rgba(59,130,246,0.3)" }}>
                {step.num}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 mb-3 leading-relaxed">{step.desc}</p>
                <div className="inline-flex items-center gap-2 text-sm text-blue-300 px-3 py-1.5 rounded-lg" style={{ background: "rgba(59,130,246,0.08)" }}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  {step.tip}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SEO link callout */}
        <div className="sr-item opacity-0 translate-y-8 transition-all duration-700 mb-10 p-5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-3" style={{ background: "rgba(59,130,246,0.05)", border: "1px solid rgba(59,130,246,0.12)" }}>
          <span className="text-blue-400 text-sm flex-shrink-0">📎 Related:</span>
          <span className="text-gray-400 text-sm">
            Looking for a fully automated approach?{" "}
            <a href="https://replychief.com/linkedin-comment-automation-tool" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors font-medium">Explore our LinkedIn comment automation tool</a>
            {" "}— or compare options in our{" "}
            <a href="https://replychief.com/best-linkedin-engagement-tools-2026" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors font-medium">best LinkedIn engagement tools guide for 2026</a>.
          </span>
        </div>

        {/* Visibility Table */}
        <div className="sr-item opacity-0 translate-y-8 transition-all duration-700">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">High-Visibility Commenting Framework</h3>
          <div className="overflow-x-auto rounded-2xl" style={{ border: "1px solid rgba(59,130,246,0.15)" }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "rgba(59,130,246,0.08)", borderBottom: "1px solid rgba(59,130,246,0.15)" }}>
                  <th className="text-left px-5 py-3 text-gray-300 font-semibold">Post Type</th>
                  <th className="text-center px-5 py-3 text-gray-300 font-semibold">Visibility Score</th>
                  <th className="text-left px-5 py-3 text-gray-300 font-semibold">Commenting Priority</th>
                </tr>
              </thead>
              <tbody>
                {visibilityTable.map((row, i) => (
                  <tr key={i} className="border-t hover:bg-white/[0.02] transition-colors" style={{ borderColor: "rgba(59,130,246,0.08)" }}>
                    <td className="px-5 py-4 text-gray-300">{row.type}</td>
                    <td className="px-5 py-4 text-center">
                      <div className="flex justify-center gap-0.5">
                        {[...Array(5)].map((_, j) => (
                          <svg key={j} className={`w-3.5 h-3.5 ${j < row.score ? "text-yellow-400" : "text-gray-700"}`} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-gray-400">{row.priority}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
