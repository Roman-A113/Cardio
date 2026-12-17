import { useState } from "react";
import "./MissionPage.css";

type MissionItem = {
  title: string;
  text: string;
};

const missionItems: MissionItem[] = [
  {
    title:
      "Снижать смертность от сердечно-сосудистых заболеваний в Свердловской области",
    text: "Это главная причина, по которой центр был создан. Мы продолжаем это дело: совершенствуем организацию помощи и внедряем новые методы лечения.",
  },
  {
    title: "Быть учебно-методической базой региона",
    text: "Институт с самого начала задумывался как центр, который делится знаниями с медицинскими организациями области. Мы проводим обучение для врачей, а для пациентов организуем занятия о сердечном здоровье. Мы работаем с территориями: проводим выездные консультации, встречаемся с руководителями больниц и поликлиник, вместе анализируем проблемные точки.",
  },
  {
    title: "Развивать профилактику и информирование",
    text: "Мы развиваем школы пациентов, где рассказываем о первых признаках заболеваний, факторах риска и принципах здорового образа жизни. Пациенты часто обращаются слишком поздно, уже в тяжёлом состоянии: боятся потерять доход, много работают, привыкли не замечать симптомы. Многих проблем можно избежать, если обратиться за помощью вовремя.",
  },
  {
    title: "Работать ради пациентов",
    text: "Каждый из нас работает ради них, и мы ценим друг в друге профессионализм и тактичность.",
  },
  {
    title: "Растить специалистов",
    text: "Врачам и всему коллективу должно быть интересно работать и профессионально расти.",
  },
];

const MissionPage: React.FC = () => {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const toggleItem = (index: number) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <section className="mission-page">
      <div className="mission-page__content">
        <header className="mission-hero">
          <img
            className="mission-hero__image"
            src="/images/part_1.png"
            alt="Сердце в ладонях — символ заботы о сердце"
          />
          <h1 className="mission-hero__title">
            Наша миссия — лечить сердца
          </h1>
          <p className="mission-hero__text">
            Это наше призвание с 1976 года. Мы
            лечим пациентов с острыми и хроническими заболеваниями сердца и
            сосудов, опираясь на современные технологии и накопленный за 50 лет
            опыт.
          </p>
        </header>

        <div className="mission-grid">
          {missionItems.map((item, index) => {
            const isOpen = openItems.has(index);
            const toggleId = `mission-card-toggle-${index}`;
            const bodyId = `mission-card-body-${index}`;

            return (
              <article
                key={item.title}
                className={`mission-card${
                  isOpen ? " mission-card--open" : ""
                }`}
              >
                <button
                  id={toggleId}
                  type="button"
                  className="mission-card__toggle"
                  aria-expanded={isOpen}
                  aria-controls={bodyId}
                  onClick={() => toggleItem(index)}
                >
                  <span className="mission-card__title">{item.title}</span>
                  <span className="mission-card__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </button>

                <div
                  id={bodyId}
                  className="mission-card__body"
                  role="region"
                  aria-labelledby={toggleId}
                  aria-hidden={!isOpen}
                >
                  <div className="mission-card__body-inner">
                    <p>{item.text}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MissionPage;
