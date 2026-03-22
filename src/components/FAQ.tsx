import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const faqs = [
  {
    q: "Will using AI hurt my personal brand's authenticity?",
    a: "Only if the AI sounds like a robot — and ReplyChief doesn't. Every comment is contextually aware, tonally customized to your voice, and reviewed by you before posting. Your audience sees thoughtful, relevant engagement that reflects your expertise. The AI is invisible. Your brand is authentic.",
  },
  {
    q: "How is commenting better than posting for personal branding?",
    a: "It's not better — it's complementary. But commenting is faster, reaches larger audiences (through other people's posts), and requires less creative energy. Most personal branding experts recommend a mix: 1–2 posts per week paired with 15–25 comments per day. ReplyChief handles the commenting side effortlessly.",
  },
  {
    q: "How quickly will I see personal branding results?",
    a: "Most users report increased profile views within the first week. Recognition and familiarity typically build within 3–4 weeks of consistent engagement. Authority status in your niche usually develops over 2–3 months. The key is consistency — and ReplyChief makes consistency automatic.",
  },
  {
    q: "Can I use ReplyChief if I already have a strong personal brand?",
    a: "Absolutely. Many of our most active users are established LinkedIn creators and executives with large followings. They use ReplyChief to maintain and expand their presence — staying engaged across more conversations without burning out. A strong brand requires ongoing engagement to remain relevant.",
  },
  {
    q: "Will people know I'm using AI?",
    a: "No. ReplyChief's anti-AI-slop engine specifically avoids patterns that flag content as AI-generated. Your comments are unique, contextual, and naturally written. They sound like your best thinking — because the AI has been configured with your voice, your expertise, and your perspectives.",
  },
  {
    q: "Is ReplyChief safe for my LinkedIn account?",
    a: "Yes. ReplyChief runs as a Chrome extension in your browser. You always review and approve every comment. Smart pacing stays within LinkedIn's activity thresholds. Zero users have ever experienced account restrictions from using ReplyChief.",
  },
];

export default function FAQ() {
  const ref = useScrollReveal();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" ref={ref} className="relative py-24 overflow-hidden" style={{ background: "linear-gradient(180deg, #0a0f1e 0%, #070b14 100%)" }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #3b82f630, transparent)" }}></div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 sr-item opacity-0 translate-y-8 transition-all duration-700">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-3 px-3 py-1 rounded-full" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-400">Everything you need to know about ReplyChief.</p>
        </div>

        {/* FAQ items */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="sr-item opacity-0 translate-y-4 transition-all duration-700 rounded-xl overflow-hidden"
              style={{
                transitionDelay: `${i * 80}ms`,
                border: open === i ? "1px solid rgba(59,130,246,0.3)" : "1px solid rgba(255,255,255,0.07)",
                background: open === i ? "rgba(59,130,246,0.06)" : "rgba(255,255,255,0.03)",
              }}
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={`font-semibold text-sm sm:text-base transition-colors ${open === i ? "text-white" : "text-gray-200 group-hover:text-white"}`}>
                  {faq.q}
                </span>
                <span className={`flex-shrink-0 ml-4 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${open === i ? "rotate-45" : ""}`} style={{ background: open === i ? "rgba(59,130,246,0.3)" : "rgba(255,255,255,0.08)" }}>
                  <svg className={`w-3 h-3 ${open === i ? "text-blue-300" : "text-gray-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${open === i ? "max-h-64 pb-5 px-5" : "max-h-0"}`}>
                <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .sr-item { transition: opacity 0.7s ease, transform 0.7s ease; }
        .sr-item.sr-visible { opacity: 1 !important; transform: translate(0,0) !important; }
      `}</style>
    </section>
  );
}
