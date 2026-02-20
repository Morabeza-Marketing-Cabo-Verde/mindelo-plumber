/**
 * FooterV4 - Kinetic Brutalist Footer
 * Aggressive brutalist design with hard color inversion
 * Acid yellow background with black text
 * Massive typography, sharp borders, relentless energy
 */
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { UI } from '@/components/registry';

export default function FooterV4({ meta, content }) {
  const socialLinks = meta?.social || {};

  return (
    <footer className="bg-primary text-primary-foreground py-20 border-t-2 border-primary">
      <div className="w-full px-6">
        {/* Massive Company Name */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-[clamp(3rem,8vw,8rem)] font-bold uppercase tracking-tighter leading-none animate-fade-up">
            {content.footer?.company}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16 max-w-7xl mx-auto">
          {/* Section 1: Quick Links */}
          <div>
            <h3 className="font-heading text-xl font-bold uppercase tracking-tighter mb-6 hover:translate-x-2 transition-transform">
              NAVIGATE
            </h3>
            {content.footer?.links && (
              <div className="space-y-4">
                {content.footer.links.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="block text-sm font-bold uppercase tracking-wider hover:translate-x-4 hover:text-background transition-all duration-300"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ArrowUpRight size={14} />
                      {link.text}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Section 2: Emergency */}
          <div className="bg-background text-foreground border-2 border-primary p-8 hover:scale-105 hover:bg-primary hover:text-primary-foreground hover:border-background transition-all duration-300 group">
            <h3 className="font-heading text-xl font-bold uppercase tracking-tighter mb-4 group-hover:text-primary-foreground">
              EMERGENCY
            </h3>
            {content.contact?.emergencyPhone && (
              <a
                href={`tel:${content.contact.emergencyPhone}`}
                className="inline-flex items-center gap-3 text-2xl font-bold uppercase tracking-tighter hover:translate-x-2 transition-transform"
              >
                <Phone size={24} />
                {content.contact.emergencyPhone}
              </a>
            )}
            {content.contact?.hours && (
              <p className="footer-contact-text uppercase tracking-widest mt-4">
                🕐 {content.contact.hours}
              </p>
            )}
          </div>

          {/* Section 3: Contact Info */}
          {content.contact && (
            <div>
              <h3 className="font-heading text-xl font-bold uppercase tracking-tighter mb-6">
                CONTACT
              </h3>
              <div className="space-y-6">
                {content.contact.phone && (
                  <a
                    href={`tel:${content.contact.phone}`}
                    className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-wider hover:translate-x-2 transition-transform"
                  >
                    <Phone size={18} />
                    {content.contact.phone}
                  </a>
                )}
                {content.contact.email && (
                  <a
                    href={`mailto:${content.contact.email}`}
                    className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-wider hover:translate-x-2 transition-transform"
                  >
                    <Mail size={18} />
                    {content.contact.email}
                  </a>
                )}
                {content.contact.address && (
                  <p className="footer-contact-text uppercase tracking-widest flex items-center gap-2">
                    <MapPin size={14} />
                    {content.contact.address}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Section 4: Social */}
          <div>
            <h3 className="font-heading text-xl font-bold uppercase tracking-tighter mb-6">
              SOCIAL
            </h3>
            <SocialIcons
              facebook={socialLinks.facebook}
              instagram={socialLinks.instagram}
              twitter={socialLinks.twitter}
              linkedin={socialLinks.linkedin}
              className="flex flex-wrap gap-4"
            />
          </div>
        </div>

        {/* Massive Bottom Bar */}
        <div className="border-t-2 border-background pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            {content.footer?.year && (
              <p className="text-xs font-bold uppercase tracking-widest">
                © {content.footer.year} {content.footer?.company || ''}. ALL RIGHTS RESERVED.
              </p>
            )}

            {/* Animated Marquee Text */}
            <div className="overflow-hidden whitespace-nowrap max-w-xl">
              <p className="inline-block animate-marquee text-sm font-bold uppercase tracking-wider">
                24/7 EMERGENCY SERVICE • LICENSED & INSURED • QUALITY GUARANTEE •
                24/7 EMERGENCY SERVICE • LICENSED & INSURED • QUALITY GUARANTEE •
                24/7 EMERGENCY SERVICE • LICENSED & INSURED • QUALITY GUARANTEE •
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
