import type { ReactNode } from 'react';
import { industryIdentity } from './identity';
import { cn } from '@/lib/utils';

/**
 * One line drawing per industry, all built from the same rounded stroke as the
 * brand mark. `f` is the soft fill; everything else inherits the stroke.
 */
const f = { fill: 'currentColor', fillOpacity: 0.12, stroke: 'none' };

const art: Record<string, ReactNode> = {
  'textile-garments': (
    <>
      {[30, 54, 78, 102, 126, 150, 174].map((x, i) => (
        <path key={x} d={`M${x} 14 V146`} strokeOpacity={i % 2 ? 0.35 : 1} />
      ))}
      <path d="M14 44 H42 M66 44 H90 M114 44 H138 M162 44 H190 M42 80 H66 M90 80 H114 M138 80 H162 M14 116 H42 M66 116 H90 M114 116 H138 M162 116 H190" strokeWidth="9" />
    </>
  ),
  manufacturing: (
    <>
      <circle cx="78" cy="88" r="38" {...f} />
      <circle cx="78" cy="88" r="38" />
      <circle cx="78" cy="88" r="13" />
      <path d="M78 38 V50 M78 126 V138 M28 88 H40 M116 88 H128 M43 53 L51 61 M105 115 L113 123 M43 123 L51 115 M105 61 L113 53" />
      <circle cx="148" cy="48" r="20" />
      <circle cx="148" cy="48" r="6" />
      <path d="M148 20 V28 M148 68 V76 M120 48 H128 M168 48 H176" />
    </>
  ),
  agriculture: (
    <>
      <path d="M10 146 C60 108 140 108 190 146 Z" {...f} />
      <path d="M10 146 C60 108 140 108 190 146 M52 146 C68 128 84 122 92 118 M100 146 V117 M148 146 C132 128 116 122 108 118" />
      <path d="M100 98 V30 M100 88 C80 88 74 74 74 62 C92 62 100 74 100 88 Z M100 70 C120 70 126 56 126 44 C108 44 100 56 100 70 Z" />
    </>
  ),
  restaurants: (
    <>
      <circle cx="100" cy="82" r="52" {...f} />
      <circle cx="100" cy="82" r="52" />
      <circle cx="100" cy="82" r="32" strokeOpacity=".45" />
      <path d="M24 30 V60 C24 70 36 70 36 60 V30 M30 30 V134 M174 134 V32 C162 42 160 66 162 82 H174" />
    </>
  ),
  retail: (
    <>
      <path d="M34 66 H166 V142 H34 Z" {...f} />
      <path d="M34 72 V142 H166 V72 M26 60 L40 22 H160 L174 60 C174 76 150 76 150 60 C150 76 125 76 125 60 C125 76 100 76 100 60 C100 76 75 76 75 60 C75 76 50 76 50 60 C50 76 26 76 26 60 Z M58 142 V98 H92 V142 M112 98 H146 V120 H112 Z" />
    </>
  ),
  healthcare: (
    <>
      <path d="M100 138 C44 100 30 72 44 48 C58 26 88 30 100 54 C112 30 142 26 156 48 C170 72 156 100 100 138 Z" {...f} />
      <path d="M100 138 C44 100 30 72 44 48 C58 26 88 30 100 54 C112 30 142 26 156 48 C170 72 156 100 100 138 Z M20 86 H74 L86 64 L102 106 L114 78 L120 86 H180" />
    </>
  ),
  education: (
    <>
      <path d="M100 26 L180 60 L100 94 L20 60 Z" {...f} />
      <path d="M100 26 L180 60 L100 94 L20 60 Z M54 76 V112 C76 134 124 134 146 112 V76 M180 60 V108" />
      <circle cx="180" cy="116" r="6" />
    </>
  ),
  'real-estate': (
    <>
      <path d="M60 60 H128 V144 H60 Z" {...f} />
      <path d="M14 144 H186 M60 144 V60 H128 V144 M76 80 H88 M100 80 H112 M76 102 H88 M100 102 H112 M86 144 V124 H102 V144 M150 144 V22 M128 34 H186 M150 22 L128 34 M150 22 L186 34 M174 34 V66 M166 66 H182" />
    </>
  ),
  automotive: (
    <>
      <path d="M22 104 V84 L56 76 L80 46 H132 L158 78 L180 86 V104 Z" {...f} />
      <path d="M36 106 H22 V86 L56 76 L80 46 H132 L158 78 L180 86 V106 H166 M78 106 H122 M56 76 H158 M106 46 V76" />
      <circle cx="57" cy="110" r="18" />
      <circle cx="145" cy="110" r="18" />
      <circle cx="57" cy="110" r="4" />
      <circle cx="145" cy="110" r="4" />
    </>
  ),
  fitness: (
    <>
      <path d="M44 40 H64 V120 H44 Z M136 40 H156 V120 H136 Z" {...f} />
      <path d="M64 80 H136 M44 40 H64 V120 H44 Z M136 40 H156 V120 H136 Z M26 56 H44 V104 H26 Z M156 56 H174 V104 H156 Z M12 80 H26 M174 80 H188" />
    </>
  ),
  photography: (
    <>
      <circle cx="100" cy="80" r="58" {...f} />
      <circle cx="100" cy="80" r="58" />
      <path d="M100 22 L128 68 M156 66 L102 60 M146 116 L74 64 M102 138 L72 92 M46 98 L98 102 M54 46 L126 96" />
    </>
  ),
  ecommerce: (
    <>
      <path d="M46 54 H154 L144 142 H56 Z" {...f} />
      <path d="M46 54 H154 L144 142 H56 Z M74 74 V44 C74 12 126 12 126 44 V74 M78 106 L94 120 L124 92" />
    </>
  ),
  logistics: (
    <>
      <path d="M36 128 C36 78 96 108 100 68 C104 34 152 60 164 34" strokeDasharray="2 12" />
      <circle cx="36" cy="132" r="10" />
      <path d="M164 14 C150 14 142 24 142 36 C142 52 164 72 164 72 C164 72 186 52 186 36 C186 24 178 14 164 14 Z" {...f} />
      <path d="M164 14 C150 14 142 24 142 36 C142 52 164 72 164 72 C164 72 186 52 186 36 C186 24 178 14 164 14 Z M96 146 V108 H140 V146 M140 122 H162 L174 134 V146 H96" />
      <circle cx="164" cy="36" r="6" />
    </>
  ),
  'wholesale-distribution': (
    <>
      <path d="M72 24 H128 V72 H72 Z" {...f} />
      <path d="M72 24 H128 V72 H72 Z M42 80 H98 V128 H42 Z M106 80 H162 V128 H106 Z M92 24 V42 H108 V24 M62 80 V98 H78 V80 M126 80 V98 H142 V80 M20 142 H180" />
    </>
  ),
  'professional-services': (
    <>
      <path d="M50 18 H122 L150 46 V142 H50 Z" {...f} />
      <path d="M50 18 H122 L150 46 V142 H50 Z M122 18 V46 H150 M70 70 H130 M70 90 H130 M70 110 H98" />
      <path d="M108 122 C116 108 122 130 130 118 S146 116 172 108" />
    </>
  ),
  finance: (
    <>
      <path d="M26 132 V96 H54 V132 Z M72 132 V74 H100 V132 Z M118 132 V52 H146 V132 Z" {...f} />
      <path d="M14 140 H186 M26 140 V96 H54 V140 M72 140 V74 H100 V140 M118 140 V52 H146 V140 M24 66 L72 42 L104 48 L168 18 M148 16 L170 17 L166 38" />
    </>
  ),
};

export function IndustryMotif({ slug, className }: { slug: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn(className)}
      style={{ color: industryIdentity[slug]?.line }}
    >
      {art[slug]}
    </svg>
  );
}
