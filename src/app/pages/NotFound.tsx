import { Compass } from 'lucide-react';
import { EmptyState, Button } from '@/components';
import { navigate } from '../router';

export function NotFound() {
  return (
    <div className="docs-page">
      <h1 tabIndex={-1} className="atlas-visually-hidden">Page not found</h1>
      <EmptyState kind="no-results" icon={<Compass />} title="We couldn’t find that page" description="It may have moved. Search or return to the overview." action={<Button onClick={() => navigate('/')}>Go to overview</Button>} headingLevel={2} />
    </div>
  );
}
