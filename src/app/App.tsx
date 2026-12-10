import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import { ThemeProvider, useTheme } from '@/themes';
import { SidebarNav, IconButton, Drawer, Tooltip, ToastProvider, Badge } from '@/components';
import { useBreakpoint } from '@/hooks/useMediaQuery';
import { useHashRoute, navigate } from './router';
import { sections } from './navigation';
import { GlobalSearch } from './docs-ui/GlobalSearch';
import { Page } from './pages';
import pkg from '../../package.json';

function Shell() {
  const route = useHashRoute();
  const { theme, toggleTheme } = useTheme();
  const bp = useBreakpoint();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const isDesktop = bp === 'desktop';

  useEffect(() => setDrawerOpen(false), [route]);
  const firstRender = useRef(true);
  useEffect(() => {
    // Move focus to the page heading on route change so screen reader users hear the new page.
    // Skipped on first load so the skip link stays the first Tab stop.
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.querySelector('h1')?.focus();
  }, [route]);

  const nav = (
    <SidebarNav
      aria-label="Documentation"
      sections={sections}
      activeId={route}
      onNavigate={(item, e) => {
        e.preventDefault();
        navigate(item.id);
      }}
    />
  );

  return (
    <div className="docs-shell">
      <a href="#main" className="docs-skip-link" onClick={(e) => { e.preventDefault(); mainRef.current?.focus(); }}>
        Skip to content
      </a>
      <header className="docs-header">
        {!isDesktop && <IconButton icon={<Menu />} label="Open navigation" onClick={() => setDrawerOpen(true)} />}
        <a href="#/" className="docs-brand" aria-label="Atlas Design System home">
          <span className="docs-brand__mark" aria-hidden="true">A</span>
          <span className="docs-brand__name">Atlas</span>
          <Badge size="small" tone="brand">v{pkg.version}</Badge>
        </a>
        <div className="docs-header__search">
          <GlobalSearch />
        </div>
        <Tooltip content={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'} placement="bottom">
          <IconButton icon={theme === 'light' ? <Moon /> : <Sun />} label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'} onClick={toggleTheme} />
        </Tooltip>
      </header>
      <div className="docs-body">
        {isDesktop ? (
          <aside className="docs-sidebar">{nav}</aside>
        ) : (
          <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} side="start" title="Atlas Design System">
            <div className="docs-drawer-nav">{nav}</div>
          </Drawer>
        )}
        <main id="main" ref={mainRef} tabIndex={-1} className="docs-main">
          <Page route={route} />
        </main>
      </div>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Shell />
      </ToastProvider>
    </ThemeProvider>
  );
}
