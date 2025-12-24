import React, { useState, useEffect } from "react";

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled || mobileMenuOpen
          ? "bg-slate-950/90 backdrop-blur-xl border-b border-slate-800 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a
          href="#"
          className="text-2xl font-black gradient-text tracking-tighter"
        >
          PS.
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://github.com/princzshukla"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-slate-950 hover:bg-indigo-500 hover:text-white px-5 py-2 rounded-xl text-sm font-bold transition-all transform hover:scale-105"
          >
            GitHub <i className="fa-brands fa-github ml-2"></i>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-200 text-2xl focus:outline-none"
          aria-label="Toggle menu"
        >
          <i
            className={`fa-solid ${
              mobileMenuOpen ? "fa-xmark" : "fa-bars-staggered"
            }`}
          ></i>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-slate-950/95 backdrop-blur-2xl border-b border-slate-800 transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col p-8 gap-6 text-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-xl font-bold text-slate-300 hover:text-white"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://github.com/princzshukla"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg"
          >
            GitHub Profile
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
