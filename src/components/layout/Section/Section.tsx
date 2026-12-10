import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import './Section.css';

export interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  /** Header actions (e.g. "Add member" Button). Wrap under the title on mobile. */
  actions?: ReactNode;
  headingLevel?: 2 | 3;
  /** Overline/eyebrow above the title. */
  eyebrow?: ReactNode;
  children: ReactNode;
}

/**
 * A titled region of a page. Renders <section aria-labelledby> so it becomes a
 * navigable landmark, and spaces itself with the responsive section-gap token.
 */
export function Section({ title, description, actions, headingLevel = 2, eyebrow, className, children, ...rest }: SectionProps) {
  const id = useId();
  const H = `h${headingLevel}` as const;
  return (
    <section aria-labelledby={id} className={cx('nova-section', className)} {...rest}>
      <header className="nova-section__header">
        <div className="nova-section__titles">
          {eyebrow && <p className="nova-section__eyebrow">{eyebrow}</p>}
          <H id={id} className={cx('nova-section__title', headingLevel === 2 ? 'nova-text-heading-lg' : 'nova-text-heading-md')}>
            {title}
          </H>
          {description && <p className="nova-section__description">{description}</p>}
        </div>
        {actions && <div className="nova-section__actions">{actions}</div>}
      </header>
      <div className="nova-section__body">{children}</div>
    </section>
  );
}
