import { useEffect, useState } from 'react';
import { HubPage } from './demos/HubPage';
import { HollywoodDental } from './demos/HollywoodDental';
import { AutoMakeUp } from './demos/AutoMakeUp';
import { DuzhyDom } from './demos/DuzhyDom';

type RouteKey = 'hub' | 'hollywood-dental' | 'automakeup' | 'duzhy-dom';

function parseHash(): RouteKey {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (raw === 'hollywood-dental' || raw === 'lead-1') return 'hollywood-dental';
  if (raw === 'automakeup' || raw === 'lead-2') return 'automakeup';
  if (raw === 'duzhy-dom' || raw === 'lead-3') return 'duzhy-dom';
  return 'hub';
}

export function App() {
  const [route, setRoute] = useState<RouteKey>(parseHash);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const titles: Record<RouteKey, string> = {
      hub: '3 концепта редизайна (Гродно и Минск) · Евгений Работаев',
      'hollywood-dental': 'Голливуд Дентал (Гродно) — Концепт редизайна',
      automakeup: 'AutoMakeUp (Гродно) — Концепт редизайна',
      'duzhy-dom': 'Дужы Дом (Минск) — Концепт редизайна',
    };
    document.title = titles[route];
  }, [route]);

  const navigate = (slug: string) => {
    window.location.hash = slug ? `#/${slug}` : '#/';
  };

  if (route === 'hollywood-dental') {
    return <HollywoodDental onBack={() => navigate('')} />;
  }
  if (route === 'automakeup') {
    return <AutoMakeUp onBack={() => navigate('')} />;
  }
  if (route === 'duzhy-dom') {
    return <DuzhyDom onBack={() => navigate('')} />;
  }
  return <HubPage onSelect={(slug) => navigate(slug)} />;
}

export default App;
