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
      className={cx('nova-avatar', `nova-avatar--${size}`, `nova-avatar--${shape}`, className)}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      {...rest}
    >
      {src && !failed ? (
        <img src={src} alt="" className="nova-avatar__image" onError={() => setFailed(true)} />
      ) : text ? (
        <span className="nova-avatar__initials" aria-hidden="true">
          {text}
        </span>
      ) : (
        <User className="nova-avatar__icon" aria-hidden="true" />
      )}
      {status && <span className={cx('nova-avatar__status', `nova-avatar__status--${status}`)} aria-hidden="true" />}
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
    <div className="nova-avatar-group" role="group" aria-label={rest['aria-label']}>
      {visible}
      {overflow > 0 && (
        <span className={cx('nova-avatar', `nova-avatar--${size}`, 'nova-avatar--circle', 'nova-avatar--overflow')} role="img" aria-label={`${overflow} more`}>
          <span className="nova-avatar__initials" aria-hidden="true">
            +{overflow}
          </span>
        </span>
      )}
    </div>
  );
}
