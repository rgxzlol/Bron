"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import Navbar from "../navbar/Navbar";
import {
  profileAvatar,
  profileDecorationLeft,
  profileDecorationRight,
  profileDecorationTop,
  profileGoogle,
  profileTelegram,
} from "../assets/img";
import { useTheme } from "../components/theme/ThemeProvider";
import "./profile.css";

type ProfileDetails = {
  name: string;
  email: string;
  phone: string;
};

type ProfileIconName =
  | "calendar"
  | "heart"
  | "recent"
  | "complaint"
  | "support"
  | "arrow"
  | "edit"
  | "reviews"
  | "theme"
  | "language"
  | "notifications"
  | "update"
  | "logout"
  | "delete"
  | "close";

const initialProfile: ProfileDetails = {
  name: "Muhammadkhon Jurakhonov",
  email: "bronplatform@gmail.com",
  phone: "+998 77 960 89 07",
};

const profileLinks = [
  { label: "Мои бронирования", icon: "calendar" as const, href: "/bookings" },
  { label: "Любимые", icon: "heart" as const, href: "/favorites" },
  { label: "Недавние бронирования", icon: "recent" as const, href: "/bookings#bookings-past" },
  { label: "Мои жалобы", icon: "complaint" as const, href: "/chat" },
];

function ProfileIcon({ name }: { name: ProfileIconName }) {
  const commonProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "calendar":
    case "recent":
      return (
        <svg {...commonProps}>
          <rect x="3.5" y="4.5" width="17" height="16" rx="2" />
          <path d="M7.5 2.75v3.5m9-3.5v3.5m-13 3h17" />
          {name === "recent" && <path d="M12 11.5v3l2 1.25" />}
        </svg>
      );
    case "heart":
      return <svg {...commonProps}><path d="M20.8 8.7c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z" /></svg>;
    case "complaint":
      return <svg {...commonProps}><path d="M8 21h8m-4-3v3m-5-6.5-1.2-5a2 2 0 0 1 3.8-1.1l.5 1.2V5.2a1.8 1.8 0 0 1 3.6 0v4.2l.5-1.2a1.7 1.7 0 0 1 3.2 1l-1.1 5.3A4.5 4.5 0 0 1 13.4 18h-2.8a4.5 4.5 0 0 1-3.6-3.5Z" /></svg>;
    case "support":
    case "notifications":
      return (
        <svg {...commonProps}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-5 4v-4.8A2.5 2.5 0 0 1 4 13.5z" />
          <path d="M8 8h8m-8 4h5" />
        </svg>
      );
    case "arrow":
      return <svg {...commonProps}><path d="M4 12h16m-7-7 7 7-7 7" /></svg>;
    case "edit":
      return <svg {...commonProps}><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z" /><circle cx="9" cy="9" r="1.5" /><path d="m5 17 4.5-4 3 2.5 2.5-2 4 3.5" /></svg>;
    case "reviews":
      return <svg {...commonProps}><path d="M12 2.75 14.85 8.5l6.35.92-4.6 4.48 1.08 6.32L12 17.24l-5.68 2.98 1.08-6.32-4.6-4.48 6.35-.92L12 2.75Z" fill="currentColor" stroke="none" /></svg>;
    case "theme":
      return <svg {...commonProps}><circle cx="12" cy="12" r="3.25" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>;
    case "language":
      return <svg {...commonProps}><circle cx="10.5" cy="10.5" r="7.25" /><path d="M3.5 10.5h14m-7-7.25a11.5 11.5 0 0 1 0 14.5m0-14.5a11.5 11.5 0 0 0 0 14.5M16 16l5 5m0-5-5 5" /></svg>;
    case "update":
      return <svg {...commonProps}><rect x="3" y="3" width="18" height="18" rx="4" /><path d="m7.5 12.5 3 3 6-7" /></svg>;
    case "logout":
      return <svg {...commonProps}><path d="M10 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H10m4-4 4-4-4-4m4 4H8" /></svg>;
    case "delete":
      return <svg {...commonProps}><path d="M4 7h16m-10-3h4m-8 3 1 13h10l1-13M10 10v7m4-7v7" /></svg>;
    case "close":
      return <svg {...commonProps}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  }
}

export default function ProfilePage() {
  const { theme, toggleTheme } = useTheme();
  const [profile, setProfile] = useState(initialProfile);
  const [draft, setDraft] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfile(draft);
    setIsEditing(false);
  }

  function openProfileEditor() {
    setDraft(profile);
    setIsEditing(true);
  }

  return (
    <>
      <Navbar />
      <main className="profile-page">
        <section className="profile-hero" aria-labelledby="profile-name">
          <Image
            className="profile-hero__decoration profile-hero__decoration--top"
            src={profileDecorationTop}
            alt=""
            aria-hidden="true"
            width={776}
            height={284}
          />
          <Image
            className="profile-hero__decoration profile-hero__decoration--left"
            src={profileDecorationLeft}
            alt=""
            aria-hidden="true"
            width={526}
            height={193}
          />
          <Image
            className="profile-hero__decoration profile-hero__decoration--right"
            src={profileDecorationRight}
            alt=""
            aria-hidden="true"
            width={1282}
            height={470}
            loading="eager"
          />
          <div className="profile-hero__avatar-ring">
            <Image
              className="profile-hero__avatar"
              src={profileAvatar}
              alt="Фото профиля"
              width={340}
              height={340}
              priority
            />
          </div>
          <button
            className="profile-hero__avatar-edit"
            type="button"
            aria-label="Редактировать профиль"
            onClick={openProfileEditor}
          >
            <ProfileIcon name="edit" />
          </button>
          <div className="profile-hero__identity">
            <h1 id="profile-name">{profile.name}</h1>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone.replaceAll(" ", "")}`}>{profile.phone}</a>
          </div>
          <div className="profile-hero__stats" aria-label="Статистика профиля">
            <Link className="profile-stat profile-stat--bookings" href="/bookings">
              <ProfileIcon name="calendar" />
              <span>29 бронирований</span>
            </Link>
            <div className="profile-stat profile-stat--rating">
              <ProfileIcon name="reviews" />
              <span>4,9</span>
            </div>
            <div className="profile-stat profile-stat--reviews">
              <ProfileIcon name="support" />
              <span>45 отзывов</span>
            </div>
          </div>
          <button className="profile-hero__edit" type="button" onClick={openProfileEditor}>
            Изменить профиль
          </button>
        </section>

        <div className="profile-columns">
          <section className="profile-card profile-overview" aria-labelledby="profile-overview-title">
            <div className="profile-overview__inner">
              <h2 className="profile-section-title" id="profile-overview-title">Общее</h2>
              <nav className="profile-menu" aria-label="Разделы профиля">
                {profileLinks.map((item) => (
                  <Link className="profile-menu__item" href={item.href} key={item.label}>
                    <ProfileIcon name={item.icon} />
                    <span>{item.label}</span>
                    <span className="profile-menu__arrow"><ProfileIcon name="arrow" /></span>
                  </Link>
                ))}
              </nav>
              <section className="profile-support" aria-labelledby="profile-support-title">
                <ProfileIcon name="support" />
                <div className="profile-support__copy">
                  <h3 id="profile-support-title">Поддержка</h3>
                  <p>Есть проблема? Наша команда всегда готова вам помочь 24/7. Лучшее качество обслуживания только у нас!</p>
                </div>
                <Link className="profile-support__link" href="/chat">
                  Связаться с поддержкой
                </Link>
              </section>
            </div>
          </section>

          <div className="profile-settings">
            <section className="profile-card profile-settings__accounts" aria-labelledby="profile-accounts-title">
              <h2 className="profile-section-title" id="profile-accounts-title">Подключение аккаунта</h2>
              <div className="profile-connections">
                <div className="profile-connection">
                  <Image src={profileGoogle} alt="" aria-hidden="true" width={48} height={48} />
                  <strong>Google</strong>
                  <span className="profile-connection__status is-connected"><i />Подключено</span>
                </div>
                <div className="profile-connection">
                  <Image src={profileTelegram} alt="" aria-hidden="true" width={48} height={48} />
                  <strong>Telegram</strong>
                  <span className="profile-connection__status is-disconnected"><i />Не подключено</span>
                </div>
              </div>
            </section>

            <section className="profile-card profile-settings__preferences" aria-labelledby="profile-settings-title">
              <h2 className="profile-section-title" id="profile-settings-title">Настройки</h2>
              <div className="profile-preference">
                <ProfileIcon name="theme" />
                <span>Тема</span>
                <div className="profile-theme-control" aria-label="Тема оформления">
                  <button
                    className={theme === "light" ? "is-active" : ""}
                    type="button"
                    aria-label="Светлая тема"
                    aria-pressed={theme === "light"}
                    onClick={() => theme !== "light" && toggleTheme()}
                  >
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5.2 15.6a3.4 3.4 0 0 1 .7-6.7 5.8 5.8 0 0 1 11-1.1 3.9 3.9 0 0 1 1.2 7.8H5.2Z" />
                    </svg>
                  </button>
                  <button
                    className={theme === "dark" ? "is-active" : ""}
                    type="button"
                    aria-label="Тёмная тема"
                    aria-pressed={theme === "dark"}
                    onClick={() => theme !== "dark" && toggleTheme()}
                  >
                    <ProfileIcon name="theme" />
                  </button>
                </div>
              </div>
              <div className="profile-preference">
                <ProfileIcon name="language" />
                <span>Язык</span>
                <div className="profile-language-control" aria-label="Выбранный язык: русский">
                  <span>En</span>
                  <span>Uz</span>
                  <span className="is-active">Ru</span>
                </div>
              </div>
              <div className="profile-preference">
                <ProfileIcon name="notifications" />
                <span>Уведомления</span>
                <button
                  className={`profile-notification-toggle${notificationsEnabled ? " is-active" : ""}`}
                  type="button"
                  role="switch"
                  aria-label="Уведомления"
                  aria-checked={notificationsEnabled}
                  onClick={() => setNotificationsEnabled((enabled) => !enabled)}
                >
                  <span />
                </button>
              </div>
              <div className="profile-preference profile-preference--update">
                <ProfileIcon name="update" />
                <span>Обновление 2.0</span>
              </div>
            </section>
          </div>
        </div>

        <div className="profile-actions">
          <button className="profile-actions__logout" type="button">
            <ProfileIcon name="logout" />
            <span>Выйти из аккаунта</span>
          </button>
          <button className="profile-actions__delete" type="button">
            <ProfileIcon name="delete" />
            <span>Удалить профиль</span>
          </button>
        </div>
      </main>

      {isEditing && (
        <div className="profile-modal-backdrop" onClick={() => setIsEditing(false)}>
          <section
            className="profile-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="profile-modal__close"
              type="button"
              aria-label="Закрыть редактирование профиля"
              onClick={() => setIsEditing(false)}
            >
              <ProfileIcon name="close" />
            </button>
            <h2 id="profile-modal-title">Изменить профиль</h2>
            <form onSubmit={saveProfile}>
              <label>
                Имя
                <input
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                  required
                />
              </label>
              <label>
                Электронная почта
                <input
                  type="email"
                  value={draft.email}
                  onChange={(event) => setDraft({ ...draft, email: event.target.value })}
                  required
                />
              </label>
              <label>
                Телефон
                <input
                  type="tel"
                  value={draft.phone}
                  onChange={(event) => setDraft({ ...draft, phone: event.target.value })}
                  required
                />
              </label>
              <button className="profile-modal__save" type="submit">Сохранить</button>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
