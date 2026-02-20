/**
 * Layout Set2: Conversion-Focused
 * Features: Enhanced CTAs, contact info in header, grid footer with links and contact
 * Best for: Landing pages, service pages, contact pages
 *
 * Wrapper component that combines HeaderV2 and FooterV2
 */
import { UI } from '@/components/registry';

export default function Set2({ children, meta, content, className = '' }) {
  return (
    <div className={`min-h-screen flex flex-col bg-background ${className}`}>
      <UI.Header.V2 meta={meta} content={content} />
      <main className="flex-1 bg-background">
        {children}
      </main>
      <UI.Footer.V2 meta={meta} content={content} />
    </div>
  );
}
