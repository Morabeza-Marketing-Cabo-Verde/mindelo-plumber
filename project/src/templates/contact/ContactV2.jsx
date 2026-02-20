/**
 * ContactV2 Template
 * Conversion-focused contact page with form and direct contact info
 *
 * Sections:
 * - Hero: Contact headline with CTA
 * - Contact Form: Render-powered form
 * - Direct Contact: Phone and email CTA
 *
 * Layout: Set2 (conversion-focused)
 * Pattern: Monolithic (includes header/footer via layout)
 *
 * Props:
 * - content: Object containing section data (hero, contact, form)
 * - meta: Object containing page metadata (title, description, etc.)
 */

import { motion } from 'motion/react';
import ContactForm from '../../components/sections/contact/ContactForm';
import Set2 from '../../layouts/Set2';

export default function ContactV2({ content, meta }) {
  const { hero, contact } = content || {};

  return (
    <Set2 meta={meta} content={content}>
      {/* HERO SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        id="hero"
        className="bg-background py-20 md:py-32"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl md:text-6xl text-foreground leading-tight mb-6">
            {hero?.headline || 'Get in Touch'}
          </h1>
          <p className="font-body text-xl text-foreground-muted max-w-2xl mx-auto mb-8">
            {hero?.subheadline || 'Ready to get started? Fill out the form below or contact us directly.'}
          </p>

          {/* Direct Contact CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${contact?.phone}`}
              className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 rounded-lg font-body font-medium hover:bg-primary-hover transition-colors duration-normal"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Now
            </a>
            <a
              href={`mailto:${contact?.email}`}
              className="inline-flex items-center justify-center bg-surface border border-border text-foreground px-8 py-4 rounded-lg font-body font-medium hover:border-border-focus transition-colors duration-normal"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send Email
            </a>
          </div>
        </div>
      </motion.section>

      {/* CONTACT FORM & INFO SECTION */}
      <section id="contact-section" className="py-16 bg-background-secondary">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-surface border border-border rounded-lg p-8">
              <h2 className="font-heading text-2xl text-foreground mb-6">
                Send us a message
              </h2>

              {/* React ContactForm with Motion animations (from Plan 10-03) */}
              <ContactForm content={content} client:load />
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-heading text-2xl text-foreground mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  {contact?.phone && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                      className="flex items-start space-x-4"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-heading text-foreground font-medium mb-1">Phone</h3>
                        <a href={`tel:${contact.phone}`} className="font-body text-foreground-muted hover:text-primary transition-colors">
                          {contact.phone}
                        </a>
                      </div>
                    </motion.div>
                  )}

                  {contact?.email && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className="flex items-start space-x-4"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-heading text-foreground font-medium mb-1">Email</h3>
                        <a href={`mailto:${contact.email}`} className="font-body text-foreground-muted hover:text-primary transition-colors">
                          {contact.email}
                        </a>
                      </div>
                    </motion.div>
                  )}

                  {contact?.address && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 }}
                      className="flex items-start space-x-4"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-heading text-foreground font-medium mb-1">Address</h3>
                        <p className="font-body text-foreground-muted">{contact.address}</p>
                      </div>
                    </motion.div>
                  )}

                  {contact?.hours && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                      className="flex items-start space-x-4"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-heading text-foreground font-medium mb-1">Business Hours</h3>
                        <p className="font-body text-foreground-muted">{contact.hours}</p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Quick Response Note */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="bg-primary/5 border border-primary/20 rounded-lg p-6"
              >
                <div className="flex items-start space-x-3">
                  <svg className="w-6 h-6 text-primary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h3 className="font-heading text-foreground font-medium mb-2">
                      Quick Response Guaranteed
                    </h3>
                    <p className="font-body text-foreground-muted text-sm">
                      We typically respond to all inquiries within 24 hours during business days.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>
    </Set2>
  );
}
