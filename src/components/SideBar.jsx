import "../style/SideBar.css";
const navItems = [
  { label: "Contact", icon: "grid" },
  { label: "Education", icon: "education" },
  { label: "Experience", icon: "briefcase" },

  { label: "Projects", icon: "star" },
  { label: "Skills", icon: "star" },
];
export default function SideBar({ active, onSelect }) {
  // if (active == null && onselect == null) {
  //   return <h1>noValue</h1>;
  // }
  console.log("hello");
  return (
    <>
      <aside className="side-bar">
        <div className="workspace-badge">CV Generator</div>
        <div className="workspace-info">
          <p className="workspace-name">CV Generator</p>
          <p className="workspace-sub">basic CV Generator</p>
        </div>

        <nav className="nav">
          {navItems.map((item) => {
            return (
              <button
                key={item.label}
                className={`nav-item ${active == item.label ? "active" : " "}`}
                onClick={() => onSelect(item.label)}
              >
                {item.label};
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
