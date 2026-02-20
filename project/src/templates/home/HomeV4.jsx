/**
 * HomeV4 Template - KINETIC BRUTALIST
 * Relentless motion, aggressive scale, hard color inversions
 * Typography is image, motion is rhythm, nothing is ever still
 *
 * Sections:
 * - Hero: Massive viewport-width typography with parallax
 * - Marquee Stats: Fast infinite scrolling marquee
 * - Services: Grid with hard color inversion on hover
 * - Features: Sticky cards with aggressive hover effects
 * - Testimonials: Slower marquee rhythm
 * - Contact: Brutalist form with oversized inputs
 *
 * Layout: Set4 (kinetic navigation with HeaderV4 + FooterV4)
 */
import { UI } from '@/components/registry';
import Set4 from '../../layouts/Set4';
import { Phone, ArrowRight, Zap, Shield, Clock, TrendingUp, Star, Mail } from 'lucide-react';

export default function HomeV4({ content, meta }) {
  const { hero, stats, services, features, testimonials, contact, cta } = content || {};

  return (
    <Set4 meta={meta} content={content}>
      {/* Noise Texture Overlay - Kinetic Brutalist Signature */}
      <div className="noise-overlay">
        <div className="noise-overlay-before" />
      </div>

      {/* ==================== HERO SECTION ==================== */}
      <section id="hero" className="relative min-h-screen flex items-center py-32 border-b-2 border-border">
        {/* Massive Background Number */}
        <div className="massive-number absolute top-20 right-10 opacity-10 select-none z-base">
          24/7
        </div>

        <div className="max-w-[95vw] mx-auto px-6 relative z-10">
          {/* Massive Viewport-Width Headline */}
          <h1 className="font-heading font-bold text-[clamp(3rem,12vw,14rem)] uppercase tracking-tighter leading-none text-foreground mb-8 animate-fade-up">
            {hero?.headline}
          </h1>

          {/* Aggressive Scale Subheadline */}
          <p className="font-body text-[clamp(1.125rem,2.5vw,2rem)] text-muted-foreground max-w-3xl mb-12 animate-fade-up">
            {hero?.subheadline}
          </p>

          {/* Primary CTA - Hard Border */}
          {hero?.cta && (
            <a
              href={hero?.cta?.link || '#contact'}
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-12 py-6 text-xl font-bold uppercase tracking-tighter border-2 border-primary hover:scale-105 hover:translate-x-2 active:scale-95 transition-all duration-300 animate-fade-up group"
            >
              {hero?.cta?.text}
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </a>
          )}
        </div>

        {/* Hero Image - Right Side */}
        <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full overflow-hidden">
          <div className="absolute inset-0 bg-muted opacity-30 animate-drift" />
        </div>
      </section>

      {/* ==================== STATS MARQUEE SECTION ==================== */}
      <section id="stats" className="bg-primary text-primary-foreground py-12 border-b-2 border-primary overflow-hidden">
        <div className="marquee-container stats-marquee">
          <div className="marquee-content flex gap-16 items-center">
            {/* Duplicate items for infinite scroll */}
            {[...stats.items, ...stats.items, ...stats.items].map((item, index) => (
              <div key={index} className="flex items-center gap-4 px-8">
                <span className="massive-number-sm font-bold uppercase tracking-tighter text-primary-foreground">
                  {item?.value}
                </span>
                <span className="text-sm font-bold uppercase tracking-widest border-l-2 border-primary-foreground pl-4">
                  {item?.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SERVICES SECTION ==================== */}
      <section id="services" className="py-32 bg-background border-b-2 border-border">
        <div className="max-w-[95vw] mx-auto px-6">
          {/* Massive Section Heading */}
          <h2 className="font-heading font-bold text-[clamp(2.5rem,8vw,10rem)] uppercase tracking-tighter leading-none mb-4 animate-fade-up">
            {services?.title}
          </h2>
          <p className="font-body text-xl text-muted-foreground mb-16 animate-fade-up">
            {services?.subtitle}
          </p>

          {/* Services Grid - Hard Color Inversion on Hover */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services?.items?.map((service, index) => (
              <div
                key={index}
                className="bg-background p-12 border-2 border-border hover:scale-105 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 group"
              >
                <div className="mb-6">
                  {service.icon === 'alert-circle' && <Zap size={48} className="text-primary group-hover:text-primary-foreground" />}
                  {service.icon === 'wrench' && <ArrowRight size={48} className="text-primary group-hover:text-primary-foreground" />}
                  {service.icon === 'shield-check' && <Shield size={48} className="text-primary group-hover:text-primary-foreground" />}
                  {service.icon === 'wind' && <Star size={48} className="text-primary group-hover:text-primary-foreground" />}
                  {service.icon === 'flame' && <TrendingUp size={48} className="text-primary group-hover:text-primary-foreground" />}
                  {service.icon === 'home' && <Clock size={48} className="text-primary group-hover:text-primary-foreground" />}
                </div>
                <h3 className="font-heading text-3xl font-bold uppercase tracking-tighter mb-4">
                  {service?.title}
                </h3>
                <p className="font-body text-lg text-muted-foreground group-hover:text-primary-foreground/80 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  {service?.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FEATURES SECTION - STICKY CARDS ==================== */}
      <section id="features" className="py-32 bg-background-secondary">
        <div className="max-w-[95vw] mx-auto px-6">
          {/* Massive Section Heading */}
          <h2 className="font-heading font-bold text-[clamp(2.5rem,8vw,10rem)] uppercase tracking-tighter leading-none mb-16">
            {features?.title}
          </h2>

          {/* Sticky Feature Cards - Stack & Overlap */}
          <div className="space-y-8">
            {features?.items?.map((feature, index) => (
              <div
                key={index}
                className="sticky-card p-12 hover:scale-105 hover:translate-x-4 transition-all duration-300 group"
                style={{ top: `${8 + index * 8}rem` }}
              >
                <h3 className="font-heading text-4xl font-bold uppercase tracking-tighter mb-4 group-hover:translate-x-8 transition-transform duration-300">
                  {feature?.title}
                </h3>
                <p className="font-body text-xl text-muted-foreground group-hover:text-primary-foreground/80 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  {feature?.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS MARQUEE SECTION ==================== */}
      <section id="testimonials" className="bg-primary text-primary-foreground py-20 border-b-2 border-primary overflow-hidden">
        <div className="max-w-[95vw] mx-auto px-6 mb-12">
          <h2 className="font-heading font-bold text-[clamp(2rem,6vw,6rem)] uppercase tracking-tighter leading-none">
            {testimonials?.title}
          </h2>
        </div>

        {/* Slower Marquee for Reading */}
        <div className="marquee-container testimonials-marquee">
          <div className="marquee-content flex gap-12">
            {[...testimonials.items, ...testimonials.items, ...testimonials.items].map((item, index) => (
              <div
                key={index}
                className="bg-background text-foreground p-8 min-w-[400px] border-2 border-primary"
              >
                <p className="font-body text-xl italic mb-4">
                  "{item?.text}"
                </p>
                <div>
                  <p className="font-heading text-lg font-bold uppercase">
                    {item?.name}
                  </p>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">
                    {item?.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CONTACT CTA SECTION ==================== */}
      {cta && (
        <section id="cta" className="py-32 bg-background-secondary border-b-2 border-border">
          <div className="max-w-[95vw] mx-auto px-6 text-center">
            {/* Massive Number Background */}
            <div className="massive-number-sm absolute left-10 bottom-20 opacity-10">
              CALL
            </div>

            <h2 className="font-heading font-bold text-[clamp(3rem,10vw,12rem)] uppercase tracking-tighter leading-none mb-4">
              {cta?.headline}
            </h2>
            <p className="font-body text-2xl text-muted-foreground mb-8">
              {cta?.text}
            </p>
            <p className="font-heading text-4xl font-bold uppercase tracking-tighter text-primary mb-12">
              {cta?.offer}
            </p>

            <a
              href={`tel:${cta?.phone}`}
              className="inline-flex items-center gap-4 bg-primary text-primary-foreground px-16 py-8 text-2xl font-bold uppercase tracking-tighter border-2 border-primary hover:scale-105 active:scale-95 transition-all duration-300 group"
            >
              <Phone size={32} className="animate-pulse" />
              {cta?.phone}
              <ArrowRight size={32} className="group-hover:translate-x-4 transition-transform" />
            </a>
          </div>
        </section>
      )}

      {/* ==================== CONTACT FORM SECTION ==================== */}
      <section id="contact" className="py-32 bg-background">
        <div className="max-w-[95vw] mx-auto px-6">
          {/* Massive Section Heading */}
          <div className="mb-16">
            <h2 className="font-heading font-bold text-[clamp(2.5rem,8vw,10rem)] uppercase tracking-tighter leading-none mb-4">
              {contact?.title}
            </h2>
            <p className="font-body text-2xl text-muted-foreground">
              {contact?.subtitle}
            </p>
          </div>

          {/* Contact Form - Brutalist Oversized Inputs */}
          <UI.ContactForm content={content} />

          {/* Contact Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border mt-16">
            <div className="bg-background p-12 border-2 border-border hover:border-primary transition-colors">
              <h3 className="font-heading text-3xl font-bold uppercase tracking-tighter mb-6 text-primary">
                PHONE
              </h3>
              {contact?.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex items-center gap-4 text-3xl font-bold uppercase tracking-tighter hover:translate-x-4 transition-transform"
                >
                  <Phone size={32} />
                  {contact.phone}
                </a>
              )}
            </div>
            <div className="bg-background p-12 border-2 border-border hover:border-primary transition-colors">
              <h3 className="font-heading text-3xl font-bold uppercase tracking-tighter mb-6 text-primary">
                EMAIL
              </h3>
              {contact?.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-4 text-3xl font-bold uppercase tracking-tighter hover:translate-x-4 transition-transform"
                >
                  <Mail size={32} />
                  {contact.email}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </Set4>
  );
}
