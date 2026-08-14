import React, { useState, useEffect } from 'react';
import { profileData } from '../data/portfolioData';
import { Download, Menu, X, Cpu } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '01 ABOUT', href: '#about' },
    { name: '02 PROJECTS', href: '#projects' },
    { name: '03 RESEARCH', href: '#research' },
    { name: '04 EXPERIENCE', href: '#experience' },
    { name: '05 SKILLS', href: '#skills' },
    { name: '06 CONTACT', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-obsidian-950/85 backdrop-blur-md border-b border-cyan-glow/15 py-3 shadow-lg shadow-black/40'
          : 'bg-transparent py-5 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded bg-obsidian-900 border border-cyan-glow/30 flex items-center justify-center text-cyan-glow group-hover:border-cyan-glow transition-colors">
            <Cpu className="w-5 h-5 animate-pulse-slow" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-sm font-bold tracking-wider text-white group-hover:text-cyan-glow transition-colors">
              DHANUSH KANNAN
            </span>
            <span className="font-mono text-[10px] text-steel-400 tracking-widest uppercase">
              ROBOTICS & AUTOMATION
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-mono text-xs text-steel-300 hover:text-cyan-glow tracking-wider transition-colors py-1 relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-glow transition-all duration-200 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={profileData.cvPath}
            download="DHANUSH_CV.pdf"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded bg-obsidian-900 border border-cyan-glow/40 hover:border-cyan-glow text-cyan-glow font-mono text-xs tracking-wider transition-all hover:shadow-[0_0_15px_rgba(0,240,255,0.25)] hover:bg-cyan-glow/10"
          >
            <Download className="w-3.5 h-3.5" />
            <span>DOWNLOAD CV</span>
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded bg-obsidian-900 border border-white/10 text-steel-300 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-obsidian-950/95 backdrop-blur-xl border-b border-cyan-glow/20 px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block font-mono text-sm text-steel-300 hover:text-cyan-glow py-2 border-b border-white/5"
            >
              {link.name}
            </a>
          ))}
          <a
            href={profileData.cvPath}
            download="DHANUSH_CV.pdf"
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-cyan-glow/10 border border-cyan-glow text-cyan-glow font-mono text-xs tracking-wider mt-4"
          >
            <Download className="w-4 h-4" />
            <span>DOWNLOAD CV</span>
          </a>
        </div>
      )}
    </header>
  );
}
