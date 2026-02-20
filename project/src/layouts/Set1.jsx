/**
 * Layout Set1: Minimal Navigation
 * Features: Clean, focused, minimal navigation
 * Best for: HomeV1, About, Contact
 *
 * Wrapper component that combines HeaderV1 and FooterV1
 * All page templates should be wrapped in this layout
 */

import { Header as HeaderV1, Footer as FooterV1 } from '@/components/registry';

export default function Set1({ children, meta, content, className = '' }) {
  return (
    <div className={`min-h-screen flex flex-col bg-background ${className}`}>
      <HeaderV1 meta={meta} content={content} />
      <main className="flex-1">
        {children}
      </main>
      <FooterV1 meta={meta} content={content} />
    </div>
  );
}
