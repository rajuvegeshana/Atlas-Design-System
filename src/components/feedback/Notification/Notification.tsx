import type { ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import './Notification.css';

export interface NotificationProps {
  title: ReactNode;
  description?: ReactNode;
  /** Relative or absolute time. Provide `dateTime` for machine-readable value. */
  timestamp: string;
  dateTime?: string;
  unread?: boolean;
  /** Avatar or icon representing the source. */
  media?: ReactNode;
  /** Inline actions, e.g. "Approve" / "View". */
  actions?: ReactNode;
  /** Makes the item a link to the related object. */
  href?: string;
  onClick?: () => void;
}

/**
 * A persistent entry in a notification centre or inbox (unlike Toast, which is
 * ephemeral). Unread state is conveyed by text for AT and by an indicator visually.
 */
export function Notification({ title, description, timestamp, dateTime, unread, media, actions, href, onClick }: NotificationProps) {
  const Title = href ? 'a' : onClick ? 'button' : 'span';
  return (
    <article className={cx('atlas-notification', unread && 'atlas-notification--unread')}>
      {media && <div className="atlas-notification__media">{media}</div>}
      <div className="atlas-notification__content">
        <Title className="atlas-notification__title" {...(href ? { href } : {})} {...(onClick ? { onClick, type: 'button' as const } : {})}>
          {unread && <span className="atlas-visually-hidden">Unread: </span>}
          {title}
        </Title>
        {description && <p className="atlas-notification__description">{description}</p>}
        <time className="atlas-notification__time" dateTime={dateTime}>
          {timestamp}
        </time>
        {actions && <div className="atlas-notification__actions">{actions}</div>}
      </div>
      {unread && <span className="atlas-notification__dot" aria-hidden="true" />}
    </article>
  );
}

export interface NotificationListProps {
  label: string;
  children: ReactNode;
}

/** Semantic feed container for Notification items. */
export function NotificationList({ label, children }: NotificationListProps) {
  return (
    <div role="feed" aria-label={label} className="atlas-notification-list">
      {children}
    </div>
  );
}
