/**
 * HeaderV3 - Full-width header with social proof
 * Layout Set3 baseline: Brand-building with social proof stats
 */
import { useState, useEffect } from 'react';
import { UI } from '@/components/registry';

export default function HeaderV3({ meta, content }) {
  const { Header, Footer, Features, Services, ContactForm, SocialIcons } = UI;
  const socialLinks = meta?.social || {};
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show header when scrolling up 5px or at top
      if (currentScrollY < lastScrollY - 5 || currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY + 5) {
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Filter out "Services" from navigation
  const navigation = content.navigation?.filter(item => item.label !== 'Services') || [];

  return (
    <>
      {/* Social Proof Bar */}
      {content.stats && content.stats.length > 0 && (
        <div className={`
          fixed top-0 left-0 right-0 z-50
          bg-primary text-primary-foreground py-3
          transition-transform duration-300 ease-in-out
          ${isVisible ? 'translate-y-0' : '-translate-y-full'}
        `}>
          <div className="w-[80%] mx-auto px-6 text-center">
            <span className="text-sm font-medium">
              {content.stats[0].value} {content.stats[0].label}
            </span>
          </div>
        </div>
      )}

      {/* Main Header */}
      <header
        className={`
          fixed top-[3.5rem] md:top-0 left-0 right-0 z-40
          transition-transform duration-300 ease-in-out
          ${isVisible ? 'translate-y-0' : '-translate-y-full'}
          flex justify-between items-center py-6 px-8 bg-background border-b
        `}
      >
        <div className="w-[80%] mx-auto flex justify-between items-center">
          {/* Logo */}
          {meta.logoUrl && (
            <a href="/" className="flex items-center">
              <img
                src={meta.logoUrl}
                alt={meta.title || 'Logo'}
                className="h-10 w-auto"
              />
            </a>
          )}

          {/* Navigation */}
          <nav className="flex items-center gap-6">
            {navigation.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}

            {/* Social Media Icons */}
            <SocialIcons
              facebook={socialLinks.facebook}
              instagram={socialLinks.instagram}
              twitter={socialLinks.twitter}
              linkedin={socialLinks.linkedin}
              className="hidden md:flex"
            />

            {/* CTA Button */}
            {content.hero?.cta && (
              <a
                href={content.hero.cta.link}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity"
              >
                {content.hero.cta.text}
              </a>
            )}
          </nav>
        </div>
      </header>
    </>
  );
}
