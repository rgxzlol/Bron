'use client'

import { bookingIcon, chatIcon, dropdownIcon, favoriteIcon, homeIcon, languageIcon, lightThemeIcon, locationIcon, mapIcon, notificationIcon, profileIcon } from "../assets/svg";
import { notificationMailbox } from "../assets/img";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import './navbar.css'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "../components/theme/ThemeProvider";

const regions = [
    "Ташкент",
    "Каракалпакстан",
    "Андижан",
    "Бухара",
    "Джизак",
    "Карши",
    "Навои",
    "Наманган",
    "Самарканд",
    "Термез",
    "Гулистан",
    "Хорезм",
    "Фергана",
];

const languages = ["Русский", "O‘zbek", "English"];

export default function Navbar({ onRegionChange }: { onRegionChange?: (region: string) => void } = {}) {
    const { theme, toggleTheme } = useTheme();
    const pathname = usePathname();
    const [selectedRegion, setSelectedRegion] = useState(regions[0]);
    const [isRegionMenuOpen, setIsRegionMenuOpen] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
    const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [notificationsCleared, setNotificationsCleared] = useState(false);
    const locationRef = useRef<HTMLDivElement>(null);
    const locationButtonRef = useRef<HTMLButtonElement>(null);
    const languageRef = useRef<HTMLDivElement>(null);
    const languageButtonRef = useRef<HTMLButtonElement>(null);
    const locationMenuRef = useRef<HTMLUListElement>(null);
    const languageMenuRef = useRef<HTMLUListElement>(null);
    const notificationsRef = useRef<HTMLDivElement>(null);
    const dragStateRef = useRef<{ element: HTMLElement; startY: number; scrollTop: number; moved: boolean } | null>(null);

    useEffect(() => {
        const handlePointerDown = (event: PointerEvent) => {
            const target = event.target as HTMLElement;
            const menu = target.closest<HTMLElement>(".navbar__location_menu, .navbar__lang_menu");
            if (!menu) return;

            dragStateRef.current = {
                element: menu,
                startY: event.clientY,
                scrollTop: menu.scrollTop,
                moved: false,
            };
            menu.setPointerCapture(event.pointerId);
        };

        const handlePointerMove = (event: PointerEvent) => {
            const drag = dragStateRef.current;
            if (!drag) return;

            const distance = event.clientY - drag.startY;
            if (Math.abs(distance) > 4) drag.moved = true;
            drag.element.scrollTop = drag.scrollTop - distance;
        };

        const handlePointerUp = (event: PointerEvent) => {
            const drag = dragStateRef.current;
            if (!drag) return;

            if (drag.element.hasPointerCapture(event.pointerId)) {
                drag.element.releasePointerCapture(event.pointerId);
            }
            if (drag.moved) {
                const preventClick = (clickEvent: MouseEvent) => {
                    clickEvent.preventDefault();
                    clickEvent.stopPropagation();
                    document.removeEventListener("click", preventClick, true);
                };
                document.addEventListener("click", preventClick, true);
                window.setTimeout(() => document.removeEventListener("click", preventClick, true), 0);
            }
            dragStateRef.current = null;
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("pointermove", handlePointerMove);
        document.addEventListener("pointerup", handlePointerUp);
        document.addEventListener("pointercancel", handlePointerUp);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("pointermove", handlePointerMove);
            document.removeEventListener("pointerup", handlePointerUp);
            document.removeEventListener("pointercancel", handlePointerUp);
        };
    }, []);

    useEffect(() => {
        if (!isRegionMenuOpen && !isLanguageMenuOpen && !isNotificationsOpen) {
            return;
        }

        const handlePointerDown = (event: PointerEvent) => {
            if (!locationRef.current?.contains(event.target as Node)) {
                setIsRegionMenuOpen(false);
            }
            if (!languageRef.current?.contains(event.target as Node)) {
                setIsLanguageMenuOpen(false);
            }
            if (!notificationsRef.current?.contains(event.target as Node)) {
                setIsNotificationsOpen(false);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsRegionMenuOpen(false);
                setIsLanguageMenuOpen(false);
                setIsNotificationsOpen(false);
                if (isLanguageMenuOpen) {
                    languageButtonRef.current?.focus();
                } else {
                    locationButtonRef.current?.focus();
                }
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isRegionMenuOpen, isLanguageMenuOpen, isNotificationsOpen]);

    return (
        <header className="navbar">
            <Link href="/" className="navbar__brand" aria-label="BRON — главная">
                BRON
            </Link>
            <nav className="navbar__navigation" aria-label="Основная навигация">
                <ul className="navbar__menu">
                    {[
                        { href: "/", label: "Главная", icon: homeIcon },
                        { href: "/map", label: "Карта", icon: mapIcon },
                        { href: "/favorites", label: "Любимые", icon: favoriteIcon },
                        { href: "/bookings", label: "Бронирование", icon: bookingIcon },
                        { href: "/chat", label: "Чат", icon: chatIcon },
                    ].map(({ href, label, icon }) => (
                        <li key={href}>
                            <Link
                                href={href}
                                className="navbar__menu_link"
                                aria-label={label}
                                aria-current={pathname === href ? "page" : undefined}
                                title={label}
                            >
                                <Image src={icon} alt="" aria-hidden="true" />
                                <span className="navbar__menu_label">{label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="navbar__location" ref={locationRef}>
                <button
                    ref={locationButtonRef}
                    type="button"
                    className="navbar__location_trigger"
                    aria-label={`Регион: ${selectedRegion}`}
                    aria-expanded={isRegionMenuOpen}
                    aria-controls="navbar-region-menu"
                    onClick={() => {
                        setIsRegionMenuOpen((isOpen) => !isOpen);
                        setIsLanguageMenuOpen(false);
                    }}
                >
                    <Image src={locationIcon} alt="" aria-hidden="true" />
                    <span className="navbar__location_selected">{selectedRegion}</span>
                    <Image
                        className="navbar__location_arrow"
                        src={dropdownIcon}
                        alt=""
                        aria-hidden="true"
                    />
                </button>
                {isRegionMenuOpen && (
                    <ul ref={locationMenuRef} className="navbar__location_menu" id="navbar-region-menu">
                        {regions.map((region) => (
                            <li key={region}>
                                <button
                                    type="button"
                                    className="navbar__location_option"
                                    aria-pressed={selectedRegion === region}
                                    onClick={() => {
                                        setSelectedRegion(region);
                                        onRegionChange?.(region);
                                        setIsRegionMenuOpen(false);
                                    }}
                                >
                                    {region}
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            <button
                className="navbar__theme"
                type="button"
                aria-label={theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"}
                title={theme === "dark" ? "Светлая тема" : "Тёмная тема"}
                aria-pressed={theme === "dark"}
                onClick={toggleTheme}
            >
                {theme === "dark" ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
                    </svg>
                ) : (
                    <Image src={lightThemeIcon} alt="" aria-hidden="true" />
                )}
            </button>
            <div className="navbar__lang" ref={languageRef}>
                <button
                    ref={languageButtonRef}
                    type="button"
                    className="navbar__lang_trigger"
                    aria-label={`Язык: ${selectedLanguage}`}
                    aria-expanded={isLanguageMenuOpen}
                    aria-controls="navbar-language-menu"
                    onClick={() => {
                        setIsLanguageMenuOpen((isOpen) => !isOpen);
                        setIsRegionMenuOpen(false);
                    }}
                >
                    <Image src={languageIcon} alt="" aria-hidden="true" />
                    <span className="navbar__lang_selected">{selectedLanguage}</span>
                    <Image
                        className="navbar__lang_arrow"
                        src={dropdownIcon}
                        alt=""
                        aria-hidden="true"
                    />
                </button>
                {isLanguageMenuOpen && (
                    <ul ref={languageMenuRef} className="navbar__lang_menu" id="navbar-language-menu">
                        {languages.map((language) => (
                            <li key={language}>
                                <button
                                    type="button"
                                    className="navbar__lang_option"
                                    aria-pressed={selectedLanguage === language}
                                    onClick={() => {
                                        setSelectedLanguage(language);
                                        setIsLanguageMenuOpen(false);
                                    }}
                                >
                                    {language}
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            <div className="navbar__notifications" ref={notificationsRef}>
                <button
                    className="navbar__notification"
                    type="button"
                    aria-label="Уведомления"
                    title="Уведомления"
                    aria-expanded={isNotificationsOpen}
                    aria-controls="navbar-notifications-popover"
                    onClick={() => {
                        setIsNotificationsOpen((open) => !open);
                        setIsRegionMenuOpen(false);
                        setIsLanguageMenuOpen(false);
                    }}
                >
                    <Image src={notificationIcon} alt="" aria-hidden="true" />
                </button>
                {isNotificationsOpen && (
                    <div
                        className="navbar__notifications-popover"
                        id="navbar-notifications-popover"
                        role="dialog"
                        aria-label="Уведомления"
                    >
                        {!notificationsCleared && (
                            <div className="navbar__notifications-header">
                                <h2>Уведомления</h2>
                            </div>
                        )}
                        <button
                            type="button"
                            className="navbar__notifications-close"
                            aria-label="Закрыть уведомления"
                            onClick={() => setIsNotificationsOpen(false)}
                        >
                            <svg viewBox="0 0 34 34" fill="none" aria-hidden="true">
                                <path d="M20 6h7a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2h-7M15 11l-6 6 6 6M9 17h15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        {notificationsCleared ? (
                            <div className="navbar__notifications-empty">
                                <Image
                                    className="navbar__notifications-empty-illustration"
                                    src={notificationMailbox}
                                    alt=""
                                    aria-hidden="true"
                                    priority
                                />
                                <strong>Уведомлений нет</strong>
                                <p>Когда уведомления появятся вы увидете их здесь</p>
                            </div>
                        ) : (
                            <>
                                <div className="navbar__notifications-list">
                                    <article className="navbar__notification-item">
                                        <span className="navbar__notification-item-icon" aria-hidden="true">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                                <rect x="3" y="5" width="18" height="16" rx="2" />
                                                <path d="M7 3v4M17 3v4M3 10h18" />
                                            </svg>
                                        </span>
                                        <span className="navbar__notification-item-copy">
                                            <strong>Напоминание о бронировании</strong>
                                            <small>У вас завтра бронь в BronFitness</small>
                                        </span>
                                        <time>09:00</time>
                                    </article>
                                    <article className="navbar__notification-item">
                                        <span className="navbar__notification-item-icon" aria-hidden="true">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                                <path d="M3 10h18M7 15h3" />
                                            </svg>
                                        </span>
                                        <span className="navbar__notification-item-copy">
                                            <strong>Платеж успешно выполнен</strong>
                                            <small>Платеж на 98 000 сум прошёл успешно!</small>
                                        </span>
                                        <time>09:00</time>
                                    </article>
                                    <article className="navbar__notification-item">
                                        <span className="navbar__notification-item-icon" aria-hidden="true">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                                <path d="M4 9h16v11H4zM4 9l8-5 8 5M9 20v-7h6v7" />
                                                <circle cx="18" cy="18" r="3" fill="currentColor" stroke="none" />
                                            </svg>
                                        </span>
                                        <span className="navbar__notification-item-copy">
                                            <strong>Акция для вас!</strong>
                                            <small>Скидка 20% на все услуги до конца недели!</small>
                                        </span>
                                        <time>09:00</time>
                                    </article>
                                </div>
                                <button
                                    type="button"
                                    className="navbar__notifications-clear"
                                    onClick={() => setNotificationsCleared(true)}
                                >
                                    Удалить все
                                </button>
                            </>
                        )}
                    </div>
                )}
            </div>
            <Link
                className="navbar__profile"
                href="/profile"
                aria-label="Профиль"
                title="Профиль"
                aria-current={pathname === "/profile" ? "page" : undefined}
            >
                <Image src={profileIcon} alt="" aria-hidden="true" />
            </Link>

        </header>
    )
}