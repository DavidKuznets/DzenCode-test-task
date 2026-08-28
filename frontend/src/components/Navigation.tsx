import { NavLink } from "react-router-dom";

export default function Navigation() {
  return (
    <aside className="sidebar">
      <div className="profile">
        <div className="profile__avatar">AK</div>
        <button className="profile__settings" aria-label="Настройки">
          ⚙
        </button>
      </div>
      <nav>
        {[
          ["/orders", "Приход"],
          ["/products", "Продукты"],
        ].map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? "nav-link nav-link--active" : "nav-link"
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
