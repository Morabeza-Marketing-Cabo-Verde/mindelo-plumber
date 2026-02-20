/**
 * FooterV3 - Full-width footer with newsletter
 * Layout Set3 baseline: Engagement-focused with newsletter signup
 */
import { Phone, Mail } from 'lucide-react';
import { UI } from '@/components/registry';

export default function FooterV3({ meta, content }) {
  const { Header, Footer, Features, Services, ContactForm, SocialIcons } = UI;
  const socialLinks = meta?.social || {};

  return (
    <>
      {/* Newsletter Section - Full Width */}
      <div className="bg-primary text-primary-foreground py-12 px-6">
        <div className="w-[80%] mx-auto text-center">
          <h2 className="text-2xl font-bold mb-2">Subscribe to Updates</h2>
          <p className="text-sm opacity-90 mb-6">
            Get the latest news and updates delivered to your inbox
          </p>
          <form className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-md text-foreground bg-background/10 backdrop-blur border border-primary-foreground/20 placeholder:text-primary-foreground/60"
            />
            <button
              type="submit"
              className="px-6 py-2 rounded-md bg-background text-primary font-medium hover:opacity-90 transition-opacity"
            >
              Subscribe
            </button>
          </form>

          {/* Social Media Icons */}
          <div className="flex justify-center gap-6 mt-6">
            <SocialIcons
              facebook={socialLinks.facebook}
              instagram={socialLinks.instagram}
              twitter={socialLinks.twitter}
              linkedin={socialLinks.linkedin}
              className="flex"
            />
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <footer className="bg-background border-t py-8 px-6">
        <div className="w-[80%] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Section 1: Company Info */}
            <div>
              {content.footer?.company && (
                <p className="font-semibold text-lg text-foreground mb-4">
                  {content.footer.company}
                </p>
              )}
              {content.footer?.links && (
                <div className="space-y-2">
                  {content.footer.links.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.text}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Section 2: Navigation */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
              {content.footer?.links && (
                <div className="space-y-2">
                  {content.footer.links.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.text}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Section 3: Contact Info */}
            {content.contact && (
              <div>
                <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
                <div className="space-y-2">
                  {/* Call Button */}
                  {content.contact.phone && (
                    <a
                      href={`tel:${content.contact.phone}`}
                      className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:opacity-90 transition-opacity mb-2"
                    >
                      <Phone size={16} />
                      <span className="text-sm font-medium">Call</span>
                    </a>
                  )}
                  {/* Mail Button */}
                  {content.contact.email && (
                    <a
                      href={`mailto:${content.contact.email}`}
                      className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:opacity-90 transition-opacity mb-2"
                    >
                      <Mail size={16} />
                      <span className="text-sm font-medium">Email</span>
                    </a>
                  )}
                  {content.contact.address && (
                    <p className="text-sm text-muted-foreground">
                      📍 {content.contact.address}
                    </p>
                  )}
                  {content.contact.hours && (
                    <p className="text-sm text-muted-foreground">
                      🕐 {content.contact.hours}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Copyright */}
          {content.footer?.year && (
            <div className="mt-8 pt-6 border-t text-center text-xs text-muted-foreground">
              © {content.footer.year} {content.footer?.company || ''}. All rights reserved.
            </div>
          )}
        </div>
      </footer>
    </>
  );
}
