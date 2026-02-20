/**
 * ContactV3 Template
 * Brand-building contact page with form and comprehensive info
 *
 * Sections:
 * - Hero: Contact headline with full-width image
 * - Contact Form: Render-powered form
 * - Contact Info: Detailed contact information
 * - Map: Placeholder for map integration
 *
 * Layout: Set3 (brand-building)
 * Pattern: Monolithic (includes header/footer via layout)
 *
 * Props:
 * - content: Object containing section data (hero, contact, form)
 * - meta: Object containing page metadata (title, description, etc.)
 */

import { motion } from 'motion/react';
import ContactForm from '../../components/sections/contact/ContactForm';
import Set3 from '../../layouts/Set3';

export default function ContactV3({ content, meta }) {
  const { hero, contact } = content || {};

  return (
    <Set3 meta={meta} content={content}>
      {/* HERO SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        id="hero"
        className="relative bg-background py-20 md:py-32"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-5xl md:text-6xl text-foreground leading-tight mb-6">
              {hero?.headline || 'Let\'s Connect'}
            </h1>
            <p className="font-body text-xl text-foreground-muted mb-8">
              {hero?.subheadline || 'We\'re here to help. Reach out with any questions or to get started with our services.'}
            </p>
          </div>
        </div>

        {/* Full-width hero image */}
        {hero?.image && (
          <div className="relative mt-12 md:mt-16 max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
            <img
              src={hero.image}
              alt={hero?.altText || hero?.headline}
              className="w-full h-auto object-cover max-h-[60vh] md:max-h-[70vh] rounded-lg"
            />
          </div>
        )}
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
              <h2 className="font-heading text-2xl text-foreground mb-2">
                Send a Message
              </h2>
              <p className="font-body text-foreground-muted mb-6">
                Fill out form below and we'll get back to you shortly.
              </p>

              {/* React ContactForm with Motion animations (from Plan 10-03) */}
              <ContactForm content={content} client:load />
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-heading text-2xl text-foreground mb-6">
                  Get in Touch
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
                        <h3 className="font-heading text-foreground font-medium mb-1">Visit Us</h3>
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

              {/* Info Cards */}
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="bg-primary/5 border border-primary/20 rounded-lg p-6"
                >
                  <h3 className="font-heading text-foreground font-medium mb-2">
                    Quick Response
                  </h3>
                  <p className="font-body text-foreground-muted text-sm">
                    Most inquiries receive a response within 24 hours during business days.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                  className="bg-primary/5 border border-primary/20 rounded-lg p-6"
                >
                  <h3 className="font-heading text-foreground font-medium mb-2">
                    Need Help Now?
                  </h3>
                  <p className="font-body text-foreground-muted text-sm">
                    For urgent matters, please call us directly during business hours.
                  </p>
                </motion.div>
              </div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="bg-surface border border-border rounded-lg overflow-hidden"
              >
                <div className="w-full h-64 bg-background-secondary flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-12 h-12 text-foreground-muted mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="font-body text-foreground-muted text-sm">
                      Map integration coming soon
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CONTACT FORM & INFO SECTION */}
      <section id="contact-section" className="py-16 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-surface border border-border rounded-lg p-8">
              <h2 className="font-heading text-2xl text-foreground mb-2">
                Send a Message
              </h2>
              <p className="font-body text-foreground-muted mb-6">
                Fill out the form below and we'll get back to you shortly.
              </p>

              {/* Render Form */}
              <form
                action={content.form?.actionUrl || '#'}
                method="POST"
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                    placeholder="john.doe@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                  >
                    <option value="">Select a topic</option>
                    <option value="general">General Inquiry</option>
                    <option value="support">Customer Support</option>
                    <option value="sales">Sales & Pricing</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-foreground"
                    placeholder="Tell us more about how we can help you..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-lg font-body font-medium hover:bg-primary-hover transition-colors duration-normal"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-heading text-2xl text-foreground mb-6">
                  Get in Touch
                </h2>

                <div className="space-y-6">
                  {contact?.phone && (
                    <div className="flex items-start space-x-4">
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
                    </div>
                  )}

                  {contact?.email && (
                    <div className="flex items-start space-x-4">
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
                    </div>
                  )}

                  {contact?.address && (
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-heading text-foreground font-medium mb-1">Visit Us</h3>
                        <p className="font-body text-foreground-muted">{contact.address}</p>
                      </div>
                    </div>
                  )}

                  {contact?.hours && (
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-heading text-foreground font-medium mb-1">Business Hours</h3>
                        <p className="font-body text-foreground-muted">{contact.hours}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Info Cards */}
              <div className="space-y-4">
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                  <h3 className="font-heading text-foreground font-medium mb-2">
                    Quick Response
                  </h3>
                  <p className="font-body text-foreground-muted text-sm">
                    Most inquiries receive a response within 24 hours during business days.
                  </p>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                  <h3 className="font-heading text-foreground font-medium mb-2">
                    Need Help Now?
                  </h3>
                  <p className="font-body text-foreground-muted text-sm">
                    For urgent matters, please call us directly during business hours.
                  </p>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-surface border border-border rounded-lg overflow-hidden">
                <div className="w-full h-64 bg-background-secondary flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-12 h-12 text-foreground-muted mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="font-body text-foreground-muted text-sm">
                      Map integration coming soon
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Set3>
  );
}
