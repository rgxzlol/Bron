"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Navbar from "../navbar/Navbar";
import { bookingOne, bookingTwo, bookingThree } from "../assets/img";
import {
  placeLocation,
  placeRatingStar,
  placeTime,
  profileIcon,
} from "../assets/svg";
import "./bookings.css";

type BookingStatus = "upcoming" | "past" | "cancelled";
type BookingTab = "upcoming" | "past" | "cancelled";
type SavedBookingStatus = { id: string; status: BookingStatus };

type Booking = {
  id: string;
  status: BookingStatus;
  image: typeof bookingOne;
  title: string;
  address: string;
  date: string;
  guests: number;
  price: number;
  pending?: boolean;
  endingSoon?: boolean;
};

const initialBookings: Booking[] = [
  {
    id: "booking-1",
    status: "upcoming",
    image: bookingOne,
    title: "The plow",
    address: "Amir Temur Avenue 15, Tashkent",
    date: "29 октября · 15:00–17:00",
    guests: 2,
    price: 700000,
    pending: false,
  },
  {
    id: "booking-2",
    status: "upcoming",
    image: bookingTwo,
    title: "The plow",
    address: "Amir Temur Avenue 15, Tashkent",
    date: "29 октября · 15:00–17:00",
    guests: 2,
    price: 700000,
    pending: true,
    endingSoon: true,
  },
  {
    id: "booking-3",
    status: "past",
    image: bookingOne,
    title: "The plow",
    address: "Amir Temur Avenue 15, Tashkent",
    date: "29 октября · 15:00–17:00",
    guests: 2,
    price: 700000,
  },
  {
    id: "booking-4",
    status: "past",
    image: bookingOne,
    title: "The plow",
    address: "Amir Temur Avenue 15, Tashkent",
    date: "29 октября · 15:00–17:00",
    guests: 2,
    price: 700000,
  },
  {
    id: "booking-5",
    status: "cancelled",
    image: bookingTwo,
    title: "The plow",
    address: "Amir Temur Avenue 15, Tashkent",
    date: "29 октября · 15:00–17:00",
    guests: 2,
    price: 700000,
  },
];

const STORAGE_KEY = "bron-bookings";

function formatPrice(price: number) {
  return `${new Intl.NumberFormat("ru-RU").format(price)} сум`;
}

function BookingActionIcon({ name }: { name: "details" | "route" | "chat" | "calendar" | "cancel" }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {name === "details" && (
        <>
          <path d="M7 3.75h7.2L18 7.6v12.65H7z" />
          <path d="M14 3.75V8h4M9.5 12h6M9.5 15.5h6" />
        </>
      )}
      {name === "route" && (
        <>
          <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
          <circle cx="12" cy="10" r="2.3" />
        </>
      )}
      {name === "chat" && (
        <>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-5 4v-4.8A2.5 2.5 0 0 1 4 13.5z" />
          <path d="M8 8h8M8 12h6" />
        </>
      )}
      {name === "calendar" && (
        <>
          <rect x="4" y="5" width="16" height="16" rx="2" />
          <path d="M8 3v4M16 3v4M4 10h16" />
        </>
      )}
      {name === "cancel" && (
        <>
          <path d="M4 7h16M10 11v6M14 11v6" />
          <path d="m6 7 1 14h10l1-14M9 7V4h6v3" />
        </>
      )}
    </svg>
  );
}

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState<BookingTab>("upcoming");
  const [bookings, setBookings] = useState<Booking[]>(() => {
    if (typeof window === "undefined") return initialBookings;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return initialBookings;
      const parsed = JSON.parse(saved) as SavedBookingStatus[];
      if (!Array.isArray(parsed)) return initialBookings;
      return initialBookings.map((booking) => {
        const savedStatus = parsed.find((item) => item.id === booking.id)?.status;
        return savedStatus ? { ...booking, status: savedStatus } : booking;
      });
    } catch {
      return initialBookings;
    }
  });
  const [openDetails, setOpenDetails] = useState<string[]>([]);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [modalBooking, setModalBooking] = useState<Booking | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const savedStatuses: SavedBookingStatus[] = bookings.map(({ id, status }) => ({ id, status }));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedStatuses));
  }, [bookings]);

  const updateStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === bookingId
          ? {
              ...booking,
              status,
              pending: status === "upcoming" ? false : booking.pending,
            }
          : booking,
      ),
    );
    setModalBooking(null);
    setOpenMenu(null);
    setNotice(status === "cancelled" ? "Бронирование отменено." : "Бронирование восстановлено.");
  };

  const tabLabels: Array<{ id: BookingTab; label: string }> = [
    { id: "upcoming", label: "Предстоящие" },
    { id: "past", label: "Прошедшие" },
    { id: "cancelled", label: "Отмененные" },
  ];

  const scrollToSection = (tab: BookingTab) => {
    setActiveTab(tab);
    document.getElementById(`bookings-${tab}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const upcomingBookings = bookings.filter((booking) => booking.status === "upcoming");
  const pastBookings = bookings.filter((booking) => booking.status === "past");
  const cancelledBookings = bookings.filter((booking) => booking.status === "cancelled");
  const bookingCounts: Record<BookingTab, number> = {
    upcoming: upcomingBookings.length,
    past: Math.max(pastBookings.length, 4),
    cancelled: cancelledBookings.length,
  };

  const renderBookingCard = (booking: Booking) => {
    const detailsOpen = openDetails.includes(booking.id);
    return (
      <article
        className={[
          "booking-card",
          booking.status === "upcoming" && booking.pending ? "booking-card--pending" : "",
          detailsOpen ? "booking-card--details-open" : "",
          booking.status === "past" ? "booking-card--past" : "",
          booking.status === "cancelled" ? "booking-card--cancelled" : "",
        ].filter(Boolean).join(" ")}
        key={booking.id}
      >
        <div className="booking-card__main">
          <div className="booking-card__photo">
            <Image
              src={booking.image}
              alt={booking.title}
              fill
              sizes="(max-width: 760px) 112px, (max-width: 1050px) 220px, 323px"
              loading={booking.id === "booking-1" ? "eager" : "lazy"}
            />
          </div>

          <div className="booking-card__info">
            <h2>{booking.title}</h2>
            <div className="booking-card__rating-row">
              <span>Ресторан</span>
              <span aria-hidden="true">·</span>
              <span>Узбекская кухня</span>
              <span className="booking-card__rating">
                <Image src={placeRatingStar} alt="" aria-hidden="true" width={16} height={16} />
                4.6
              </span>
            </div>

            <div className="booking-card__meta">
              <span>
                <Image src={placeLocation} alt="" aria-hidden="true" width={18} height={22} />
                {booking.address}
              </span>
              <span>
                <Image src={placeTime} alt="" aria-hidden="true" width={19} height={19} />
                {booking.date}
              </span>
              <span className="booking-card__guests" aria-label={`${booking.guests} гостя`}>
                <Image src={profileIcon} alt="" aria-hidden="true" width={24} height={24} />
                {booking.guests} персоны
              </span>
            </div>
          </div>

          {booking.status === "upcoming" && (
            <span className={`booking-card__status ${booking.pending ? "is-pending" : "is-confirmed"}`}>
              {booking.pending ? "Ожидание подтверждения" : "Подтверждено"}
            </span>
          )}
          {booking.status === "cancelled" && (
            <span className="booking-card__status is-cancelled">Отмененная бронь</span>
          )}

          {(
            <div
              className="booking-card__addons"
              id={`booking-details-${booking.id}`}
              aria-label="Дополнительные услуги"
              aria-hidden={!detailsOpen}
            >
              {[1, 2, 3].map((item) => (
                <div key={item} className="booking-card__addon">
                  <span className="booking-card__addon-image">
                    <Image src={bookingThree} alt="" aria-hidden="true" width={72} height={72} />
                  </span>
                  <span>
                    <strong>Протеиновый батончик</strong>
                    <small>12 000 сум</small>
                  </span>
                  <b>1x</b>
                </div>
              ))}
            </div>
          )}

          {booking.status === "upcoming" && (
            <>
              <button
                type="button"
                className="booking-card__more"
                aria-label={`Дополнительные действия: ${booking.title}`}
                aria-expanded={openMenu === booking.id}
                aria-controls={`booking-menu-${booking.id}`}
                onClick={() =>
                  setOpenMenu((current) => current === booking.id ? null : booking.id)
                }
              >
                ⋯
              </button>
              {openMenu === booking.id && (
                <div className="booking-card__menu" id={`booking-menu-${booking.id}`}>
                  <Link href="/chat">
                    <BookingActionIcon name="calendar" />
                    Перенести
                  </Link>
                  <button type="button" onClick={() => setModalBooking(booking)}>
                    <BookingActionIcon name="cancel" />
                    Отменить бронь
                  </button>
                </div>
              )}
            </>
          )}

          {booking.status !== "cancelled" && (
            <div className={`booking-card__actions booking-card__actions--${booking.status}`}>
              {booking.status === "upcoming" && (
                <>
                  <button
                    type="button"
                    className={`booking-card__button booking-card__button--outline${detailsOpen ? " booking-card__button--close" : ""}`}
                    aria-expanded={detailsOpen}
                    aria-controls={`booking-details-${booking.id}`}
                    onClick={() =>
                      setOpenDetails((current) =>
                        detailsOpen
                          ? current.filter((id) => id !== booking.id)
                          : [...current, booking.id],
                      )
                    }
                  >
                    <BookingActionIcon name="details" />
                    {detailsOpen ? "Закрыть" : "Детали заказа"}
                  </button>
                  <Link href="/map" className="booking-card__button booking-card__button--outline">
                    <BookingActionIcon name="route" />
                    Маршрут
                  </Link>
                  <Link href="/chat" className="booking-card__button booking-card__button--primary">
                    <BookingActionIcon name="chat" />
                    Чат
                  </Link>
                </>
              )}
              {booking.status === "past" && (
                <>
                  <button
                    type="button"
                    className="booking-card__button booking-card__button--outline"
                    onClick={() => updateStatus(booking.id, "upcoming")}
                  >
                    Повторить
                  </button>
                  <Link href="/chat" className="booking-card__button booking-card__button--primary">
                    Оставить отзыв
                  </Link>
                </>
              )}
            </div>
          )}

          <div className="booking-card__price">
            <strong>{formatPrice(booking.price)}</strong>
            <span>Стоимость услуги</span>
          </div>
        </div>

        {booking.status !== "upcoming" && (
          <button
            type="button"
            className="booking-card__details"
            aria-expanded={detailsOpen}
            onClick={() =>
              setOpenDetails((current) =>
                detailsOpen
                  ? current.filter((id) => id !== booking.id)
                  : [...current, booking.id],
              )
            }
          >
            <span className="booking-card__details-icon">
              <BookingActionIcon name="details" />
            </span>
            <span>{detailsOpen ? "Закрыть" : "Детали заказа"}</span>
            <span className={`booking-card__chevron${detailsOpen ? " is-open" : ""}`} aria-hidden="true">⌄</span>
          </button>
        )}

        {booking.status === "cancelled" && detailsOpen && (
          <div className="booking-card__details-panel">
            <button
              type="button"
              className="booking-card__restore"
              onClick={() => updateStatus(booking.id, "upcoming")}
            >
              Забронировать снова
            </button>
          </div>
        )}
      </article>
    );
  };

  return (
    <>
      <Navbar />
      <main className="bookings-page container">
        <h1 className="bookings-page__title">Мои бронирования</h1>

        <div className="bookings-tabs" role="tablist" aria-label="Тип бронирования">
          {tabLabels.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={activeTab === tab.id ? "is-active" : ""}
              onClick={() => scrollToSection(tab.id)}
            >
              {tab.label}
              <span className="bookings-tabs__count">{bookingCounts[tab.id]}</span>
            </button>
          ))}
        </div>

        {notice && (
          <div className="bookings-notice" role="status" aria-live="polite">
            <span>{notice}</span>
            <button type="button" aria-label="Закрыть уведомление" onClick={() => setNotice(null)}>×</button>
          </div>
        )}

        <section className="bookings-list" aria-live="polite">
          <section id="bookings-upcoming" className="bookings-section">
            {upcomingBookings.length > 0 ? (
              <div className="bookings-section__cards">
                {upcomingBookings.map(renderBookingCard)}
              </div>
            ) : (
              <div className="bookings-empty">
                <h2>Предстоящих бронирований нет</h2>
                <Link href="/">Посмотреть места</Link>
              </div>
            )}
          </section>

          <section id="bookings-past" className="bookings-section">
            <h2 className="bookings-section__title">Прошедшие</h2>
            {pastBookings.length > 0 ? (
              <div className="bookings-section__cards">
                {pastBookings.map(renderBookingCard)}
              </div>
            ) : (
              <div className="bookings-empty">Прошедших бронирований нет</div>
            )}
          </section>

          <section id="bookings-cancelled" className="bookings-section">
            <h2 className="bookings-section__title">Отмененные</h2>
            {cancelledBookings.length > 0 ? (
              <div className="bookings-section__cards">
                {cancelledBookings.map(renderBookingCard)}
              </div>
            ) : (
              <div className="bookings-empty">Отменённых бронирований нет</div>
            )}
          </section>
        </section>
      </main>

      {modalBooking && (
        <div className="booking-modal-backdrop" role="presentation" onMouseDown={() => setModalBooking(null)}>
          <div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <h2 id="cancel-title">Отменить бронирование?</h2>
            <p>Бронирование в «{modalBooking.title}» будет перенесено в раздел отменённых.</p>
            <div className="booking-modal__actions">
              <button type="button" onClick={() => setModalBooking(null)}>Назад</button>
              <button type="button" className="is-danger" onClick={() => updateStatus(modalBooking.id, "cancelled")}>
                Отменить
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
