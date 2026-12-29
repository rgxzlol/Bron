"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import Navbar from "../navbar/Navbar";
import { bookingOne, bookingTwo, bookingThree } from "../assets/img";
import "./chat.css";

type ChatItem = {
  id: string;
  name: string;
  preview: string;
  time: string;
  unread?: boolean;
  avatar: typeof bookingOne;
};

const chats: ChatItem[] = [
  { id: "plow", name: "The plow", preview: "Активные сообщения", time: "14:52", unread: true, avatar: bookingTwo },
  { id: "khinkali", name: "Про Хинкали", preview: "+2 новых сообщения", time: "", unread: false, avatar: bookingThree },
  { id: "rahmat", name: "Рахмат", preview: "Спасибо за бронь.", time: "", avatar: bookingOne },
  { id: "lalita", name: "Лалита", preview: "Спасибо за бронирование!", time: "", avatar: bookingTwo },
  { id: "lalita-2", name: "Лалита", preview: "Спасибо за бронирование!", time: "14:52", avatar: bookingOne },
  { id: "lalita-3", name: "Лалита", preview: "Спасибо большое!", time: "14:52", avatar: bookingThree },
  { id: "lalita-4", name: "Лалита", preview: "Спасибо за бронирование!", time: "14:52", avatar: bookingTwo },
  { id: "lalita-5", name: "Лалита", preview: "Спасибо за бронирование!", time: "14:52", avatar: bookingOne },
];

function SearchIcon() {
  return (
    <svg className="chat-search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M6.6 3.5 9.2 8 7.8 9.7c1.2 2.7 3.1 4.6 5.8 5.8l1.7-1.4 4.5 2.6-1.1 3.1c-.3.8-1.1 1.2-2 1.1C9.6 19.8 4.2 14.4 3.1 7.3c-.2-.9.3-1.7 1.1-2l2.4-1.8Z" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="5" r="1.7" />
      <circle cx="12" cy="12" r="1.7" />
      <circle cx="12" cy="19" r="1.7" />
    </svg>
  );
}

function AttachIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="m8.5 12.7 6.9-6.9a3.3 3.3 0 0 1 4.7 4.7l-8.8 8.8a5 5 0 0 1-7.1-7.1l8.4-8.4" />
    </svg>
  );
}

function EmojiIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 10h.01M15.5 10h.01M8.5 14c1 1.7 2.2 2.5 3.5 2.5s2.5-.8 3.5-2.5" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="m3 11 17-8-8 17-2-7-7-2Z" />
      <path d="m10 13 10-10" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 3v4M17 3v4M3 10h18" />
    </svg>
  );
}

export default function ChatPage() {
  const [activeChatId, setActiveChatId] = useState("khinkali");
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [sentMessages, setSentMessages] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const activeChat = chats.find((chat) => chat.id === activeChatId) ?? chats[0];
  const filteredChats = useMemo(
    () => chats.filter((chat) => chat.name.toLowerCase().includes(search.toLowerCase())),
    [search],
  );

  const sendMessage = (event: FormEvent) => {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;
    setSentMessages((messages) => [...messages, value]);
    setDraft("");
  };

  return (
    <>
      <Navbar />
      <main className="chat-page">
        <section className="chat-layout" aria-label="Чаты">
          <aside className="chat-sidebar">
            <div className="chat-search">
              <SearchIcon />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Поиск чатов"
                aria-label="Поиск чатов"
              />
            </div>
            <div className="chat-avatars" aria-hidden="true">
              {[bookingOne, bookingTwo, bookingThree].map((avatar, index) => (
                <span className="chat-avatars__item" key={index}>
                  <Image src={avatar} alt="" width={32} height={32} />
                </span>
              ))}
            </div>
            <ul className="chat-list">
              {filteredChats.map((chat) => (
                <li key={chat.id}>
                  <button
                    type="button"
                    className={`chat-list__item${activeChatId === chat.id ? " is-active" : ""}`}
                    onClick={() => setActiveChatId(chat.id)}
                  >
                    <span className="chat-list__avatar">
                      <Image src={chat.avatar} alt="" width={48} height={48} />
                    </span>
                    <span className="chat-list__copy">
                      <span className="chat-list__name">{chat.name}</span>
                      <span className="chat-list__preview">{chat.preview}</span>
                    </span>
                    <span className="chat-list__meta">
                      {chat.unread && <span className="chat-list__unread">1</span>}
                      {chat.time}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="chat-main">
            <header className="chat-header">
              <span className="chat-header__avatar">
                <Image src={activeChat.avatar} alt="" width={52} height={52} />
              </span>
              <div className="chat-header__copy">
                <div className="chat-header__title-row">
                  <h1 className="chat-header__title">{activeChat.name}</h1>
                  <span className="chat-header__online">В сети</span>
                </div>
                <span className="chat-header__subtitle">Ресторан · Узбекская кухня</span>
              </div>
              <div className="chat-header__actions">
                <button type="button" className="chat-header__action" aria-label="Позвонить">
                  <PhoneIcon />
                </button>
                <button
                  type="button"
                  className="chat-header__action"
                  aria-label="Меню чата"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((open) => !open)}
                >
                  <MoreIcon />
                </button>
              </div>
              {menuOpen && (
                <div className="chat-context-menu" role="menu">
                  <button type="button" role="menuitem">Перенести бронь</button>
                  <button type="button" role="menuitem">Очистить историю</button>
                  <button type="button" role="menuitem">Заблокировать</button>
                  <button type="button" role="menuitem" className="is-danger">Удалить чат</button>
                </div>
              )}
            </header>

            <div className="chat-messages" aria-live="polite">
              <div className="chat-date">
                <span className="chat-date__icon">
                  <CalendarIcon />
                  The plow · 27 сентября 15:00
                </span>
              </div>

              <article className="chat-message">
                <span className="chat-message__avatar">
                  <Image src={bookingOne} alt="" width={30} height={30} />
                </span>
                <div className="chat-message__stack">
                  <div className="chat-message__bubble">Здравствуйте, да ваш бронь подтвержден!</div>
                  <div className="chat-message__time">14:52 <span className="chat-message__status">✓✓</span></div>
                </div>
              </article>

              <article className="chat-message is-outgoing">
                <div className="chat-message__stack">
                  <div className="chat-message__bubble">Спасибо большое!</div>
                  <div className="chat-message__time">14:53 <span className="chat-message__status">✓</span></div>
                </div>
              </article>

              <article className="chat-message">
                <span className="chat-message__avatar">
                  <Image src={bookingOne} alt="" width={30} height={30} />
                </span>
                <div className="chat-message__stack">
                  <div className="chat-message__bubble">Как ваши дела, как жизнь, что делаете?</div>
                  <div className="chat-message__time">14:54 <span className="chat-message__status">✓✓</span></div>
                </div>
              </article>

              <article className="chat-message is-outgoing">
                <div className="chat-message__stack">
                  <div className="chat-message__bubble">Да все хорошо вы как нового вас рас?</div>
                  <div className="chat-message__time">14:53 <span className="chat-message__status">✓</span></div>
                </div>
              </article>

              <article className="chat-message">
                <span className="chat-message__avatar">
                  <Image src={bookingOne} alt="" width={30} height={30} />
                </span>
                <div className="chat-message__stack">
                  <div className="chat-message__bubble">Спасибо, все хорошо</div>
                  <div className="chat-message__time"> <span className="chat-message__status">✓✓</span></div>
                </div>
              </article>

              <article className="chat-message">
                <span className="chat-message__avatar">
                  <Image src={bookingOne} alt="" width={30} height={30} />
                </span>
                <div className="chat-message__stack">
                  <div className="chat-message__booking">
                    <Image className="chat-message__booking-image" src={bookingOne} alt="" width={330} height={118} />
                    <div className="chat-message__booking-copy">
                      <div>
                        <h2 className="chat-message__booking-title">Бронирование стойки</h2>
                        <span className="chat-message__booking-meta"><CalendarIcon /> 27 октября 2024 · 15:00</span>
                        <span className="chat-message__booking-meta">♟ 2 человека</span>
                      </div>
                      <span>подтверждено</span>
                      <button type="button" className="chat-message__booking-button">Посмотреть бронь</button>
                    </div>
                  </div>
                </div>
              </article>

              <article className="chat-message is-outgoing">
                <div className="chat-message__stack">
                  <div className="chat-message__bubble">Здравствуйте как вы</div>
                  <div className="chat-message__time">10:53 <span className="chat-message__status">✓</span></div>
                </div>
              </article>

              {sentMessages.map((message, index) => (
                <article className="chat-message is-outgoing" key={`${message}-${index}`}>
                  <div className="chat-message__stack">
                    <div className="chat-message__bubble">{message}</div>
                    <div className="chat-message__time">Сейчас <span className="chat-message__status">✓</span></div>
                  </div>
                </article>
              ))}
            </div>

            <form className="chat-input" onSubmit={sendMessage}>
              <button type="button" className="chat-input__attach" aria-label="Прикрепить файл">
                <AttachIcon />
              </button>
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Сообщение..."
                aria-label="Сообщение"
              />
              <button type="button" className="chat-input__emoji" aria-label="Смайлы">
                <EmojiIcon />
              </button>
              <button type="submit" className="chat-input__send" aria-label="Отправить">
                <SendIcon />
              </button>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}
