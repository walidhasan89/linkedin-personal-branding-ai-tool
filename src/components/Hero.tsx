import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );
    const els = heroRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at 60% 0%, #1e40af22 0%, transparent 60%), radial-gradient(ellipse at 10% 80%, #3b82f611 0%, transparent 50%), #070b14",
      }}
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse" style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-8 blur-3xl animate-pulse" style={{ background: "radial-gradient(circle, #1d4ed8, transparent)", animationDelay: "1s" }}></div>
        <div className="absolute top-2/3 left-1/2 w-64 h-64 rounded-full opacity-6 blur-3xl animate-pulse" style={{ background: "radial-gradient(circle, #1e40af, transparent)", animationDelay: "2s" }}></div>
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }}></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center" style={{ paddingTop: "50px" }}>
        {/* Launch badge */}
        <div className="reveal opacity-0 translate-y-4 transition-all duration-700 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-blue-300 mb-8 border border-blue-500/20" style={{ background: "rgba(59,130,246,0.08)", backdropFilter: "blur(8px)" }}>
          🚀 Just Launched — AI-Powered LinkedIn Comments
        </div>

        {/* H1 */}
        <h1 className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-100 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
          Build Your Personal Brand on LinkedIn with{" "}
          <span className="relative inline-block">
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #3b82f6 0%, #60a5fa 50%, #93c5fd 100%)" }}>
              AI-Powered Comments
            </span>
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-200 text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto mb-4 leading-relaxed">
          Your personal brand isn't built by the posts you publish. It's built by the conversations you show up in.
        </p>

        <p className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-300 text-base text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed">
          Every comment you leave on LinkedIn is a billboard for your expertise. ReplyChief is the LinkedIn personal branding AI tool that helps you show up consistently, sound brilliant, and grow your authority — through smart, context-aware comments that position you as a thought leader in every conversation you join.
        </p>

        {/* CTA */}
        <div className="reveal opacity-0 translate-y-6 transition-all duration-700 delay-400 flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/40 overflow-hidden"
            style={{ background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)" }}
          >
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "linear-gradient(135deg, #2563eb 0%, #1e40af 50%, #1e3a8a 100%)" }}></span>
            <svg className="relative w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
              <path d="M8 12l4-4 4 4M12 8v8" />
            </svg>
            <span className="relative">Add ReplyChief to Chrome – It's Free</span>
          </a>
        </div>

        {/* Social proof */}
        <div className="reveal opacity-0 translate-y-4 transition-all duration-700 delay-500 flex flex-col items-center gap-3">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-9 h-9 rounded-full border-2 border-gray-800 bg-gradient-to-br from-blue-500 to-blue-800 flex items-center justify-center text-white text-xs font-bold">
                {["F", "C", "E", "S", "M"][i - 1]}
              </div>
            ))}
          </div>
          <p className="text-gray-400 text-sm">
            Trusted by <span className="text-white font-semibold">10,000+</span> founders, creators, executives, and professionals
          </p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-gray-400 text-sm ml-1">4.9/5 from 500+ reviews</span>
          </div>
        </div>

        {/* Browser compat */}
        <div className="reveal opacity-0 translate-y-4 transition-all duration-700 delay-600 mt-8 text-gray-600 text-xs">
          Works with Google Chrome, Edge, Brave, Arc, Opera · LinkedIn account required · Setup in 60 seconds
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-gray-600 text-xs">Scroll to explore</span>
        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      <style>{`
        .reveal { transition: opacity 0.7s ease, transform 0.7s ease; }
        .reveal.animate-in { opacity: 1 !important; transform: translateY(0) !important; }
        .delay-100 { transition-delay: 100ms; }
        .delay-200 { transition-delay: 200ms; }
        .delay-300 { transition-delay: 300ms; }
        .delay-400 { transition-delay: 400ms; }
        .delay-500 { transition-delay: 500ms; }
        .delay-600 { transition-delay: 600ms; }
      `}</style>
    </section>
  );
}
