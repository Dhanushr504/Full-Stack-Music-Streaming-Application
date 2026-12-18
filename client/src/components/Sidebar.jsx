import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        Spotify clone 
      </div><br/>

      <nav className="sidebar-nav">
        <button onClick={() => navigate("/")}>
          Home
        </button>

        <button onClick={() => navigate("/")}>
          Search
        </button>

        <button onClick={() => navigate("/library")}>
          Your Library
        </button>

        <button onClick={() => navigate("/playlists")}>
          Your Playlists
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;