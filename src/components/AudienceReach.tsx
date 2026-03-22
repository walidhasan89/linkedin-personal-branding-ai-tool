import { useScrollReveal } from "../hooks/useScrollReveal";

const stats = [
  { value: "10–20x", label: "More reach through strategic commenting vs. posting alone", icon: "📈" },
  { value: "50K+", label: "Unique people reached weekly with just 20 comments per day", icon: "👥" },
  { value: "3–4 wks", label: "To start building recognition with your target audience", icon: "⏱️" },
];

const comparisonData = [
  {
    method: "Daily Posting",
    reach: "3,000–5,000",
    period: "people/week",
    color: "#6b7280",
    bar: 15,
    desc: "Limited to your existing network",
  },
  {
    method: "Strategic Commenting",
    reach: "50,000–100,000+",
    period: "people/week",
    color: "#3b82f6",
    bar: 100,
    desc: "Reach audiences you've never had",
  },
];

export default function AudienceReach() {
  const ref = useScrollReveal();

  return (
    <section
      id="why-comments"
      ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: "#070b14" }}
    >
      {/* Top divider */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #3b82f630, transparent)" }}
      />

      {/* Background orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none opacity-[0.04] blur-3xl"
        style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 sr-item opacity-0 translate-y-8 transition-all duration-700">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4 px-4 py-1.5 rounded-full"
            style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}
          >
            The Insight
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5 leading-tight">
            Comments Reach Audiences You<br className="hidden sm:block" />
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #3b82f6 0%, #60a5fa 60%, #93c5fd 100%)" }}
            >
              {" "}Can't Access Through Posts
            </span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Most LinkedIn advice focuses on creating content. But for every 1 person who builds a brand through posting,
            there are <strong className="text-white">10 who build it through commenting.</strong>
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="sr-item opacity-0 translate-y-8 transition-all duration-700 relative p-7 rounded-2xl text-center group hover:scale-105 cursor-default"
              style={{
                transitionDelay: `${i * 100}ms`,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(59,130,246,0.15)",
              }}
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.07), rgba(30,64,175,0.07))" }}
              />
              <div className="relative text-3xl mb-3">{stat.icon}</div>
              <div
                className="relative text-4xl font-extrabold mb-2 bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, #3b82f6, #93c5fd)" }}
              >
                {stat.value}
              </div>
              <div className="relative text-gray-300 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main content: two column */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: Explanation */}
          <div className="sr-item opacity-0 translate-x-[-40px] transition-all duration-700">
            <div
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-400 mb-5 px-3 py-1.5 rounded-full"
              style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.15)" }}
            >
              📡 The Borrowed Stage Effect
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-5 leading-snug">
              Your post reaches your audience.<br />
              <span className="text-blue-400">Your comment reaches theirs.</span>
            </h3>
            <p className="text-gray-300 mb-5 leading-relaxed">
              When you publish a post, who sees it? Your connections. Your followers. Maybe some of their connections if the
              algorithm decides to amplify you. Your post's reach is fundamentally <strong className="text-white">capped by the audience you've already built.</strong>
            </p>
            <p className="text-gray-300 mb-6 leading-relaxed">
              But when you leave a thoughtful comment on a post from someone with 50,000 followers — your name, your
              headline, and your insight appear directly in front of a portion of those 50,000 people.
              <strong className="text-white"> You borrowed their stage and performed on it.</strong>
            </p>

            {/* Key insight callout */}
            <div
              className="p-5 rounded-2xl mb-6"
              style={{ background: "rgba(59,130,246,0.07)", border: "1px solid rgba(59,130,246,0.2)" }}
            >
              <p className="text-blue-300 font-semibold mb-1 flex items-center gap-2">
                <span>💡</span> The Single Most Powerful Insight
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">
                A single well-placed comment on a viral post can put your name in front of more people than{" "}
                <strong className="text-white">a full month of your own content.</strong>
              </p>
            </div>

            <p className="text-gray-300 leading-relaxed text-sm">
              When someone reads your post, they're evaluating your <em className="text-white">content</em>. When someone reads your
              comment, they're evaluating your <em className="text-white">thinking</em> — in real time, in response to real ideas.
              That raw demonstration of expertise is far more memorable than any polished post.
            </p>
          </div>

          {/* Right: Visual comparison */}
          <div className="sr-item opacity-0 translate-x-[40px] transition-all duration-700 space-y-5">
            {/* Reach comparison bars */}
            <div
              className="p-7 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(59,130,246,0.12)" }}
            >
              <h4 className="text-white font-bold mb-6 text-center">Weekly Reach Comparison</h4>
              <div className="space-y-6">
                {comparisonData.map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 text-sm font-medium">{item.method}</span>
                      <span className="font-bold text-sm" style={{ color: item.color }}>{item.reach}</span>
                    </div>
                    <div className="h-3 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${item.bar}%`,
                          background: i === 1
                            ? "linear-gradient(90deg, #3b82f6, #1d4ed8)"
                            : "rgba(107,114,128,0.6)",
                        }}
                      />
                    </div>
                    <p className="text-gray-500 text-xs mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div
                className="mt-6 p-4 rounded-xl text-center"
                style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)" }}
              >
                <span className="text-blue-300 font-bold text-2xl">10–20x</span>
                <p className="text-gray-400 text-xs mt-1">multiplier — through commenting, not more content</p>
              </div>
            </div>

            {/* Insight pills */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: "🎯", text: "No algorithm dependency" },
                { icon: "⚡", text: "Instant audience access" },
                { icon: "🧠", text: "Shows real-time thinking" },
                { icon: "🔥", text: "Compounds over time" },
              ].map((pill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm text-gray-300"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(59,130,246,0.1)" }}
                >
                  <span className="text-lg">{pill.icon}</span>
                  <span>{pill.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Internal SEO link */}
        <div className="sr-item opacity-0 translate-y-8 transition-all duration-700 text-center">
          <p className="text-gray-400 text-sm">
            Ready to unlock the reach multiplier?{" "}
            <a
              href="https://replychief.com/ai-linkedin-comment-generator"
              className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors font-medium"
            >
              Try our AI LinkedIn comment generator
            </a>{" "}
            and start reaching new audiences today.
          </p>
        </div>
      </div>

      <style>{`
        .sr-item { transition: opacity 0.7s ease, transform 0.7s ease; }
        .sr-item.sr-visible { opacity: 1 !important; transform: translate(0,0) !important; }
      `}</style>
    </section>
  );
}
