// Design: Dark Luxury Antiquarian
// Sticky navbar: logo left, menu center, social icons right
// Transparent on top, solid dark on scroll

import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";

const SOCIAL_LINKS = [
  {
    name: "YouTube",
    url: "https://www.youtube.com/@mhaththep",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
  {
    name: "LINE",
    url: "https://line.me/ti/p/mhaththep",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
      </svg>
    ),
  },
];

const NAV_LINKS = [
  { label: "เช่าวัตถุมงคล", href: "/products" },
  { label: "สินค้าอื่นๆ", href: "/products/others" },
  { label: "บัตรรับรอง", href: "/certified-amulets" },
  { label: "เกี่ยวกับเรา", href: "/about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a0a0a]/95 backdrop-blur-md shadow-lg shadow-black/50" : "bg-[#0a0a0a]/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 max-w-[1280px]">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full border-2 border-[#c9a227] flex items-center justify-center bg-[#1a1a1a] group-hover:border-[#e8a020] transition-colors">
                <span className="text-[#c9a227] font-bold text-sm font-['Playfair_Display']">M</span>
              </div>
              <span className="text-[#f0e8d8] font-semibold text-sm hidden sm:block" style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
                เอ็ม หัตถ์เทพ
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`px-4 py-2 text-sm rounded transition-all duration-150 relative group ${
                    location === link.href || location.startsWith(link.href + "/")
                      ? "text-[#c9a227]"
                      : "text-[#f0e8d8]/80 hover:text-[#c9a227]"
                  }`}
                  style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-[#c9a227] transition-all duration-200 ${
                      location === link.href || location.startsWith(link.href + "/")
                        ? "w-4/5"
                        : "w-0 group-hover:w-4/5"
                    }`}
                  />
                </span>
              </Link>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="hidden md:flex items-center gap-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                title={social.name}
                className="w-8 h-8 rounded-full border border-[#333] flex items-center justify-center text-[#f0e8d8]/60 hover:text-[#c9a227] hover:border-[#c9a227] transition-all duration-150"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Admin Link */}
          <Link href="/admin">
            <span className="hidden md:inline-block px-3 py-2 text-xs font-semibold text-[#c9a227] hover:text-[#e8a020] transition-colors" style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
              Admin
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#f0e8d8] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#222] py-4">
            <nav className="flex flex-col gap-1 mb-4">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className={`block px-4 py-3 text-sm rounded transition-colors ${
                      location === link.href
                        ? "text-[#c9a227] bg-[#c9a227]/10"
                        : "text-[#f0e8d8]/80 hover:text-[#c9a227] hover:bg-[#c9a227]/5"
                    }`}
                    style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-3 px-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.name}
                  className="w-8 h-8 rounded-full border border-[#333] flex items-center justify-center text-[#f0e8d8]/60 hover:text-[#c9a227] hover:border-[#c9a227] transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
