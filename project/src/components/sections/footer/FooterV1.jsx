/**
 * FooterV1 - Minimal links footer
 * Layout Set1 baseline: Clean, focused, minimal links
 */
import { Phone, Mail } from 'lucide-react';
import { UI } from '@/components/registry';

export default function FooterV1({ meta, content }) {
  const { Header, Footer, Features, Services, ContactForm, SocialIcons } = UI;
  const socialLinks = meta?.social || {};

  return (
    <footer className="bg-background border-t py-8 px-6">
      <div className="w-[80%] mx-auto text-center">
        {/* Company Info */}
        {content.footer?.company && (
          <p className="font-semibold text-lg text-foreground mb-2">
            {content.footer.company}
          </p>
        )}

        {/* Footer Links */}
        {content.footer?.links && (
          <div className="flex justify-center gap-6 mb-4">
            {content.footer.links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.text}
              </a>
            ))}
          </div>
        )}

        {/* Contact Buttons */}
        <div className="flex justify-center gap-4 mb-4">
          {content.contact?.phone && (
            <a
              href={`tel:${content.contact.phone}`}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:opacity-90 transition-opacity"
            >
              <Phone size={16} />
              <span className="text-sm font-medium">Call</span>
            </a>
          )}
          {content.contact?.email && (
            <a
              href={`mailto:${content.contact.email}`}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:opacity-90 transition-opacity"
            >
              <Mail size={16} />
              <span className="text-sm font-medium">Email</span>
            </a>
          )}
        </div>

        {/* Social Media Icons */}
        <div className="flex justify-center gap-6 mb-4">
          <SocialIcons
            facebook={socialLinks.facebook}
            instagram={socialLinks.instagram}
            twitter={socialLinks.twitter}
            linkedin={socialLinks.linkedin}
            className="flex"
          />
        </div>

        {/* Copyright */}
        {content.footer?.year && (
          <p className="text-xs text-muted-foreground">
            © {content.footer.year} {content.footer?.company || ''}. All rights reserved.
          </p>
        )}
      </div>
    </footer>
  );
}
