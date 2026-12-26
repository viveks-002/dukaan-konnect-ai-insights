import { NavLink } from "react-router";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>DukaanKonnect</h2>
      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/conversations">Conversations</NavLink>
        <NavLink to="/assistant">Customer Chat</NavLink>
              <button onClick={() => { localStorage.removeItem("token"); window.location.assign("/login"); }}>
        Log out
      </button>
    </aside>
  );
}