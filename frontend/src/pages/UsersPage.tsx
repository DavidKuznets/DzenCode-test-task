import { useMemo, useState } from "react";
import { Plus, Search, UserPlus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import PageTitle from "../components/PageTitle";
import type { AppDispatch, RootState } from "../store";
import { addUser, toggleUserStatus } from "../store/usersSlice";
import type { User } from "../types";

const roles: User["role"][] = ["Администратор", "Менеджер", "Кладовщик"];

export default function UsersPage() {
  const dispatch = useDispatch<AppDispatch>();
  const users = useSelector((state: RootState) => state.users.items);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("Все роли");
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "Кладовщик" as User["role"] });

  const visibleUsers = useMemo(
    () => users.filter((user) => {
      const matchesQuery = `${user.name} ${user.email}`.toLowerCase().includes(query.toLowerCase());
      return matchesQuery && (role === "Все роли" || user.role === role);
    }),
    [query, role, users],
  );

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(addUser(form));
    setForm({ name: "", email: "", role: "Кладовщик" });
    setIsAdding(false);
  };

  return (
    <section className="users-page">
      <div className="users-page__heading">
        <PageTitle title="Пользователи" count={users.length} />
        <button className="button button--save users-page__add" type="button" onClick={() => setIsAdding((value) => !value)}>
          <UserPlus size={16} /> Добавить сотрудника
        </button>
      </div>

      <div className="users-toolbar">
        <label className="users-search">
          <Search size={16} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти сотрудника" />
        </label>
        <label>
          Роль
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            <option>Все роли</option>
            {roles.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>

      {isAdding && (
        <form className="user-form" onSubmit={submit}>
          <label>Имя и фамилия<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} minLength={2} required /></label>
          <label>Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label>
          <label>Роль<select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value as User["role"] })}>{roles.map((item) => <option key={item}>{item}</option>)}</select></label>
          <button className="button button--save" type="submit"><Plus size={16} /> Создать</button>
        </form>
      )}

      <div className="users-list">
        {visibleUsers.map((user) => (
          <article className="user-card" key={user.id}>
            <span className="user-card__avatar">{user.initials}</span>
            <div className="user-card__identity"><b>{user.name}</b><span>{user.email}</span></div>
            <span className="user-card__role">{user.role}</span>
            <button className={user.active ? "user-card__status user-card__status--active" : "user-card__status"} type="button" onClick={() => dispatch(toggleUserStatus(user.id))}>
              <i />{user.active ? "Активен" : "Приостановлен"}
            </button>
          </article>
        ))}
        {visibleUsers.length === 0 && <div className="empty-state">Сотрудники по заданным условиям не найдены.</div>}
      </div>
    </section>
  );
}
