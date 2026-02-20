/**
 * AboutV4 Template - KINETIC BRUTALIST
 * Aggressive storytelling with massive typography
 * Timeline, values, team - all with relentless motion
 *
 * Layout: Set4 (kinetic navigation with HeaderV4 + FooterV4)
 */
import { UI } from '@/components/registry';
import Set4 from '../../layouts/Set4';
import { ArrowRight, Award, Users, Target, Star } from 'lucide-react';

export default function AboutV4({ content, meta }) {
  const { story, values, team, benefits } = content || {};

  return (
    <Set4 meta={meta} content={content}>
      {/* Noise Texture Overlay */}
      <div className="noise-overlay">
        <div className="noise-overlay-before" />
      </div>

      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[60vh] flex items-center py-32 border-b-2 border-border">
        {/* Massive Background Number */}
        <div className="mbg-number absolute top-20 left-10 opacity-10 select-none">
          SINCE
        </div>

        <div className="max-w-[95vw] mx-auto px-6 relative z-10">
          <h1 className="font-heading font-bold text-[clamp(3rem,12vw,14rem)] uppercase tracking-tighter leading-none mb-8 animate-fade-up">
            {meta?.title?.split('|')[0] || 'ABOUT US'}
          </h1>
          <p className="font-body text-[clamp(1.125rem,2.5vw,2rem)] text-muted-foreground max-w-4xl animate-fade-up">
            {story?.paragraphs?.[0]?.split('.')[0]}.
          </p>
        </div>
      </section>

      {/* ==================== STORY SECTION ==================== */}
      <section className="py-32 bg-background-secondary border-b-2 border-border">
        <div className="max-w-[95vw] mx-auto px-6">
          <h2 className="font-heading font-bold text-[clamp(2.5rem,8vw,10rem)] uppercase tracking-tighter leading-none mb-16">
            {story?.title}
          </h2>

          {/* Timeline - Vertical Brutalist */}
          <div className="relative border-l-2 border-primary pl-8 ml-4">
            {story?.timeline?.map((item, index) => (
              <div key={index} className="relative mb-16 last:mb-0">
                <div className="absolute -left-[calc(2rem+4px)] top-0 w-16 h-16 bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-2xl uppercase tracking-tighter">
                  {item.year}
                </div>
                <div className="ml-24">
                  <h3 className="font-heading text-4xl font-bold uppercase tracking-tighter mb-4 text-primary">
                    {item.event}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Story Paragraphs */}
          <div className="mt-24 space-y-8">
            {story?.paragraphs?.map((para, index) => (
              <p key={index} className="font-body text-xl text-foreground leading-relaxed max-w-4xl">
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== VALUES SECTION - HARD COLOR INVERSION ==================== */}
      <section className="py-32 bg-background">
        <div className="max-w-[95vw] mx-auto px-6">
          <h2 className="font-heading font-bold text-[clamp(2.5rem,8vw,10rem)] uppercase tracking-tighter leading-none mb-16">
            {values?.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {values?.items?.map((value, index) => (
              <div
                key={index}
                className="bg-background p-12 border-2 border-border hover:scale-105 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 group"
              >
                <Award size={48} className="text-primary mb-6 group-hover:text-primary-foreground" />
                <h3 className="font-heading text-3xl font-bold uppercase tracking-tighter mb-4 group-hover:translate-x-4 transition-transform">
                  {value?.title}
                </h3>
                <p className="font-body text-xl text-muted-foreground group-hover:text-primary-foreground/80 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  {value?.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TEAM SECTION ==================== */}
      {team && (
        <section className="py-32 bg-background-secondary border-b-2 border-border">
          <div className="max-w-[95vw] mx-auto px-6">
            <h2 className="font-heading font-bold text-[clamp(2.5rem,8vw,10rem)] uppercase tracking-tighter leading-none mb-16">
              {team?.title}
            </h2>
            <p className="font-body text-2xl text-muted-foreground mb-12">
              {team?.subtitle}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
              {team?.members?.map((member, index) => (
                <div
                  key={index}
                  className="bg-background p-12 hover:scale-105 hover:border-primary transition-all duration-300 group"
                >
                  <div className="aspect-square bg-muted mb-8 flex items-center justify-center">
                    <Users size={64} className="text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold uppercase tracking-tighter mb-2 text-primary">
                    {member?.name}
                  </h3>
                  <p className="font-body text-lg text-muted-foreground mb-4 uppercase tracking-wider">
                    {member?.role}
                  </p>
                  <p className="font-body text-lg text-foreground opacity-0 group-hover:opacity-100 transition-all duration-300">
                    {member?.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== BENEFITS SECTION ==================== */}
      {benefits && (
        <section className="py-32 bg-background">
          <div className="max-w-[95vw] mx-auto px-6">
            {/* Massive Background Number */}
            <div className="mbg-number absolute right-10 top-[200%] opacity-10">
              GUARANTEES
            </div>

            <h2 className="font-heading font-bold text-[clamp(2.5rem,8vw,10rem)] uppercase tracking-tighter leading-none mb-16">
              {benefits?.title}
            </h2>
            <p className="font-body text-2xl text-muted-foreground mb-12 max-w-4xl">
              {benefits?.subtitle}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
              {benefits?.items?.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-background p-16 hover:scale-105 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 group"
                >
                  <Star size={64} className="text-primary mb-8 group-hover:text-primary-foreground" />
                  <h3 className="font-heading text-3xl font-bold uppercase tracking-tighter mb-4 group-hover:translate-x-4 transition-transform">
                    {benefit?.title}
                  </h3>
                  <p className="font-body text-xl text-muted-foreground group-hover:text-primary-foreground/80 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    {benefit?.description}
                  </p>
                </div>
              ))}
            </div>
             </div>
         </section>
       )}
    </Set4>
  );
}
