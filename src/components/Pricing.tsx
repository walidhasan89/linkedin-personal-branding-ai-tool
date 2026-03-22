import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const CHROME_LINK = "https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "Forever",
    tagline: "Perfect for getting started",
    cta: "Start Free – No Credit Card Needed",
    ctaLink: CHROME_LINK,
    popular: false,
    features: [
      "10 comments/day",
      "5 basic tones",
      "1 device",
      "Basic support",
      "Full contextual AI analysis",
      "Human review before every comment",
      "No credit card required",
    ],
  },
  {
    name: "Pro",
    price: "$5.99",
    period: "/month",
    yearlyPrice: "$59/year",
    yearlyNote: "Save 18%",
    tagline: "For professionals serious about building authority",
    cta: "Get Pro – $5.99/month",
    ctaLink: CHROME_LINK,
    popular: false,
    features: [
      "Unlimited comments — no ceiling",
      "All 8 tones",
      "2 devices",
      "Priority support",
      "Advanced personalization & brand voice",
      "Tone memory — AI adapts to your voice",
      "Multiple profiles",
    ],
  },
  {
    name: "Lifetime",
    price: "$149",
    period: "One-Time",
    badge: "⭐ Most Popular",
    urgency: "🔥 Early Adopter: First 100 slots only. Price increases to $299.",
    tagline: "Pay once, brand forever",
    cta: "Claim Lifetime – $149 (Limited Slots)",
    ctaLink: CHROME_LINK,
    popular: true,
    features: [
      "Unlimited forever — no recurring fees",
      "All future updates included",
      "5 devices",
      "Lifetime priority support",
      "All future features — early access",
      "VIP access & founder feedback channel",
      "Priority feature requests",
    ],
  },
];

const guarantees = [
  { icon: "🔒", text: "30-day money-back guarantee" },
  { icon: "🔄", text: "Cancel anytime — no contracts" },
  { icon: "💳", text: "Secure payment via Stripe" },
  { icon: "🛡️", text: "Enterprise-grade privacy — we never store your LinkedIn data" },
];

export default function Pricing() {
  const ref = useScrollReveal();
  const [yearly, setYearly] = useState(false);
  const slotsRemaining = 67;

  return (
    <section id="pricing" ref={ref} className="relative py-24 overflow-hidden" style={{ background: "#070b14" }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #3b82f630, transparent)" }}></div>
      {/* bg glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-5 blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sr-item opacity-0 translate-y-8 transition-all duration-700">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-3 px-3 py-1 rounded-full" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8">
            Choose the plan that matches your personal branding ambitions. Upgrade or cancel anytime.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1 rounded-full" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <button
              onClick={() => setYearly(false)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${!yearly ? "text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
              style={!yearly ? { background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" } : {}}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${yearly ? "text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
              style={yearly ? { background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" } : {}}
            >
              Yearly <span className="text-green-400 text-xs">Save 18%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`sr-item opacity-0 translate-y-8 transition-all duration-700 relative rounded-2xl overflow-hidden flex flex-col ${plan.popular ? "scale-[1.03]" : ""}`}
              style={{
                transitionDelay: `${i * 120}ms`,
                background: plan.popular
                  ? "linear-gradient(135deg, rgba(59,130,246,0.12), rgba(30,64,175,0.12))"
                  : "rgba(255,255,255,0.03)",
                border: plan.popular
                  ? "1px solid rgba(59,130,246,0.4)"
                  : "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 h-1" style={{ background: "linear-gradient(90deg, #3b82f6, #1d4ed8)" }}></div>
              )}
              {plan.badge && (
                <div className="absolute top-4 right-4 text-xs font-bold text-yellow-400 px-2 py-1 rounded-full" style={{ background: "rgba(234,179,8,0.15)", border: "1px solid rgba(234,179,8,0.3)" }}>
                  {plan.badge}
                </div>
              )}

              <div className="p-7 flex-1 flex flex-col">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{plan.tagline}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">
                      {plan.name === "Pro" && yearly ? "$59" : plan.price}
                    </span>
                    <span className="text-gray-400 text-sm">
                      {plan.name === "Pro" && yearly ? "/year" : plan.period}
                    </span>
                    {plan.name === "Pro" && yearly && (
                      <span className="ml-2 text-xs text-green-400 font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(34,197,94,0.1)" }}>Save 18%</span>
                    )}
                  </div>
                  {plan.name === "Pro" && !yearly && (
                    <p className="text-gray-500 text-xs mt-1">Or {plan.yearlyPrice} · {plan.yearlyNote}</p>
                  )}
                  {plan.urgency && (
                    <p className="text-orange-400 text-xs mt-3 leading-relaxed">{plan.urgency}</p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-gray-300">
                      <svg className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full text-center px-5 py-3.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 hover:shadow-xl ${plan.popular ? "text-white hover:shadow-blue-500/30" : "text-white hover:bg-white/10"}`}
                  style={plan.popular
                    ? { background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)" }
                    : { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }
                  }
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Slots remaining */}
        <div className="sr-item opacity-0 translate-y-4 transition-all duration-700 text-center mb-10">
          <div className="inline-flex flex-col items-center gap-2">
            <p className="text-orange-400 text-sm font-semibold">⏳ {slotsRemaining} of 100 early adopter slots remaining</p>
            <div className="w-64 h-2 rounded-full overflow-hidden bg-gray-800">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{ width: `${slotsRemaining}%`, background: "linear-gradient(90deg, #3b82f6, #f97316)" }}
              ></div>
            </div>
          </div>
        </div>

        {/* Guarantees */}
        <div className="sr-item opacity-0 translate-y-4 transition-all duration-700 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {guarantees.map((g, i) => (
            <div key={i} className="flex flex-col items-center gap-2 text-center p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.02)" }}>
              <span className="text-2xl">{g.icon}</span>
              <span className="text-gray-400 text-xs">{g.text}</span>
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
