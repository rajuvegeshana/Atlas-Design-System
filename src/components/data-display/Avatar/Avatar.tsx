import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { User } from 'lucide-react';
import { cx } from '@/utilities/cx';
import './Avatar.css';

export type AvatarSize = 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Person or entity name. Used for alt text and initials fallback. */
  name: string;
  src?: string;
  size?: AvatarSize;
  shape?: 'circle' | 'square';
  /** Presence indicator, announced in the accessible name. */
  status?: 'online' | 'away' | 'busy' | 'offline';
  /** Hide from AT when the name is already visible next to the avatar. */
  decorative?: boolean;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  return ((parts[0][0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

/** Image → initials → icon fallback chain, so an avatar never renders broken. */
export function Avatar({ name, src, size = 'medium', shape = 'circle', status, decorative = false, className, ...rest }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const label = status ? `${name} (${status})` : name;
  const text = initials(name);
  return (
    <span
      className={cx('atlas-avatar', `atlas-avatar--${size}`, `atlas-avatar--${shape}`, className)}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      {...rest}
    >
      {src && !failed ? (
        <img src={src} alt="" className="atlas-avatar__image" onError={() => setFailed(true)} />
      ) : text ? (
        <span className="atlas-avatar__initials" aria-hidden="true">
          {text}
        </span>
      ) : (
        <User className="atlas-avatar__icon" aria-hidden="true" />
      )}
      {status && <span className={cx('atlas-avatar__status', `atlas-avatar__status--${status}`)} aria-hidden="true" />}
    </span>
  );
}

export interface AvatarGroupProps {
  children: ReactNode[];
  /** Show at most this many avatars, then a "+N" overflow. */
  max?: number;
  size?: AvatarSize;
  'aria-label'?: string;
}

export function AvatarGroup({ children, max = 4, size = 'medium', ...rest }: AvatarGroupProps) {
  const visible = children.slice(0, max);
  const overflow = children.length - visible.length;
  return (
    <div className="atlas-avatar-group" role="group" aria-label={rest['aria-label']}>
      {visible}
      {overflow > 0 && (
        <span className={cx('atlas-avatar', `atlas-avatar--${size}`, 'atlas-avatar--circle', 'atlas-avatar--overflow')} role="img" aria-label={`${overflow} more`}>
          <span className="atlas-avatar__initials" aria-hidden="true">
            +{overflow}
          </span>
        </span>
      )}
    </div>
  );
}
