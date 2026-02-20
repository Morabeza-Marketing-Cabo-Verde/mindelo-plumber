/**
 * AboutV3 Template
 * Brand-building, story-focused about page
 *
 * Sections:
 * - Hero: Emotional connection with mission and brand story
 * - Story: Detailed brand narrative with timeline
 * - Values: Core values with icons
 * - Team: Team member profiles
 * - Gallery: Work gallery
 * - Community: Community involvement with metrics
 * - Contact: Warm contact information
 *
 * Layout: Set3 (brand-building)
 * Pattern: Monolithic (includes header/footer via layout)
 *
 * Props:
 * - content: Object containing section data (hero, story, values, team, gallery, community, contact)
 * - meta: Object containing page metadata (title, description, etc.)
 */

import { motion } from 'motion/react';
import Set3 from '../../layouts/Set3';

export default function AboutV3({ content, meta }) {
  const { hero, story, values, team, gallery, community, contact } = content || {};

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
              {hero?.headline}
            </h1>
            <p className="font-body text-xl text-foreground-muted mb-8">
              {hero?.subheadline}
            </p>

            {hero?.cta && (
              <a
                href={hero.cta.link || '#story'}
                className="inline-flex items-center bg-primary text-primary-foreground px-6 py-3 rounded-lg font-body font-medium hover:bg-primary-hover transition-colors duration-normal"
              >
                {hero.cta.text}
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* Full-width hero image */}
        {hero?.image && (
          <div className="relative mt-12 md:mt-16 max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
            <img
              src={hero.image}
              alt={hero?.altText || `${meta?.client} - ${hero?.headline}`}
              className="w-full h-auto object-cover max-h-[60vh] md:max-h-[70vh] rounded-lg"
            />
          </div>
        )}
      </motion.section>

      {/* STORY SECTION */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        id="story"
        className="py-20 bg-background"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {story?.image && (
            <div className="mb-8 flex justify-center">
              <img src={story.image} alt={`${meta?.client} - ${story?.title}`} className="w-full h-auto max-h-[60vh] md:max-h-[70vh] object-cover rounded-lg" />
            </div>
          )}

          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-6">
              {story?.title}
            </h2>
            <div className="space-y-4">
              {story?.paragraphs?.map((paragraph, index) => (
                <p key={index} className="font-body text-lg text-foreground-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Timeline */}
            {story?.timeline && (
              <div className="mt-8 space-y-4">
                {story.timeline.map((milestone, index) => (
                  <div key={index} className="flex items-start space-x-4 justify-center">
                    <div className="flex-shrink-0 w-20 font-heading text-primary font-medium">
                      {milestone.year}
                    </div>
                    <div className="font-body text-foreground-muted">{milestone.event}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.section>

      {/* VALUES SECTION */}
      <section id="values" className="py-16 bg-background-secondary">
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
                className="bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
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
      <section id="team" className="py-16 bg-background">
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
            {team?.members?.map((member, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
              >
                <div className="flex items-start mb-4">
                  <img
                    src={member.photo}
                    alt={`${meta?.client} - ${member.name} ${member.role}`}
                    className="w-24 h-24 object-cover rounded-lg mr-4"
                  />
                  <div>
                    <h3 className="font-heading text-xl text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="font-body text-primary font-medium">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="font-body text-foreground-muted text-sm">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* GALLERY SECTION */}
      {gallery?.items && gallery.items.length > 0 && (
        <section id="gallery" className="py-16 bg-background-secondary">
          <motion.div
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-12">
              {gallery?.title || 'Our Work'}
            </h2>
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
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
              {gallery.items.map((image, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, scale: 0.9 },
                    visible: { opacity: 1, scale: 1 },
                  }}
                  className="aspect-square overflow-hidden rounded-lg hover:opacity-90 transition-opacity"
                >
                  <img
                    src={image}
                    alt={`${meta?.client} - Gallery image ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>
      )}

      {/* COMMUNITY SECTION */}
      {community?.text && (
        <section id="community" className="py-16 bg-background">
          <motion.div
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-12">
              {community?.title || 'Community Involvement'}
            </h2>
            <div className="max-w-3xl mx-auto text-center">
              <p className="font-body text-lg text-foreground-muted mb-12">
                {community.text}
              </p>

              {/* Metrics */}
              {community?.metrics && community.metrics.length > 0 && (
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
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
                  {community.metrics.map((metric, index) => (
                    <motion.div
                      key={index}
                      variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: { opacity: 1, y: 0 },
                      }}
                      className="bg-surface border border-border rounded-lg p-6"
                    >
                      <div className="font-heading text-3xl text-primary mb-2">
                        {metric.value}
                      </div>
                      <div className="font-body text-foreground-muted">
                        {metric.label}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Testimonials */}
              {community?.testimonials && community.testimonials.length > 0 && (
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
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
                  {community.testimonials.map((testimonial, index) => (
                    <motion.div
                      key={index}
                      variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: { opacity: 1, y: 0 },
                      }}
                      className="bg-surface border border-border rounded-lg p-6 text-left"
                    >
                      <p className="font-body text-foreground-muted mb-4">
                        "{testimonial.text}"
                      </p>
                      <div className="text-sm">
                        <div className="font-heading text-foreground font-medium">
                          {testimonial.name}
                        </div>
                        <div className="font-body text-foreground-muted">
                          {testimonial.location}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>
        </section>
      )}

      {/* CONTACT SECTION */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        id="contact"
        className="py-16 bg-background-secondary"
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <a
              href={`tel:${contact?.phone}`}
              className="flex flex-col items-center justify-center bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
            >
              <svg className="w-8 h-8 text-primary mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-body text-foreground font-medium">{contact?.phone}</span>
            </a>
            <a
              href={`mailto:${contact?.email}`}
              className="flex flex-col items-center justify-center bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
            >
              <svg className="w-8 h-8 text-primary mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-body text-foreground font-medium">{contact?.email}</span>
            </a>
            {contact?.address && (
              <div className="flex flex-col items-center justify-center bg-surface border border-border rounded-lg p-6">
                <svg className="w-8 h-8 text-primary mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="font-body text-foreground font-medium text-center">{contact.address}</span>
              </div>
            )}
          </div>
        </div>
      </motion.section>
    </Set3>
  );
}
