import { FormEvent, useEffect, useMemo, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

function navClassName({ isActive }: { isActive: boolean }): string {
  return isActive ? 'nav-link is-active' : 'nav-link';
}

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const currentSearchQuery = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get('q') ?? '';
  }, [location.search]);

  useEffect(() => {
    if (location.pathname === '/search') {
      setQuery(currentSearchQuery);
    }
  }, [location.pathname, currentSearchQuery]);

  function submitSearch(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      navigate('/search');
      return;
    }

    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <div className="brand-wrap">
          <NavLink
            to="/"
            className="brand-link"
          >
            <span className="brand-mark">F</span>
            <span className="brand-text">FredFlix</span>
          </NavLink>
        </div>
        <nav
          className="nav-links"
          aria-label="Primary navigation"
        >
          <NavLink
            to="/"
            className={navClassName}
            end
          >
            Browse
          </NavLink>
          <NavLink
            to="/my-list"
            className={navClassName}
          >
            My List
          </NavLink>
        </nav>
        <form
          className="nav-search"
          role="search"
          onSubmit={submitSearch}
        >
          <label
            htmlFor="nav-search-input"
            className="sr-only"
          >
            Search titles
          </label>
          <input
            id="nav-search-input"
            type="search"
            placeholder="Search films and series"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
          <button
            type="submit"
            className="button button-secondary compact"
          >
            Search
          </button>
        </form>
      </div>
    </header>
  );
}
