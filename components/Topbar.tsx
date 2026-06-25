type TopbarProps = {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Topbar({
  sidebarOpen,
  setSidebarOpen,
}: TopbarProps) {
  return (
    <header className="topbar">

      <button
        className="menu-btn"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        ☰
      </button>

      <input
        className="search-box"
        placeholder="Search employees, requests..."
      />

      <div className="avatar">
        CO
      </div>
      <button className="logout-btn"onClick={() => {localStorage.removeItem("user");window.location.href = "/";}}>Logout</button>
    </header>
  );
}