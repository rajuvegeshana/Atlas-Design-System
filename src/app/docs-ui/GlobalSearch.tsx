import { useId, useMemo, useRef, useState } from 'react';
import { SearchInput } from '@/components';
import { registry } from '@/documentation/registry';
import { foundationPages, governancePages } from '../navigation';
import { navigate } from '../router';

interface Result {
  label: string;
  hint: string;
  path: string;
}

const index: Result[] = [
  ...registry.map((d) => ({ label: d.name, hint: `Component · ${d.category}`, path: `/components/${d.id}` })),
  ...foundationPages.map((p) => ({ label: p.label, hint: 'Foundation', path: `/foundations/${p.id}` })),
  ...governancePages.map((p) => ({ label: p.label, hint: 'Governance', path: `/governance/${p.id}` })),
  { label: 'Design tokens', hint: 'Tokens', path: '/tokens' },
  { label: 'Figma mapping', hint: 'Guide', path: '/figma' },
  { label: 'Accessibility', hint: 'Guide', path: '/accessibility' },
  { label: 'System dashboard', hint: 'Management', path: '/dashboard' },
  { label: 'AI-assisted operations', hint: 'Workflow', path: '/ai-ops' },
  { label: 'Patterns', hint: 'Composition', path: '/patterns' },
  { label: 'Getting started', hint: 'Guide', path: '/getting-started' },
];

/**
 * Combobox-style site search (ARIA 1.2 combobox with listbox popup).
 * ↓/↑ move the active option, Enter navigates, Esc clears/closes.
 */
export function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return index.filter((r) => r.label.toLowerCase().includes(q) || r.hint.toLowerCase().includes(q)).slice(0, 8);
  }, [query]);
  const go = (r: Result) => {
    navigate(r.path);
    setQuery('');
    setOpen(false);
    inputRef.current?.blur();
  };
  const expanded = open && results.length > 0;

  return (
    <div className="docs-search" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <SearchInput
        ref={inputRef}
        label="Search documentation"
        hideLabel
        size="small"
        placeholder="Search components, tokens, guides"
        value={query}
        onChange={(v) => {
          setQuery(v);
          setActive(0);
          setOpen(true);
        }}
        role="combobox"
        aria-expanded={expanded}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={expanded ? `${listId}-${active}` : undefined}
        onKeyDown={(e) => {
          if (!expanded) return;
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActive((a) => (a + 1) % results.length);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActive((a) => (a - 1 + results.length) % results.length);
          } else if (e.key === 'Enter') {
            e.preventDefault();
            go(results[active]);
          }
        }}
      />
      {expanded && (
        <ul id={listId} role="listbox" aria-label="Search results" className="docs-search__results">
          {results.map((r, i) => (
            // Keyboard is handled on the combobox input via aria-activedescendant (WAI-ARIA combobox pattern).
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events
            <li
              key={r.path}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              className="docs-search__option"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => go(r)}
              onMouseEnter={() => setActive(i)}
            >
              <span>{r.label}</span>
              <span className="docs-search__hint">{r.hint}</span>
            </li>
          ))}
        </ul>
      )}
      <span className="atlas-visually-hidden" aria-live="polite">
        {open && query ? `${results.length} results` : ''}
      </span>
    </div>
  );
}
