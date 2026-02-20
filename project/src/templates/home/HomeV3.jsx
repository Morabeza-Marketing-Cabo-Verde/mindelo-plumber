/**
 * HomeV3 Template
 * Brand-building, story-focused landing page template with monolithic structure
 *
 * Sections:
 * - Hero: Emotional connection with mission/values headline, brand story, minimal CTA, full-width image
 * - Story: Brand narrative with founding story, timeline, and emotional tone
 * - Values: Core values in grid with icons
 * - Team: Team member profiles with photos, names, roles, bios
 * - Gallery: Image gallery with hover effects
 * - Community: Social proof, testimonials, impact metrics
 * - Contact: Warm contact information with address and social links
 *
 * Layout: Set3 (brand-building)
 * Pattern: Monolithic (includes header/footer via layout)
 *
 * Props:
 * - content: Object containing section data (hero, story, values, team, gallery, community, contact)
 * - meta: Object containing page metadata (title, description, etc.)
 */

import { UI } from '../../components/registry';
import Set3 from '../../layouts/Set3';

export default function HomeV3({ content, meta }) {
  const { hero, story, values, team, gallery, community, contact } = content || {};

  return (
    <Set3 meta={meta} content={content}>
      {/* HERO SECTION */}
      <section id="hero" className="relative bg-background py-20 md:py-32">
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

        {/* Full-width hero image with overlay - centered and fitted to viewport */}
        {hero?.image && (
          <div className="relative mt-12 md:mt-16 max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
            <img
              src={hero.image}
              alt={hero?.altText || `${meta?.client} - ${hero?.headline}`}
              className="w-full h-auto object-cover max-h-[60vh] md:max-h-[70vh]"
            />
          </div>
        )}
      </section>

      {/* STORY SECTION - Image top, content centered underneath */}
      <section id="story" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {story?.image && (
            <div className="mb-8 flex justify-center">
              <img src={story.image} alt={story?.title} className="w-full h-auto max-h-[60vh] md:max-h-[70vh] object-cover rounded-lg" />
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
      </section>

      {/* VALUES SECTION - 4 cards in 2x2 layout */}
      <section id="values" className="py-16 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-12">
            {values?.title}
          </h2>
 
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values?.items?.map((value, index) => (
              <div
                key={index}
                className="bg-surface border border-border rounded-lg p-8 hover:border-border-focus transition-colors duration-normal"
              >
                <div className="mb-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center">
                    {value.icon ? (
                      <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={value.icon} />
                      </svg>
                    ) : (
                      <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
                <h3 className="font-heading text-xl text-foreground mb-3">{value.title}</h3>
                <p className="font-body text-foreground-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section id="team" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-4">
            {team?.title}
          </h2>
          {team?.subtitle && (
            <p className="font-body text-xl text-foreground-muted text-center mb-12">
              {team.subtitle}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team?.members?.map((member, index) => (
              <div
                key={index}
                className="bg-surface border border-border rounded-lg overflow-hidden hover:border-border-focus transition-colors duration-normal"
              >
                {member.photo && (
                  <div className="aspect-video bg-background-secondary">
                    <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="font-heading text-xl text-foreground mb-1">{member.name}</h3>
                  <p className="font-body text-primary mb-4">{member.role}</p>
                  <p className="font-body text-foreground-muted">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="py-16 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-12">
            {gallery?.title}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery?.items?.map((image, index) => (
              <div
                key={index}
                className="aspect-square bg-surface border border-border rounded-lg overflow-hidden hover:border-border-focus transition-colors duration-normal group cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-normal"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY SECTION - Content centered */}
      <section id="community" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground text-center mb-4">
            {community?.title}
          </h2>
          {community?.text && (
            <p className="font-body text-xl text-foreground-muted text-center mb-12 max-w-4xl mx-auto">
              {community.text}
            </p>
          )}

          {/* Impact metrics */}
          {community?.metrics && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              {community.metrics.map((metric, index) => (
                <div key={index} className="text-center">
                  <div className="font-heading text-4xl text-primary mb-2">{metric.value}</div>
                  <div className="font-body text-foreground-muted">{metric.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Community testimonials */}
          {community?.testimonials && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {community.testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors duration-normal"
                >
                  <div className="mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-heading font-semibold">
                      {testimonial.name?.charAt(0)}
                    </div>
                  </div>
                  <p className="font-body text-foreground-muted mb-4">"{testimonial.text}"</p>
                  <p className="font-heading text-foreground font-medium">{testimonial.name}</p>
                  {testimonial.location && (
                    <p className="font-body text-foreground-muted text-sm">{testimonial.location}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-16 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
                {contact?.title}
              </h2>
              <p className="font-body text-xl text-foreground-muted">
                {contact?.subtitle}
              </p>
            </div>

            <div className="space-y-6">
              {contact?.phone && (
                <div className="flex items-center justify-center space-x-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href={`tel:${contact.phone}`} className="font-body text-lg text-foreground hover:text-primary">
                    {contact.phone}
                  </a>
                </div>
              )}

              {contact?.email && (
                <div className="flex items-center justify-center space-x-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href={`mailto:${contact.email}`} className="font-body text-lg text-foreground hover:text-primary">
                    {contact.email}
                  </a>
                </div>
              )}

              {contact?.address && (
                <div className="flex items-center justify-center space-x-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="font-body text-lg text-foreground">{contact.address}</span>
                </div>
              )}

              {/* Social media links */}
              {contact?.social && (
                <div className="flex items-center justify-center space-x-6 pt-6">
                  {contact.social.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-surface border border-border rounded-lg p-3 hover:border-border-focus transition-colors duration-normal"
                    >
                      <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                        <path d={social.icon} />
                      </svg>
                    </a>
                  ))}
                </div>
              )}

              {/* Map placeholder */}
              {contact?.map && (
                <div className="bg-surface border border-border rounded-lg overflow-hidden h-64 flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-12 h-12 text-primary mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0121 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    <p className="font-body text-foreground-muted">Map placeholder</p>
                  </div>
                </div>
              )}
             </div>
           </div>
         </div>
       </section>

      {/* CONTACT FORM - Render Form */}
      <UI.ContactForm content={content} />
    </Set3>
  );
}
