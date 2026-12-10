import { Home } from './Home';
import { GettingStarted } from './GettingStarted';
import { ComponentsIndex } from './ComponentsIndex';
import { ComponentPage } from './ComponentPage';
import { Foundations } from './Foundations';
import { Tokens } from './Tokens';
import { Patterns } from './Patterns';
import { FigmaMapping } from './FigmaMapping';
import { Accessibility } from './Accessibility';
import { Governance } from './Governance';
import { Dashboard } from './Dashboard';
import { AIOps } from './AIOps';
import { NotFound } from './NotFound';

export function Page({ route }: { route: string }) {
  const [, section, id] = route.split('/');
  switch (section) {
    case '':
      return <Home />;
    case 'getting-started':
      return <GettingStarted />;
    case 'components':
      return id ? <ComponentPage key={id} id={id} /> : <ComponentsIndex />;
    case 'foundations':
      return <Foundations id={id ?? 'colors'} />;
    case 'tokens':
      return <Tokens />;
    case 'patterns':
      return <Patterns />;
    case 'figma':
      return <FigmaMapping />;
    case 'accessibility':
      return <Accessibility />;
    case 'governance':
      return <Governance id={id ?? 'contribution'} />;
    case 'dashboard':
      return <Dashboard />;
    case 'ai-ops':
      return <AIOps />;
    default:
      return <NotFound />;
  }
}
