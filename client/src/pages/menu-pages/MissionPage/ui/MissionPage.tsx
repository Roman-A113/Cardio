import React from "react";
import { missionItems } from "../model/missionData";
import { useMissionAccordion } from "../model/useMissionAccordion";
import { MissionCard } from "./MissionCard";
import "./MissionPage.css";

const MissionPage: React.FC = () => {
  const { toggleItem, isOpen } = useMissionAccordion();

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
              Это наше призвание с 1976 года. Мы лечим пациентов с острыми и
              хроническими заболеваниями сердца и сосудов, опираясь на современные
              технологии и накопленный за 50 лет опыт.
            </p>
          </header>

          <div className="mission-grid">
            {missionItems.map((item, index) => (
                <MissionCard
                    key={item.title}
                    item={item}
                    index={index}
                    isOpen={isOpen(index)}
                    onToggle={toggleItem}
                />
            ))}
          </div>
        </div>
      </section>
  );
};

export default MissionPage;