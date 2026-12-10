import type { HTMLAttributes } from 'react';
import { cx } from '@/utilities/cx';
import './Container.css';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Max content width. `full` removes the cap (dashboards). */
  size?: 'small' | 'medium' | 'large' | 'full';
  /** Apply responsive page margins (layout.page-margin token). */
  padded?: boolean;
  as?: 'div' | 'main' | 'section' | 'article';
}

/** Centres content and applies the responsive page margin. The outermost layout primitive. */
export function Container({ size = 'large', padded = true, as: Tag = 'div', className, ...rest }: ContainerProps) {
  return <Tag className={cx('atlas-container', `atlas-container--${size}`, padded && 'atlas-container--padded', className)} {...rest} />;
}
