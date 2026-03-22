const internalLinks = [
  {
    label: "AI LinkedIn Comment Generator",
    href: "https://replychief.com/ai-linkedin-comment-generator",
  },
  {
    label: "LinkedIn Comment Automation Tool",
    href: "https://replychief.com/linkedin-comment-automation-tool",
  },
  {
    label: "LinkedIn Engagement Chrome Extension",
    href: "https://replychief.com/linkedin-engagement-chrome-extension",
  },
  {
    label: "AI Writing Assistant for LinkedIn",
    href: "https://replychief.com/ai-writing-assistant-for-linkedin",
  },
  {
    label: "LinkedIn Commenting Tool for Sales",
    href: "https://replychief.com/linkedin-commenting-tool-for-sales",
  },
  {
    label: "Best LinkedIn Engagement Tools 2026",
    href: "https://replychief.com/best-linkedin-engagement-tools-2026",
  },
  {
    label: "LinkedIn AI Reply Suggestions",
    href: "https://replychief.com/linkedin-ai-reply-suggestions",
  },
  {
    label: "LinkedIn Comment Generator for Founders",
    href: "https://replychief.com/linkedin-comment-generator-for-founders",
  },
  {
    label: "Free LinkedIn Comment Generator",
    href: "https://replychief.com/free-linkedin-comment-generator",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: "#050810" }}>
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.2), transparent)" }}
      />

      {/* Internal SEO links section */}
      <div
        className="border-b"
        style={{ borderColor: "rgba(59,130,246,0.08)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-gray-600 text-xs uppercase tracking-widest font-semibold mb-5 text-center">
            Explore ReplyChief Tools
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {internalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-500 hover:text-blue-400 text-xs transition-colors duration-200 hover:underline underline-offset-2"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a
            href="https://replychief.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group"
          >
            <img
              src="https://replychief.com/asset/logo.png"
              alt="ReplyChief Logo"
              className="h-7 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity"
            />
            <span className="text-gray-400 font-semibold group-hover:text-white transition-colors">
              Reply<span className="text-blue-500">Chief</span>
            </span>
          </a>

          {/* Links */}
          <div className="flex items-center gap-1 flex-wrap justify-center">
            {[
              { label: "Privacy Policy", href: "https://replychief.com/privacy" },
              { label: "Terms of Service", href: "https://replychief.com/terms" },
              { label: "Support", href: "https://replychief.com/support" },
              { label: "Website", href: "https://replychief.com/" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-300 text-sm transition-colors px-3 py-1 rounded hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-gray-600 text-sm text-center">
            © 2026 ReplyChief. A product of{" "}
            <a
              href="https://inoviqa.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors underline underline-offset-2"
            >
              Inoviqa
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
