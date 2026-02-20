/**
 * HeaderV4 - Kinetic Brutalist Navigation
 * Massive typography, aggressive hover states, relentless motion
 */
import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';
import { UI } from '@/components/registry';

export default function HeaderV4({ meta, content }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = content?.navigation || [];

  return (
    <header className="bg-background border-b-2 border-border fixed top-0 left-0 right-0 z-sticky transition-all duration-300">
      {/* Noise overlay for brutalist aesthetic */}
      <div className="noise-overlay" style={{ opacity: '0.01', mixBlendMode: 'overlay' }}>
        <div className="noise-overlay-before" />
      </div>

      <div className="max-w-[95vw] mx-auto px-6 py-6 flex items-center justify-between">
        {/* Massive Logo Area */}
        <a href="/" className="group">
          {meta?.logoUrl && (
            <img
              src={meta.logoUrl}
              alt={meta?.client || 'Company'}
              className="h-16 w-auto group-hover:scale-105 transition-transform duration-300"
            />
          )}
        </a>

        {/* Desktop Navigation - Brutalist Uppercase */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="text-lg font-bold uppercase tracking-widest hover:text-primary hover:translate-x-2 transition-all duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Emergency Call Button - Kinetic */}
        <a
          href={`tel:${content?.contact?.phone || ''}`}
          className="hidden lg:inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-lg font-bold uppercase tracking-tighter border-2 border-primary hover:scale-105 hover:bg-background hover:text-primary hover:border-primary active:scale-95 transition-all duration-300"
        >
          <Phone size={24} className="animate-pulse" />
          CALL NOW
        </a>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground border-2 border-primary hover:scale-105 transition-transform"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu - Brutalist Full Screen */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-background z-modal animate-fade-up">
          <div className="h-full flex flex-col p-12 overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground border-2 border-primary"
            >
              <X size={24} />
            </button>

            {/* Mobile Navigation */}
            <nav className="flex flex-col gap-8 mt-16">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-bold uppercase tracking-tighter text-foreground hover:text-primary hover:translate-x-4 transition-all duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Mobile Emergency Call */}
            <div className="mt-auto">
              <a
                href={`tel:${content?.contact?.phone || ''}`}
                className="w-full flex items-center justify-center gap-4 bg-primary text-primary-foreground px-12 py-8 text-3xl font-bold uppercase tracking-tighter border-2 border-primary hover:scale-105 transition-transform"
              >
                <Phone size={40} />
                EMERGENCY CALL
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
