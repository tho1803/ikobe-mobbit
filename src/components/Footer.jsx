export default function Footer({ onNavigate }) {
  return (
    <footer className="app-footer">
      <span>Der MOBBIT – Mobbing frühzeitig erkennen</span>
      <nav className="footer-links">
        <button type="button" onClick={() => onNavigate('impressum')}>
          Impressum
        </button>
        <span aria-hidden="true">·</span>
        <button type="button" onClick={() => onNavigate('datenschutz')}>
          Datenschutz
        </button>
      </nav>
      <span>© Copyright – Alle Rechte bei IKOBE</span>
    </footer>
  );
}
