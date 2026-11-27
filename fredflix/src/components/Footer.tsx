export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>FredFlix is a portfolio project powered by TMDB data.</p>
        <p>{new Date().getFullYear()} FredFlix.</p>
      </div>
    </footer>
  );
}
