import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { cx } from '@/utilities/cx';
import './Link.css';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  /** `inline` sits inside prose (always underlined); `standalone` is a navigational link. */
  variant?: 'inline' | 'standalone';
  /** Opens in a new tab, adds rel="noopener noreferrer", an icon and screen-reader hint. */
  external?: boolean;
  /** Optional decorative icon after the text (standalone only). */
  trailingIcon?: ReactNode;
}

/** Navigation to another location. If it performs an action, use Button instead. */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { variant = 'inline', external = false, trailingIcon, className, children, ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      className={cx('atlas-link', `atlas-link--${variant}`, className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
      {...rest}
    >
      {children}
      {external ? (
        <>
          <ExternalLink className="atlas-link__icon" aria-hidden="true" />
          <span className="atlas-visually-hidden"> (opens in a new tab)</span>
        </>
      ) : (
        trailingIcon && (
          <span className="atlas-link__icon" aria-hidden="true">
            {trailingIcon}
          </span>
        )
      )}
    </a>
  );
});
