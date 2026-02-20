/**
 * Layout Set4: Kinetic Brutalist
 * HeaderV4 + FooterV4 for full kinetic experience
 * Features: Aggressive, relentless motion, hard color inversions
 * Best for: HomeV4, AboutV4, ContactV4
 */

import { Header as HeaderV4, Footer as FooterV4 } from '@/components/registry';

export default function Set4({ children, meta, content, className = '' }) {
  return (
    <div className={`min-h-screen flex flex-col bg-background ${className}`}>
      <HeaderV4 meta={meta} content={content} />
      <main className="flex-1">
        {children}
      </main>
      <FooterV4 meta={meta} content={content} />
    </div>
  );
}
