import type { ReactNode } from 'react';
import { Check, Copy, X, CheckCircle2 } from 'lucide-react';
import { Badge, IconButton, Tooltip } from '@/components';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { cx } from '@/utilities/cx';
import type { LifecycleStatus } from '@/documentation/registry';

export function PageHeader({ eyebrow, title, lead, meta }: { eyebrow?: string; title: string; lead?: ReactNode; meta?: ReactNode }) {
  return (
    <header className="docs-page-header">
      {eyebrow && <p className="atlas-text-overline docs-eyebrow">{eyebrow}</p>}
      <h1 tabIndex={-1} className="atlas-text-heading-xl">
        {title}
      </h1>
      {lead && <p className="docs-lead">{lead}</p>}
      {meta && <div className="docs-page-header__meta">{meta}</div>}
    </header>
  );
}

export function DocSection({ title, id, children, description }: { title: string; id?: string; children: ReactNode; description?: ReactNode }) {
  return (
    <section className="docs-section" aria-labelledby={id ? `${id}-h` : undefined}>
      <h2 id={id ? `${id}-h` : undefined} className="atlas-text-heading-md">
        {title}
      </h2>
      {description && <p className="docs-section__desc">{description}</p>}
      {children}
    </section>
  );
}

export function CodeBlock({ code, language = 'tsx', label = 'Code example' }: { code: string; language?: string; label?: string }) {
  const { copied, copy } = useCopyToClipboard();
  return (
    <div className="docs-code">
      <div className="docs-code__bar">
        <span className="docs-code__lang">{language}</span>
        <Tooltip content={copied ? 'Copied' : 'Copy code'} placement="start">
          <IconButton size="small" icon={copied ? <Check /> : <Copy />} label={copied ? 'Copied' : `Copy ${label.toLowerCase()}`} onClick={() => copy(code)} />
        </Tooltip>
      </div>
      <pre className="docs-code__pre" role="region" aria-label={label} tabIndex={0}>
        <code>{code}</code>
      </pre>
      <span className="atlas-visually-hidden" aria-live="polite">
        {copied ? 'Code copied to clipboard' : ''}
      </span>
    </div>
  );
}

export function DoDont({ dos, donts }: { dos: string[]; donts: string[] }) {
  return (
    <div className="docs-dodont">
      <div className="docs-dodont__col docs-dodont__col--do">
        <h3 className="docs-dodont__title">
          <CheckCircle2 aria-hidden="true" /> Do
        </h3>
        <ul>
          {dos.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
      <div className="docs-dodont__col docs-dodont__col--dont">
        <h3 className="docs-dodont__title">
          <X aria-hidden="true" /> Don’t
        </h3>
        <ul>
          {donts.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export const statusTone: Record<LifecycleStatus, 'success' | 'warning' | 'error' | 'neutral' | 'info'> = {
  stable: 'success',
  experimental: 'warning',
  deprecated: 'error',
  proposed: 'info',
};
export function StatusBadge({ status }: { status: LifecycleStatus }) {
  return (
    <Badge tone={statusTone[status]} dot>
      {status[0].toUpperCase() + status.slice(1)}
    </Badge>
  );
}

export function DemoLabel({ children = 'Demonstration data' }: { children?: ReactNode }) {
  return (
    <Badge tone="warning" variant="outline" className="docs-demo-label">
      {children}
    </Badge>
  );
}

export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('docs-prose', className)}>{children}</div>;
}

export function KeyValueTable({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="docs-kv" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption className="atlas-visually-hidden">{caption}</caption>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
