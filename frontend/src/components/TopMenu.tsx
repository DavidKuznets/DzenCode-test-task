import { useEffect, useState } from "react";
import { Clock3, ShieldCheck } from "lucide-react";
import { io } from "socket.io-client";

export default function TopMenu() {
  const [now, setNow] = useState(new Date());
  const [sessions, setSessions] = useState(1);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    const socket = io(
      import.meta.env.VITE_SOCKET_URL ?? "http://localhost:4000",
    );
    socket.on("sessions", setSessions);
    return () => {
      window.clearInterval(timer);
      socket.disconnect();
    };
  }, []);
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand__mark">
          <ShieldCheck size={22} />
        </span>
        <strong>INVENTORY</strong>
      </div>
      <input
        className="topbar__search"
        placeholder="Поиск"
        aria-label="Поиск"
      />
      <div className="topbar__time">
        <span>{now.toLocaleDateString("ru-RU", { weekday: "long" })}</span>
        <b>
          {now.toLocaleDateString("ru-RU", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </b>
        <span className="session">
          <Clock3 size={14} />{" "}
          {now.toLocaleTimeString("ru-RU", {
            hour: "2-digit",
            minute: "2-digit",
          })}{" "}
          <em>{sessions}</em>
        </span>
      </div>
    </header>
  );
}
