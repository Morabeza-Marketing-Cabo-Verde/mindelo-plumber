/**
 * ContactV4 Template - KINETIC BRUTALIST
 * Oversized inputs, massive typography, hard color inversion
 * Form submission with aggressive feedback
 *
 * Layout: Set4 (kinetic navigation with HeaderV4 + FooterV4)
 */
import { UI } from '@/components/registry';
import Set4 from '../../layouts/Set4';
import { Phone, Mail, MapPin, Clock, Send, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function ContactV4({ content, meta }) {
  const contact = content?.contact || {};
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <Set4 meta={meta} content={content}>
      {/* Noise Texture Overlay */}
      <div className="noise-overlay">
        <div className="noise-overlay-before" />
      </div>

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[50vh] flex items-center py-32 border-b-2 border-border">
        {/* Massive Background Number */}
        <div className="mbg-number absolute top-20 right-10 opacity-10 select-none">
          GET IN
        </div>

        <div className="max-w-[95vw] mx-auto px-6 relative z-10">
          <h1 className="font-heading font-bold text-[clamp(3rem,12vw,14rem)] uppercase tracking-tighter leading-none mb-8 animate-fade-up">
            CONTACT
          </h1>
          <p className="font-body text-[clamp(1.125rem,2.5vw,2rem)] text-muted-foreground max-w-4xl animate-fade-up">
            {contact?.subtitle}
          </p>
        </div>
      </section>

      {/* ==================== CONTACT INFO GRID ==================== */}
      <section className="py-32 bg-background-secondary">
        <div className="max-w-[95vw] mx-auto px-6">
          {/* Massive Section Heading */}
          <h2 className="font-heading font-bold text-[clamp(2.5rem,8vw,10rem)] uppercase tracking-tighter leading-none mb-16">
            {contact?.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {/* Phone */}
            <a
              href={`tel:${contact?.phone}`}
              className="bg-background p-12 hover:scale-105 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 group"
            >
              <Phone size={48} className="text-primary mb-6 group-hover:text-primary-foreground" />
              <h3 className="font-heading text-2xl font-bold uppercase tracking-tighter mb-4 text-primary">
                PHONE
              </h3>
              <p className="font-body text-2xl font-bold uppercase tracking-tighter">
                {contact?.phone}
              </p>
            </a>

            {/* Emergency Phone */}
            {contact?.emergencyPhone && (
              <a
                href={`tel:${contact.emergencyPhone}`}
                className="bg-background p-12 hover:scale-105 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 group"
              >
                <Send size={48} className="text-primary mb-6 group-hover:text-primary-foreground" />
                <h3 className="font-heading text-2xl font-bold uppercase tracking-tighter mb-4 text-primary">
                  EMERGENCY
                </h3>
                <p className="font-body text-2xl font-bold uppercase tracking-tighter animate-pulse">
                  {contact.emergencyPhone}
                </p>
              </a>
            )}

            {/* Email */}
            <a
              href={`mailto:${contact?.email}`}
              className="bg-background p-12 hover:scale-105 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 group"
            >
              <Mail size={48} className="text-primary mb-6 group-hover:text-primary-foreground" />
              <h3 className="font-heading text-2xl font-bold uppercase tracking-tighter mb-4 text-primary">
                EMAIL
              </h3>
              <p className="font-body text-2xl font-bold uppercase tracking-tighter">
                {contact?.email}
              </p>
            </a>

            {/* Address */}
            <div className="bg-background p-12 hover:scale-105 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 group">
              <MapPin size={48} className="text-primary mb-6 group-hover:text-primary-foreground" />
              <h3 className="font-heading text-2xl font-bold uppercase tracking-tighter mb-4 text-primary">
                LOCATION
              </h3>
              <p className="font-body text-xl text-muted-foreground group-hover:text-primary-foreground/80">
                {contact?.address}
              </p>
              <p className="font-body text-xl text-muted-foreground mt-2">
                🕐 {contact?.hours}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CONTACT FORM ==================== */}
      <section className="py-32 bg-background border-b-2 border-border">
        <div className="max-w-[95vw] mx-auto px-6">
          {/* Massive Background Number */}
          <div className="mbg-number-sm absolute left-10 bottom-[50%] opacity-10">
            MESSAGE
          </div>

          <div className="max-w-4xl mx-auto">
            {submitted ? (
              /* Success State */
              <div className="bg-primary text-primary-foreground p-16 border-2 border-primary animate-fade-up">
                <h2 className="font-heading font-bold text-6xl uppercase tracking-tighter mb-6">
                  MESSAGE SENT!
                </h2>
                <p className="font-body text-2xl">
                  We&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 bg-background text-foreground px-12 py-6 text-xl font-bold uppercase tracking-tighter border-2 border-primary hover:scale-105 transition-transform"
                >
                  SEND ANOTHER
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-12">
                {/* Name Input - Brutalist Oversized */}
                <div className="group">
                  <label className="block font-heading text-sm font-bold uppercase tracking-widest mb-4 text-primary">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="ENTER YOUR FULL NAME"
                    required
                    className="w-full h-24 bg-transparent border-b-2 border-border text-4xl font-bold uppercase tracking-tighter text-foreground placeholder:text-muted/30 focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Email Input - Brutalist Oversized */}
                <div className="group">
                  <label className="block font-heading text-sm font-bold uppercase tracking-widest mb-4 text-primary">
                    YOUR EMAIL
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ENTER YOUR EMAIL ADDRESS"
                    required
                    className="w-full h-24 bg-transparent border-b-2 border-border text-4xl font-bold uppercase tracking-tighter text-foreground placeholder:text-muted/30 focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Phone Input - Brutalist Oversized */}
                <div className="group">
                  <label className="block font-heading text-sm font-bold uppercase tracking-widest mb-4 text-primary">
                    YOUR PHONE
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="ENTER YOUR PHONE NUMBER"
                    className="w-full h-24 bg-transparent border-b-2 border-border text-4xl font-bold uppercase tracking-tighter text-foreground placeholder:text-muted/30 focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Message Input - Brutalist Oversized */}
                <div className="group">
                  <label className="block font-heading text-sm font-bold uppercase tracking-widest mb-4 text-primary">
                    YOUR MESSAGE
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="TELL US WHAT YOU NEED"
                    required
                    rows="4"
                    className="w-full bg-transparent border-2 border-border text-2xl font-bold uppercase tracking-tight text-foreground placeholder:text-muted/30 focus:border-primary focus:outline-none transition-colors p-6 resize-none"
                  />
                </div>

                {/* Submit Button - Massive */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground px-12 py-8 text-3xl font-bold uppercase tracking-tighter border-2 border-primary hover:scale-105 active:scale-95 transition-all duration-300 group"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">SENDING...</span>
                  ) : (
                    <span className="inline-flex items-center justify-center gap-4">
                      SEND MESSAGE
                      <ArrowRight size={40} className="group-hover:translate-x-4 transition-transform" />
                    </span>
                  )}
                </button>
              </form>
            )}
          </div>
         </div>
       </section>
    </Set4>
  );
}
