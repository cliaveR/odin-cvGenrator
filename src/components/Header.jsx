import "../style/Header.css";
export default function Header({ onExport }) {
  return (
    <header className="top-bar">
      <span className="log">
        <em> </em>
      </span>

      <nav className="topbar-nav">
        <h2 className="dashboard-Header">Dashboard</h2>
      </nav>
      <div className="topbar-actions">
        <button className="btn-primary" onClick={onExport}>
          Export To Pdf
        </button>
      </div>
    </header>
  );
}
