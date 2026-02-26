import { useState, useEffect } from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  Play,
  Apple,
} from "lucide-react";

const navigationLinks = [
  { label: "About Us", href: "#" },
  { label: "FAQs", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Blog", href: "#" },
];

const highlightLinks = [
  { label: "Apartment", href: "#" },
  { label: "My Houses", href: "#" },
  { label: "Condos", href: "#" },
  { label: "Villas", href: "#" },
];

const agentLinks = [
  { label: "Agency List", href: "#" },
  { label: "Agency Details", href: "#" },
  { label: "Agents List", href: "#" },
  { label: "Agent Details", href: "#" },
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const footer = document.getElementById("site-footer");
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer
        id="site-footer"
        className="relative bg-[#1C2333] text-gray-300"
      >
        {/* Decorative top edge */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#00AEEF] via-[#5EB95E] to-[#4F46E5]" />

        <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 lg:px-8">
          <div
            className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
            }}
          >
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <a href="/" className="mb-6 inline-flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#00AEEF]">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#00AEEF]" />
                </div>
                <span className="text-xl font-bold text-white">houzez</span>
              </a>

              <div className="mt-6 flex flex-col gap-4">
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00AEEF]" />
                  <span>Collins Street West, Victoria 8007, Australia.</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 shrink-0 text-[#5EB95E]" />
                  <a
                    href="tel:+12463450695"
                    className="transition-colors hover:text-[#5EB95E]"
                  >
                    +1 246-345-0695
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                  <a
                    href="mailto:info@example.com"
                    className="transition-colors hover:text-[#4F46E5]"
                  >
                    info@example.com
                  </a>
                </div>
              </div>
            </div>

            {/* Navigations */}
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition:
                  "opacity 0.7s ease-out 0.1s, transform 0.7s ease-out 0.1s",
              }}
            >
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
                Navigations
              </h3>
              <ul className="flex flex-col gap-3">
                {navigationLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group relative inline-block text-sm text-gray-400 transition-colors hover:text-[#00AEEF]"
                    >
                      <span>{link.label}</span>
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#00AEEF] transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* The Highlights */}
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition:
                  "opacity 0.7s ease-out 0.2s, transform 0.7s ease-out 0.2s",
              }}
            >
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
                The Highlights
              </h3>
              <ul className="flex flex-col gap-3">
                {highlightLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group relative inline-block text-sm text-gray-400 transition-colors hover:text-[#5EB95E]"
                    >
                      <span>{link.label}</span>
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#5EB95E] transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Agent & Agency */}
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition:
                  "opacity 0.7s ease-out 0.3s, transform 0.7s ease-out 0.3s",
              }}
            >
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
                {"Agent & Agency"}
              </h3>
              <ul className="flex flex-col gap-3">
                {agentLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group relative inline-block text-sm text-gray-400 transition-colors hover:text-[#4F46E5]"
                    >
                      <span>{link.label}</span>
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#4F46E5] transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Download Apps */}
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition:
                  "opacity 0.7s ease-out 0.4s, transform 0.7s ease-out 0.4s",
              }}
            >
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
                Download Apps
              </h3>
              <div className="flex flex-col gap-3">
                {/* Google Play */}
                <a
                  href="#"
                  className="group flex items-center gap-3 rounded-lg border border-gray-600 px-4 py-3 transition-all duration-300 hover:border-[#5EB95E] hover:bg-[#5EB95E]/10"
                >
                  <Play className="h-6 w-6 text-[#5EB95E] transition-transform duration-300 group-hover:scale-110" />
                  <div>
                    <span className="block text-xs text-gray-400">
                      Get it Now
                    </span>
                    <span className="block text-sm font-semibold text-white">
                      Google Play
                    </span>
                  </div>
                </a>

                {/* App Store */}
                <a
                  href="#"
                  className="group flex items-center gap-3 rounded-lg border border-gray-600 px-4 py-3 transition-all duration-300 hover:border-[#00AEEF] hover:bg-[#00AEEF]/10"
                >
                  <Apple className="h-6 w-6 text-[#00AEEF] transition-transform duration-300 group-hover:scale-110" />
                  <div>
                    <span className="block text-xs text-gray-400">
                      Get it Now
                    </span>
                    <span className="block text-sm font-semibold text-white">
                      App Store
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700/50">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row lg:px-8">
            <p className="text-sm text-gray-500">
              {"© 2026 Houzez. All rights reserved by SmartDataSoft."}
            </p>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-600 text-gray-400 transition-all duration-300 hover:scale-110 hover:border-[#00AEEF] hover:bg-[#00AEEF] hover:text-white"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-lg bg-[#00AEEF] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#0095cc]"
        style={{
          opacity: showScrollTop ? 1 : 0,
          pointerEvents: showScrollTop ? "auto" : "none",
          transform: showScrollTop ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.3s, transform 0.3s",
        }}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}
