import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import './Card.css';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** outlined: border only (default, dense UIs); elevated: shadow; filled: tinted, for nesting. */
  variant?: 'outlined' | 'elevated' | 'filled';
  /** Inner padding scale. */
  padding?: 'none' | 'compact' | 'default';
  /**
   * Makes the whole card a single link/button target. Pass the destination as
   * `href` to render the title as the link with a stretched hit area (keeps
   * the accessible name short instead of reading the whole card).
   */
  interactive?: boolean;
  as?: 'article' | 'section' | 'div' | 'li';
  children: ReactNode;
  /**
   * @deprecated since 1.4.0. Use `variant="elevated"`. Will be removed in 2.0.0.
   * Kept so existing products keep working during the migration window.
   */
  elevated?: boolean;
}

let warned = false;
/** Development-only deprecation notice, shown once per session. */
export function warnDeprecatedElevated() {
  if (!warned && import.meta.env?.DEV) {
    warned = true;
    console.warn('[NOVA] Card `elevated` is deprecated since 1.4.0 and will be removed in 2.0.0. Use variant="elevated". See /governance/migration.');
  }
}

/** Container for a single subject. Composes with CardHeader / CardBody / CardFooter. */
export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  { variant: variantProp = 'outlined', padding = 'default', interactive = false, as: Tag = 'div', className, children, elevated, ...rest },
  ref,
) {
  if (elevated !== undefined) warnDeprecatedElevated();
  const variant = elevated ? 'elevated' : variantProp;
  return (
    <Tag
      ref={ref as never}
      className={cx('nova-card', `nova-card--${variant}`, `nova-card--padding-${padding}`, interactive && 'nova-card--interactive', className)}
      {...rest}
    >
      {children}
    </Tag>
  );
});

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  /** Heading level for document outline. Defaults to h3. */
  headingLevel?: 2 | 3 | 4;
  subtitle?: ReactNode;
  /** Right-aligned slot for an action (IconButton, DropdownMenu, Badge). */
  action?: ReactNode;
  /** Leading media slot (Avatar or icon). */
  media?: ReactNode;
  /** Turns the title into a link whose hit area covers the card (with `interactive`). */
  href?: string;
}

export function CardHeader({ title, subtitle, action, media, href, headingLevel = 3, className, ...rest }: CardHeaderProps) {
  const H = `h${headingLevel}` as const;
  return (
    <div className={cx('nova-card__header', className)} {...rest}>
      {media && <div className="nova-card__media">{media}</div>}
      <div className="nova-card__titles">
        <H className="nova-card__title">
          {href ? (
            <a href={href} className="nova-card__link">
              {title}
            </a>
          ) : (
            title
          )}
        </H>
        {subtitle && <p className="nova-card__subtitle">{subtitle}</p>}
      </div>
      {action && <div className="nova-card__action">{action}</div>}
    </div>
  );
}

export function CardBody({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nova-card__body', className)} {...rest} />;
}

export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nova-card__footer', className)} {...rest} />;
}
