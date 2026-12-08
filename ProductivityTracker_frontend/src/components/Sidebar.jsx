
function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    { name: "Home", icon: "⌂" },
    { name: "Dashboard", icon: "▣" },
    { name: "Calendar", icon: "▦" },
    { name: "Sheets", icon: "▤" },
    { name: "Messages", icon: "✉" ,link: "https://mail.google.com/mail/u/5/#inbox"},
  { name: "Documents", icon: "📄" },  
    { name: "Settings", icon: "⚙" },
  ];

  return (
    <aside className="sidebar">
      <div className="brand-symbol">◉</div>

      <nav className="side-nav">
        {menuItems.map((item) => (
          <button
            key={item.name}
            title={item.name}
            className={
              activePage === item.name ? "active" : ""
            }
            onClick={() => setActivePage(item.name)}
          >
            {item.icon}
          </button>
        ))}
      </nav>

      <button className="logout" title="Logout">
        ⇥
      </button>
    </aside>
  );
}

export default Sidebar;
