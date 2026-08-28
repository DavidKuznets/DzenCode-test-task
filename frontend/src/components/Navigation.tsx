import { NavLink } from "react-router-dom";

export default function Navigation() {
  return (
    <aside className="sidebar">
      <div className="profile">
        <div className="profile__avatar">AK</div>
        <NavLink className="profile__settings" to="/settings" aria-label="Настройки">⚙</NavLink>
      </div>
      <nav>
        {[
          ["/orders", "Приход"],
          ["/groups", "Группы"],
          ["/products", "Продукты"],
          ["/users", "Пользователи"],
          ["/settings", "Настройки"],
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
