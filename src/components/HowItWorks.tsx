import { useScrollReveal } from "../hooks/useScrollReveal";

const tones = [
  { name: "Professional", icon: "💼" },
  { name: "Casual & Friendly", icon: "😊" },
  { name: "Thought Leader", icon: "🧠" },
  { name: "Witty & Conversational", icon: "🎭" },
  { name: "Empathetic & Supportive", icon: "❤️" },
  { name: "Direct & No-Nonsense", icon: "⚡" },
  { name: "Curious & Questioning", icon: "🔍" },
  { name: "Storytelling", icon: "📖" },
];

const features = [
  {
    icon: "🎯",
    title: "Maintain Your Unique Voice at Scale",
    desc: "Configure your communication style, expertise areas, linguistic preferences, and unique perspectives. The AI weaves your identity into every comment — naturally, authentically.",
    highlights: ["Custom Brand Voice Configuration", "Tone Memory That Learns Your Preferences", "Multiple options — your final choice always"],
  },
  {
    icon: "🚀",
    title: "Engage with Industry Leaders Consistently",
    desc: "ReplyChief generates comments in under 2 seconds. Be the first to comment on a viral post. Land in the early window where visibility is highest.",
    highlights: ["Quality that stands out in crowded threads", "Speed that captures early visibility", "Tone that conveys peer-level authority"],
  },
  {
    icon: "📡",
    title: "Stay Top-of-Mind for Your Network",
    desc: "Every time you comment, your connections see your activity. Daily engagement ensures you appear in feeds every single day — preventing the visibility decay that kills personal brands.",
    highlights: ["Daily engagement → appear in feeds daily", "High-quality comments reinforce expertise", "Compound effect: connections start recommending you"],
  },
];

export default function HowItWorks() {
  const ref = useScrollReveal();

  return (
    <section id="how-it-works" ref={ref} className="relative py-24 overflow-hidden" style={{ background: "linear-gradient(180deg, #070b14 0%, #0a0f1e 100%)" }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #3b82f630, transparent)" }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 sr-item opacity-0 translate-y-8 transition-all duration-700">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-3 px-3 py-1 rounded-full" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
            How ReplyChief Supports<br className="hidden sm:block" /> Personal Branding
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            ReplyChief isn't just a productivity tool. It's a brand amplification engine — designed to ensure every comment reinforces your professional identity.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {features.map((feat, i) => (
            <div
              key={i}
              className="sr-item opacity-0 translate-y-8 transition-all duration-700 relative p-7 rounded-2xl group hover:scale-[1.02] transition-transform"
              style={{
                transitionDelay: `${i * 120}ms`,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(59,130,246,0.12)",
              }}
            >
              {/* Animated gradient border on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ padding: "1px", background: "linear-gradient(135deg, #3b82f6, #1e40af)", WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor" }}></div>
              <div className="text-3xl mb-4">{feat.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
              <p className="text-gray-400 text-sm mb-5 leading-relaxed">{feat.desc}</p>
              <ul className="space-y-2">
                {feat.highlights.map((h, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-gray-300">
                    <svg className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 8 Tones Section */}
        <div className="sr-item opacity-0 translate-y-8 transition-all duration-700 text-center mb-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">8 Tone Profiles for Every Context</h3>
          <p className="text-gray-400 max-w-xl mx-auto mb-8">Your personal brand isn't one-dimensional. Switch tones based on the post you're responding to — always sounding like the best version of you.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-20">
          {tones.map((tone, i) => (
            <div
              key={i}
              className="sr-item opacity-0 scale-95 transition-all duration-700 p-4 rounded-xl text-center group hover:scale-105 cursor-default"
              style={{
                transitionDelay: `${i * 60}ms`,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(59,130,246,0.1)",
              }}
            >
              <div className="text-2xl mb-2">{tone.icon}</div>
              <div className="text-gray-300 text-sm font-medium">{tone.name}</div>
            </div>
          ))}
        </div>

        {/* Internal SEO links */}
        <div className="sr-item opacity-0 translate-y-8 transition-all duration-700 mb-12 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-center" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(59,130,246,0.1)" }}>
          <span className="text-gray-500">Explore more:</span>
          <a href="https://replychief.com/ai-writing-assistant-for-linkedin" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">AI writing assistant for LinkedIn</a>
          <span className="text-gray-700 hidden sm:inline">·</span>
          <a href="https://replychief.com/linkedin-ai-reply-suggestions" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">LinkedIn AI reply suggestions</a>
          <span className="text-gray-700 hidden sm:inline">·</span>
          <a href="https://replychief.com/linkedin-engagement-chrome-extension" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">LinkedIn engagement Chrome extension</a>
        </div>

        {/* How-to steps */}
        <div className="sr-item opacity-0 translate-y-8 transition-all duration-700 relative p-8 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(59,130,246,0.12)" }}>
          <h3 className="text-2xl font-bold text-white text-center mb-8">Setup in Under 60 Seconds</h3>
          <div className="grid sm:grid-cols-4 gap-6 text-center">
            {[
              { step: "1", title: "Install Extension", desc: "Add ReplyChief to Chrome from the Web Store" },
              { step: "2", title: "Configure Your Voice", desc: "Set your expertise, tone, and unique perspectives" },
              { step: "3", title: "Open Any Post", desc: "Click the ReplyChief icon on any LinkedIn post" },
              { step: "4", title: "Post & Grow", desc: "Review AI comments, pick the best one, publish" },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{ background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}>
                  {s.step}
                </div>
                <div className="text-white font-semibold">{s.title}</div>
                <div className="text-gray-400 text-sm">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .sr-item { transition: opacity 0.7s ease, transform 0.7s ease; }
        .sr-item.sr-visible { opacity: 1 !important; transform: translate(0,0) scale(1) !important; }
      `}</style>
    </section>
  );
}
