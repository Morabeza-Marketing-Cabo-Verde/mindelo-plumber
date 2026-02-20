/**
 * AboutV1 Template
 * Standard about page template with clean, professional layout
 *
 * Sections:
 * - Hero: Company introduction with headline, subheadline, and image
 * - Story: Brand narrative with founding story and timeline
 * - Values: Core values in grid layout
 * - Team: Team member profiles with photos, names, roles, bios
 * - Contact: Contact information
 *
 * Layout: Set1 (minimal navigation)
 * Pattern: Monolithic (includes header/footer via layout)
 *
 * Props:
 * - content: Object containing section data (hero, story, values, team, contact)
 * - meta: Object containing page metadata (title, description, etc.)
 */

import { motion } from 'motion/react';
import Set1 from '../../layouts/Set1';

export default function AboutV1({ content, meta }) {
  const { hero, story, values, team, contact } = content || {};

  return (
    <Set1 meta={meta} content={content}>
      {/* HERO SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        id="hero"
        className="bg-background py-20 md:py-32"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
                {hero?.headline}
              </h1>
              <p className="font-body text-lg text-foreground-muted mb-8">
                {hero?.subheadline}
              </p>
            </div>
            <div className="hidden lg:block">
              <img src={hero?.image} alt={hero?.altText || `${meta?.client} - ${hero?.headline}`} className="w-full h-auto rounded-lg" />
            </div>
          </div>
        </div>
      </motion.section>

      {/* STORY SECTION */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        id="story"
        className="py-16 bg-background-secondary"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-12">
            {story?.title}
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6 mb-12">
              {story?.paragraphs?.map((paragraph, index) => (
                <p key={index} className="font-body text-lg text-foreground-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Timeline */}
            {story?.timeline && (
              <div className="border-l-4 border-primary pl-6 space-y-6">
                {story.timeline.map((milestone, index) => (
                  <div key={index}>
                    <div className="font-heading text-primary font-semibold text-lg">
                      {milestone.year}
                    </div>
                    <div className="font-body text-foreground-muted">
                      {milestone.event}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.section>

      {/* VALUES SECTION */}
      <section id="values" className="py-16 bg-background">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-12">
            {values?.title}
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.3,
                },
              },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {values?.items?.map((item, index) => (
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

      {/* TEAM SECTION */}
      <section id="team" className="py-16 bg-background-secondary">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-4">
            {team?.title}
          </h2>
          {team?.subtitle && (
            <p className="font-body text-lg text-foreground-muted text-center mb-12 max-w-2xl mx-auto">
              {team.subtitle}
            </p>
          )}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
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
            {team?.members?.map((member, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1 },
                }}
                className="bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
              >
                  <div className="mb-4">
                    <img
                      src={member.photo}
                      alt={`${meta?.client} - ${member.name} ${member.role}`}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                <h3 className="font-heading text-xl text-foreground mb-2">
                  {member.name}
                </h3>
                <p className="font-body text-primary font-medium mb-3">
                  {member.role}
                </p>
                <p className="font-body text-foreground-muted text-sm">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        id="contact"
        className="py-16 bg-background"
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <a
              href={`tel:${contact?.phone}`}
              className="flex items-center justify-center space-x-3 bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
            >
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-body text-lg text-foreground">
                {contact?.phone}
              </span>
            </a>
            <a
              href={`mailto:${contact?.email}`}
              className="flex items-center justify-center space-x-3 bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
            >
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-body text-lg text-foreground">
                {contact?.email}
              </span>
            </a>
          </div>
        </div>
      </motion.section>
    </Set1>
  );
}
