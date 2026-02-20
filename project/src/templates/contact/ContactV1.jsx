/**
 * ContactV1 Template
 * Standard contact page with Render-powered form
 *
 * Sections:
 * - Hero: Contact page headline and subheadline
 * - Contact Form: Render-powered contact form
 * - Contact Info: Phone, email, address, hours
 *
 * Layout: Set1 (minimal navigation)
 * Pattern: Monolithic (includes header/footer via layout)
 *
 * Props:
 * - content: Object containing section data (hero, contact, form)
 * - meta: Object containing page metadata (title, description, etc.)
 */

import { motion } from 'motion/react';
import ContactForm from '../../components/sections/contact/ContactForm';
import Set1 from '../../layouts/Set1';

export default function ContactV1({ content, meta }) {
  const { hero, contact } = content || {};

  return (
    <Set1 meta={meta} content={content}>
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
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
            {hero?.headline || 'Contact Us'}
          </h1>
          <p className="font-body text-lg text-foreground-muted max-w-2xl mx-auto">
            {hero?.subheadline || 'We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.'}
          </p>
        </div>
      </motion.section>

      {/* CONTACT FORM SECTION */}
      <section id="contact-form" className="py-16 bg-background-secondary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface border border-border rounded-lg p-8">
            <h2 className="font-heading text-2xl text-foreground mb-6">
              Send us a message
            </h2>

            {/* React ContactForm with Motion animations (from Plan 10-03) */}
            <ContactForm content={content} client:load />
          </div>
        </div>
      </section>

      {/* CONTACT INFO SECTION */}
      <section id="contact-info" className="py-16 bg-background">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.2,
                },
              },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {contact?.phone && (
              <motion.a
                href={`tel:${contact.phone}`}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="flex flex-col items-center text-center hover:text-primary transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="font-heading text-foreground font-medium mb-1">Phone</h3>
                <p className="font-body text-foreground-muted">{contact.phone}</p>
              </motion.a>
            )}

            {contact?.email && (
              <motion.a
                href={`mailto:${contact.email}`}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="flex flex-col items-center text-center hover:text-primary transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-heading text-foreground font-medium mb-1">Email</h3>
                <p className="font-body text-foreground-muted">{contact.email}</p>
              </motion.a>
            )}

            {contact?.address && (
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="font-heading text-foreground font-medium mb-1">Address</h3>
                <p className="font-body text-foreground-muted">{contact.address}</p>
              </motion.div>
            )}

            {contact?.hours && (
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-heading text-foreground font-medium mb-1">Hours</h3>
                <p className="font-body text-foreground-muted">{contact.hours}</p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </section>
    </Set1>
  );
}
