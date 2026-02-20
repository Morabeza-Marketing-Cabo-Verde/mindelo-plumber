/**
 * Layout Set3: Brand-Building
 * Features: Full-width header with social proof, full-width footer with newsletter
 * Best for: Home pages, brand pages, marketing pages
 *
 * Wrapper component that combines HeaderV3 and FooterV3
 */
import { UI } from '@/components/registry';

export default function Set3({ children, meta, content, className = '' }) {
  return (
    <div className={`min-h-screen flex flex-col bg-background ${className}`}>
      <UI.Header.V3 meta={meta} content={content} />
      <main className="flex-1">
        {children}
      </main>
      <UI.Footer.V3 meta={meta} content={content} />
    </div>
  );
}
