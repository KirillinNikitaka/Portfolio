import React from "react";

export default function ProfileCard() {
  return (
    <aside className="profile reveal">
      <div className="intro">
        <span className="intro__dash">-</span>
        <span className="intro__text">Привет! Я</span>
        <span className="intro__icon" aria-hidden="true">
          <img className="intro__gif" src="/flame.gif" alt="" />
        </span>
        <h1 className="profile__name">Кириллин Никита</h1>
      </div>

      <p className="profile__bio">
        <span className="profile__bio-dash">-</span>
        <span className="profile__bio-text">
          Нравится рисовать, прорабатывать новые функции, исследовать и делать интерфейсы
          удобнее. Также усердно работаю над{" "}
          <a href="https://t.me/nickita55" target="_blank" rel="noreferrer">
            телеграм каналом
          </a>
          .
        </span>
      </p>

      <nav className="profile__links" aria-label="Основная навигация">
        <span>Продуктовый Дизайнер</span>
        <a
          href="https://drive.google.com/file/d/11Kaanxqds5ygJ7tewAzRL2xFOECTlJQU/view?usp=sharing"
          target="_blank"
          rel="noreferrer"
        >
          CV
        </a>
        <a href="mailto:tyhar2020@gmail.com">Почта</a>
        <a href="https://t.me/tyharr" target="_blank" rel="noreferrer">
          Написать мне
        </a>
      </nav>
    </aside>
  );
}
