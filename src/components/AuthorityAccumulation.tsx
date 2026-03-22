import { useScrollReveal } from "../hooks/useScrollReveal";

const phases = [
  {
    week: "Week 1–2",
    phase: "Visibility Phase",
    icon: "👁️",
    desc: "People start noticing your name in comment sections subconsciously. You're becoming a familiar face in their feed.",
    color: "#6b7280",
    gradient: "from-gray-500/20 to-gray-600/10",
  },
  {
    week: "Week 3–4",
    phase: "Recognition Phase",
    icon: "🔔",
    desc: "People start recognizing your name before they read your comment. They think, 'I've seen this person before.' Some click through to your profile.",
    color: "#8b5cf6",
    gradient: "from-purple-500/20 to-purple-600/10",
  },
  {
    week: "Week 5–8",
    phase: "Association Phase",
    icon: "🔗",
    desc: "You become 'the person who always has sharp insights about [your niche].' Your identity forms in people's minds around specific topics.",
    color: "#3b82f6",
    gradient: "from-blue-500/20 to-blue-600/10",
  },
  {
    week: "Week 9–12",
    phase: "Authority Phase",
    icon: "⭐",
    desc: "People tag you in relevant discussions. They reference your comments. Creators look for your engagement because your input adds credibility.",
    color: "#06b6d4",
    gradient: "from-cyan-500/20 to-cyan-600/10",
  },
  {
    week: "Month 4+",
    phase: "Opportunity Phase",
    icon: "🚀",
    desc: "Speaking invites. Podcast appearances. Collaboration requests. Job offers. Client inquiries. The opportunities that flow to recognized brands start flowing to you.",
    color: "#10b981",
    gradient: "from-emerald-500/20 to-emerald-600/10",
  },
];

const outcomes = [
  { icon: "🎤", label: "Speaking Invitations" },
  { icon: "🎙️", label: "Podcast Appearances" },
  { icon: "🤝", label: "Collaboration Requests" },
  { icon: "💼", label: "Job Offers" },
  { icon: "💰", label: "Investment Conversations" },
  { icon: "📥", label: "Inbound Client Inquiries" },
];

export default function AuthorityAccumulation() {
  const ref = useScrollReveal();

  return (
    <section
      id="authority"
      ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #070b14 0%, #0a0f1e 100%)" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #3b82f630, transparent)" }}
      />

      {/* Background accent */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-[0.05] blur-3xl"
        style={{ background: "radial-gradient(circle, #1d4ed8, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 sr-item opacity-0 translate-y-8 transition-all duration-700">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4 px-4 py-1.5 rounded-full"
            style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}
          >
            The Compound Effect
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5 leading-tight">
            The Authority Accumulation{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #3b82f6 0%, #60a5fa 60%, #93c5fd 100%)" }}
            >
              Effect
            </span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            There's a difference between being <em className="text-white">known</em> and being{" "}
            <em className="text-white">known for something</em>. Real, lasting authority is built through{" "}
            <strong className="text-white">consistency</strong> — seeing your name attached to intelligent commentary
            again and again, across different conversations, over weeks and months.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mb-24">
          {/* Vertical connector line */}
          <div
            className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px hidden sm:block"
            style={{ background: "linear-gradient(180deg, transparent, #3b82f640, #3b82f640, transparent)" }}
          />

          <div className="space-y-10">
            {phases.map((phase, i) => (
              <div
                key={i}
                className={`sr-item opacity-0 transition-all duration-700 relative flex flex-col sm:flex-row items-start gap-6 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Card */}
                <div
                  className={`flex-1 p-6 rounded-2xl group hover:scale-[1.02] transition-transform duration-300 ${
                    i % 2 === 0 ? "sm:text-right" : "sm:text-left"
                  }`}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: `1px solid ${phase.color}30`,
                  }}
                >
                  <div
                    className={`flex items-center gap-3 mb-3 ${
                      i % 2 === 0 ? "sm:flex-row-reverse sm:justify-start" : "flex-row"
                    }`}
                  >
                    <span
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-lg flex-shrink-0"
                      style={{ background: `${phase.color}20`, border: `1px solid ${phase.color}40` }}
                    >
                      {phase.icon}
                    </span>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: phase.color }}>
                        {phase.week}
                      </span>
                      <h3 className="text-white font-bold text-lg leading-tight">{phase.phase}</h3>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{phase.desc}</p>
                </div>

                {/* Center dot */}
                <div
                  className="hidden sm:flex flex-shrink-0 w-5 h-5 rounded-full items-center justify-center mt-6 z-10"
                  style={{ background: phase.color, boxShadow: `0 0 16px ${phase.color}80` }}
                />

                {/* Spacer */}
                <div className="flex-1 hidden sm:block" />
              </div>
            ))}
          </div>
        </div>

        {/* The Brutal Part + Solution */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* The problem */}
          <div
            className="sr-item opacity-0 translate-y-8 transition-all duration-700 p-7 rounded-2xl"
            style={{ background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.15)" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">⚠️</span>
              <h3 className="text-white font-bold text-xl">The Brutal Reality</h3>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              The Authority Accumulation Effect only works if you show up <strong className="text-white">every single day.</strong> Skip a week and momentum stalls.
              Skip two weeks and you're starting over. The compounding breaks.
            </p>
            <div className="space-y-3">
              {[
                "Writer's block kills daily consistency",
                "Busy days mean zero engagement",
                "Creative drain leads to generic comments",
                "Sporadic bursts build nothing lasting",
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-gray-400">
                  <span className="text-red-400 mt-0.5 flex-shrink-0">✗</span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* The solution */}
          <div
            className="sr-item opacity-0 translate-y-8 transition-all duration-700 p-7 rounded-2xl"
            style={{
              transitionDelay: "120ms",
              background: "rgba(59,130,246,0.05)",
              border: "1px solid rgba(59,130,246,0.2)",
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">✅</span>
              <h3 className="text-white font-bold text-xl">ReplyChief Makes It Effortless</h3>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              When the AI handles comment creation, your daily engagement habit becomes as easy as checking email.{" "}
              <strong className="text-white">Ten minutes. Twenty comments. Every day.</strong> No matter how busy or drained you are.
            </p>
            <div className="space-y-3">
              {[
                "AI never has writer's block",
                "Consistent quality on your worst days",
                "Never skips a day — ever",
                "Compounding works automatically",
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <svg className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Opportunity outcomes grid */}
        <div className="sr-item opacity-0 translate-y-8 transition-all duration-700 mb-14">
          <h3 className="text-white font-bold text-xl text-center mb-6">
            What Month 4+ Looks Like
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {outcomes.map((o, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2 p-4 rounded-xl text-center hover:scale-105 transition-transform duration-200 cursor-default"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(59,130,246,0.12)",
                  transitionDelay: `${i * 60}ms`,
                }}
              >
                <span className="text-2xl">{o.icon}</span>
                <span className="text-gray-300 text-xs font-medium leading-tight text-center">{o.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className="sr-item opacity-0 translate-y-8 transition-all duration-700 text-center p-10 rounded-2xl"
          style={{
            background: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(30,64,175,0.08))",
            border: "1px solid rgba(59,130,246,0.15)",
          }}
        >
          <p className="text-white text-2xl font-bold mb-3">
            Your authority compounds. Start today.
          </p>
          <p className="text-gray-300 mb-7 max-w-xl mx-auto leading-relaxed">
            Not through sporadic bursts of engagement — through relentless, high-quality daily consistency.
            That's how ReplyChief builds your brand: as a default, not an aspiration.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30 overflow-hidden"
              style={{ background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)" }}
            >
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(135deg, #2563eb 0%, #1e40af 50%, #1e3a8a 100%)" }}
              />
              <span className="relative">Add ReplyChief to Chrome – It's Free</span>
            </a>
            <a
              href="https://replychief.com/linkedin-comment-automation-tool"
              className="text-blue-400 hover:text-blue-300 text-sm underline underline-offset-2 transition-colors"
            >
              Learn about our LinkedIn comment automation →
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
