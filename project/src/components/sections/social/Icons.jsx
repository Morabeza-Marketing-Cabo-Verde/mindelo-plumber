/**
 * SocialIcons Component
 * Social media icon links with accessibility and theme-aware styling
 *
 * Props:
 * - facebook: URL string (optional - renders if provided)
 * - instagram: URL string (optional - renders if provided)
 * - twitter: URL string (optional - renders if provided)
 * - linkedin: URL string (optional - renders if provided)
 * - className: Additional Tailwind classes (optional)
 *
 * Accessibility:
 * - All links have aria-label describing platform name
 * - Icons have proper semantic markup
 * - Hover and focus states for keyboard navigation
 */

import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function SocialIcons({
  facebook,
  instagram,
  twitter,
  linkedin,
  className = '',
}) {
  const socialLinks = [
    { icon: Facebook, href: facebook, label: 'Follow us on Facebook' },
    { icon: Instagram, href: instagram, label: 'Follow us on Instagram' },
    { icon: Twitter, href: twitter, label: 'Follow us on Twitter' },
    { icon: Linkedin, href: linkedin, label: 'Follow us on LinkedIn' },
  ];

  // Filter out empty links (only render links provided in props)
  const visibleLinks = socialLinks.filter((link) => link.href);

  if (visibleLinks.length === 0) {
    return null;
  }

  return (
    <div className={`flex gap-4 ${className}`}>
      {visibleLinks.map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
              className="social-icon text-foreground hover:text-primary transition-colors duration-normal focus:outline-none focus:ring-2 focus:ring-primary rounded-full p-1"
              style={{ '--icon-stroke': '1.5px' }}
        >
          <Icon strokeWidth="var(--icon-stroke, 1.5)" size={24} />
        </a>
      ))}
    </div>
  );
}
