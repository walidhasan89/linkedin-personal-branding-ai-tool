import { useScrollReveal } from "../hooks/useScrollReveal";

const CHROME_LINK = "https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig";

export default function FinalCTA() {
  const ref = useScrollReveal();

  return (
    <section ref={ref} className="relative py-28 overflow-hidden" style={{ background: "#070b14" }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #3b82f630, transparent)" }}></div>
      {/* Glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-10 blur-3xl" style={{ background: "radial-gradient(ellipse, #3b82f6, transparent)" }}></div>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }}></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="sr-item opacity-0 translate-y-8 transition-all duration-700">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
            Your Brand Is{" "}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #3b82f6, #93c5fd)" }}>
              Waiting
            </span>
          </h2>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-4 leading-relaxed">
            Right now, conversations are happening on LinkedIn that could change your career. Industry leaders are posting insights you could build upon. Prospects are sharing challenges you could address.
          </p>
          <p className="text-gray-300 text-base mb-10 font-medium">
            You can keep scrolling past them. <span className="text-white font-bold">Or you can show up.</span>
          </p>
        </div>

        <div className="sr-item opacity-0 translate-y-8 transition-all duration-700 flex flex-col sm:flex-row items-center justify-center gap-4 mb-10" style={{ transitionDelay: "100ms" }}>
          <a
            href={CHROME_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group inline-flex items-center gap-3 px-9 py-4 rounded-full text-base font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/40 overflow-hidden"
            style={{ background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)" }}
          >
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "linear-gradient(135deg, #2563eb 0%, #1e40af 50%, #1e3a8a 100%)" }}></span>
            <svg className="relative w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span className="relative">Add ReplyChief to Chrome – Start Building Your Brand Today</span>
          </a>
        </div>

        <div className="sr-item opacity-0 translate-y-4 transition-all duration-700" style={{ transitionDelay: "200ms" }}>
          <a
            href={CHROME_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
            style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}
          >
            Install Free — Your Personal Brand Starts in the Comments
          </a>
        </div>

        <div className="sr-item opacity-0 translate-y-4 transition-all duration-700 mt-10 text-gray-600 text-xs" style={{ transitionDelay: "300ms" }}>
          Works with Google Chrome and all Chromium-based browsers (Edge, Brave, Arc, Opera) · LinkedIn account required · Setup takes less than 60 seconds
        </div>

        {/* SEO internal links */}
        <div className="sr-item opacity-0 translate-y-4 transition-all duration-700 mt-10 flex flex-wrap justify-center gap-x-4 gap-y-2" style={{ transitionDelay: "400ms" }}>
          <a href="https://replychief.com/ai-linkedin-comment-generator" className="text-gray-600 hover:text-blue-400 text-xs transition-colors underline underline-offset-2">AI LinkedIn Comment Generator</a>
          <span className="text-gray-800 text-xs">·</span>
          <a href="https://replychief.com/linkedin-personal-branding-ai-tool" className="text-gray-600 hover:text-blue-400 text-xs transition-colors underline underline-offset-2">LinkedIn Personal Branding AI Tool</a>
          <span className="text-gray-800 text-xs">·</span>
          <a href="https://replychief.com/free-linkedin-comment-generator" className="text-gray-600 hover:text-blue-400 text-xs transition-colors underline underline-offset-2">Free LinkedIn Comment Generator</a>
        </div>
      </div>

      <style>{`
        .sr-item { transition: opacity 0.7s ease, transform 0.7s ease; }
        .sr-item.sr-visible { opacity: 1 !important; transform: translate(0,0) !important; }
      `}</style>
    </section>
  );
}
