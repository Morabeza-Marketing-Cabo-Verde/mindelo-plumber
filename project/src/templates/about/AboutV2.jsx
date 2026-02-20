/**
 * AboutV2 Template
 * Conversion-focused about page with emphasis on trust and benefits
 *
 * Sections:
 * - Hero: Strong value proposition with image
 * - Benefits: Key benefits with icons
 * - Testimonials: Customer testimonials
 * - Stats: Key statistics/metrics
 * - Contact: Contact information with CTA
 *
 * Layout: Set2 (conversion-focused)
 * Pattern: Monolithic (includes header/footer via layout)
 *
 * Props:
 * - content: Object containing section data (hero, benefits, testimonials, stats, contact)
 * - meta: Object containing page metadata (title, description, etc.)
 */

import { motion } from 'motion/react';
import Set2 from '../../layouts/Set2';

export default function AboutV2({ content, meta }) {
  const { hero, benefits, testimonials, stats, contact } = content || {};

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-heading text-5xl md:text-6xl text-foreground leading-tight mb-6">
                {hero?.headline}
              </h1>
              <p className="font-body text-xl text-foreground-muted mb-8">
                {hero?.subheadline}
              </p>

              {hero?.cta && (
                <a
                  href={hero.cta.link || '#contact'}
                  className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 rounded-lg font-body font-medium hover:bg-primary-hover transition-colors duration-normal"
                >
                  {hero.cta.text}
                </a>
              )}
            </div>

            <div className="hidden lg:block">
              <img src={hero?.image} alt={hero?.altText || `${meta?.client} - ${hero?.headline}`} className="w-full h-auto rounded-lg" />
            </div>
          </div>
        </div>
      </motion.section>

      {/* BENEFITS SECTION */}
      <section id="benefits" className="py-16 bg-background-secondary">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-12">
            {benefits?.title}
          </h2>
          {benefits?.subtitle && (
            <p className="font-body text-lg text-foreground-muted text-center mb-12 max-w-2xl mx-auto">
              {benefits.subtitle}
            </p>
          )}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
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
            {benefits?.items?.map((item, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
              >
                <h3 className="font-heading text-xl text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-foreground-muted">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* STATS SECTION */}
      {stats?.items && stats.items.length > 0 && (
        <section id="stats" className="py-16 bg-background">
          <motion.div
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-12">
              {stats?.title || 'Our Impact'}
            </h2>
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.2,
                  },
                },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
            >
              {stats.items.map((item, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, scale: 0.9 },
                    visible: { opacity: 1, scale: 1 },
                  }}
                  className="text-center"
                >
                  <div className="font-heading text-4xl md:text-5xl text-primary mb-2">
                    {item.value}
                  </div>
                  <div className="font-body text-foreground-muted">
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>
      )}

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-16 bg-background-secondary">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-12">
            {testimonials?.title}
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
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
            {testimonials?.items?.map((item, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-heading font-semibold">
                    {item?.name?.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <p className="font-heading text-foreground font-medium">
                      {item?.name}
                    </p>
                    <p className="font-body text-foreground-muted text-sm">
                      {item?.location}
                    </p>
                  </div>
                </div>
                <p className="font-body text-foreground-muted">
                  "{item?.text}"
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* CONTACT CTA SECTION */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        id="contact"
        className="py-20 bg-background"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
              {contact?.title}
            </h2>
            <p className="font-body text-foreground-muted text-lg">
              {contact?.subtitle}
            </p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <a
              href={`tel:${contact?.phone}`}
              className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 rounded-lg font-body font-medium hover:bg-primary-hover transition-colors duration-normal"
            >
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {contact?.phone}
            </a>
            <a
              href={`mailto:${contact?.email}`}
              className="font-body text-lg text-foreground-muted hover:text-primary transition-colors"
            >
              {contact?.email}
            </a>
          </div>
        </div>
      </motion.section>
    </Set2>
  );
}
