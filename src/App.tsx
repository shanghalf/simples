import { useEffect } from 'react';
import { Link, NavLink, Route, Routes, useLocation as useRoute } from 'react-router-dom';
import { Home } from './pages/Home.tsx';
import { SpeciesPage } from './pages/SpeciesPage.tsx';
import { About } from './pages/About.tsx';
import { FinderOptions } from './pages/FinderOptions.tsx';
import { LocationDialog } from './components/LocationDialog.tsx';
import { shortLabel, useLocation } from './lib/location.tsx';
import { languages, useLang } from './i18n/index.tsx';

function ScrollToTop() {
  const { pathname } = useRoute();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Header() {
  const { place, radiusKm, openPicker } = useLocation();
  const { lang, setLang, t } = useLang();
  return (
    <header className="site-header">
      <Link to="/" className="wordmark">
        Simples
      </Link>
      <nav className="site-nav" aria-label={t.nav.main}>
        <NavLink to="/" end>
          {t.nav.allSpecies}
        </NavLink>
        <NavLink to="/about">{t.nav.about}</NavLink>
      </nav>
      <div className="lang-switch" role="group" aria-label={t.nav.language}>
        {languages.map((l) => (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            title={l.name}
            aria-label={l.name}
            aria-pressed={lang === l.code}
            onClick={() => setLang(l.code)}
          >
            {l.short}
          </button>
        ))}
      </div>
      <button type="button" className="location-button" onClick={openPicker}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path
            d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5c0 3.2 4.5 8.5 4.5 8.5s4.5-5.3 4.5-8.5A4.5 4.5 0 0 0 8 1.5Zm0 6.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Z"
            fill="currentColor"
          />
        </svg>
        {place ? `${shortLabel(place)}, ${radiusKm} km` : t.nav.setLocation}
      </button>
    </header>
  );
}

function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <p>{t.footer.disclaimer}</p>
      <p>
        {t.footer.sources} <Link to="/about">{t.footer.creditsLink}</Link>
      </p>
    </footer>
  );
}

function NotFound() {
  const { t } = useLang();
  return (
    <main className="page page-narrow">
      <h1 className="page-title">{t.notFound.title}</h1>
      <p>
        {t.notFound.body} <Link to="/">{t.notFound.link}</Link>
      </p>
    </main>
  );
}

export function App() {
  const { t } = useLang();
  const { pathname } = useRoute();
  useEffect(() => {
    // Species pages set their own title.
    if (!pathname.startsWith('/species/')) document.title = t.siteTitle;
  }, [t, pathname]);
  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/species/:slug" element={<SpeciesPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/finder-options" element={<FinderOptions />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <LocationDialog />
    </>
  );
}
