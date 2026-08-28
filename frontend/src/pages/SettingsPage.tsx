import { useState } from "react";
import {
  Bell,
  Check,
  Database,
  LayoutDashboard,
  Save,
  Settings2,
  ShieldCheck,
} from "lucide-react";

const settingsStorageKey = "inventory-settings";

type Settings = {
  warehouseName: string;
  email: string;
  density: "comfortable" | "compact";
  notifications: boolean;
  liveUpdates: boolean;
  language: "ru" | "en";
};

const defaultSettings: Settings = {
  warehouseName: "Основной склад",
  email: "admin@inventory.local",
  density: "comfortable",
  notifications: true,
  liveUpdates: true,
  language: "ru",
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const stored = localStorage.getItem(settingsStorageKey);
      return stored
        ? { ...defaultSettings, ...JSON.parse(stored) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });
  const [isSaved, setIsSaved] = useState(false);

  const updateSetting = <Key extends keyof Settings>(
    key: Key,
    value: Settings[Key],
  ) => {
    setSettings((current) => ({ ...current, [key]: value }));
    setIsSaved(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    localStorage.setItem(settingsStorageKey, JSON.stringify(settings));
    setIsSaved(true);
  };

  return (
    <form className="settings-page" onSubmit={handleSubmit}>
      <div className="settings-page__heading">
        <div>
          <p className="settings-page__eyebrow">Центр управления</p>
          <h1>Настройки</h1>
          <p className="settings-page__intro">
            Настройте рабочее пространство под ежедневную работу со складом.
          </p>
        </div>
        <div className="settings-page__status">
          <span className="settings-page__status-dot" />
          Система активна
        </div>
      </div>

      <div className="settings-layout">
        <section className="settings-section settings-section--profile">
          <div className="settings-section__icon">
            <ShieldCheck size={20} />
          </div>
          <div className="settings-section__body">
            <div className="settings-section__title">
              <div>
                <h2>Профиль склада</h2>
                <p>Основные данные рабочей области</p>
              </div>
              <span className="settings-section__label">Основное</span>
            </div>
            <div className="settings-fields">
              <label>
                Название склада
                <input
                  value={settings.warehouseName}
                  onChange={(event) =>
                    updateSetting("warehouseName", event.target.value)
                  }
                />
              </label>
              <label>
                Ответственный email
                <input
                  type="email"
                  value={settings.email}
                  onChange={(event) =>
                    updateSetting("email", event.target.value)
                  }
                />
              </label>
            </div>
          </div>
        </section>

        <section className="settings-section">
          <div className="settings-section__icon">
            <LayoutDashboard size={20} />
          </div>
          <div className="settings-section__body">
            <div className="settings-section__title">
              <div>
                <h2>Вид рабочего пространства</h2>
                <p>Как показывать большие списки товаров</p>
              </div>
            </div>
            <div
              className="density-switcher"
              role="group"
              aria-label="Плотность таблицы"
            >
              <button
                className={
                  settings.density === "comfortable"
                    ? "density-option density-option--active"
                    : "density-option"
                }
                type="button"
                onClick={() => updateSetting("density", "comfortable")}
              >
                <span className="density-preview density-preview--comfortable" />
                Комфортный
              </button>
              <button
                className={
                  settings.density === "compact"
                    ? "density-option density-option--active"
                    : "density-option"
                }
                type="button"
                onClick={() => updateSetting("density", "compact")}
              >
                <span className="density-preview density-preview--compact" />
                Компактный
              </button>
            </div>
          </div>
        </section>

        <section className="settings-section">
          <div className="settings-section__icon">
            <Bell size={20} />
          </div>
          <div className="settings-section__body">
            <div className="settings-section__title">
              <div>
                <h2>События и обновления</h2>
                <p>Контролируйте фоновые уведомления приложения</p>
              </div>
            </div>
            <label className="settings-toggle">
              <span>
                <b>Уведомления о движении</b>
                <small>Получать сигналы о важных изменениях</small>
              </span>
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(event) =>
                  updateSetting("notifications", event.target.checked)
                }
              />
              <span className="settings-toggle__switch" />
            </label>
            <label className="settings-toggle">
              <span>
                <b>Живые обновления</b>
                <small>Обновлять счётчик активных сессий через Socket.IO</small>
              </span>
              <input
                type="checkbox"
                checked={settings.liveUpdates}
                onChange={(event) =>
                  updateSetting("liveUpdates", event.target.checked)
                }
              />
              <span className="settings-toggle__switch" />
            </label>
          </div>
        </section>

        <section className="settings-section">
          <div className="settings-section__icon">
            <Database size={20} />
          </div>
          <div className="settings-section__body">
            <div className="settings-section__title">
              <div>
                <h2>Система</h2>
                <p>Параметры интерфейса и подключения</p>
              </div>
            </div>
            <label className="settings-select">
              Язык интерфейса
              <select
                value={settings.language}
                onChange={(event) =>
                  updateSetting(
                    "language",
                    event.target.value as Settings["language"],
                  )
                }
              >
                <option value="ru">Русский</option>
                <option value="en">English</option>
              </select>
            </label>
            <div className="settings-version">
              <Settings2 size={16} />
              <span>Inventory workspace</span>
              <b>v1.0.0</b>
            </div>
          </div>
        </section>
      </div>

      <div className="settings-actions">
        {isSaved && (
          <span className="settings-saved">
            <Check size={16} /> Сохранено
          </span>
        )}
        <button className="button button--save" type="submit">
          <Save size={16} /> Сохранить настройки
        </button>
      </div>
    </form>
  );
}
