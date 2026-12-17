import React from "react";
import { Link } from "react-router-dom";
import "./PopularCategories.css";

const PopularServices: React.FC = () => {
  const services = [
    { title: "Услуги", icon: "/images/stetoscope.jpeg", path: "/uslugi" },
    {
      title: "Виды медицинской помощи",
      icon: "/images/hospital.jpeg",
      path: "/vidy-meditsinskoy-pomoshchi",
    },
    { title: "Специалисты", icon: "/images/specialists.jpeg", path: "/specialists" },
    {
      title: "Правила записи на прием",
      icon: "/images/calendar.jpeg",
      path: "/pravila-zapisi-na-priem",
    },
  ];

  return (
    <div className="popular-categories">
      <div className="categories-grid">
        {services.map((service) => (
          <Link
            to={service.path}
            key={service.path}
            className="category-card"
          >
            <img className="category-icon" src={service.icon} alt="" />
            <span className="category-name">{service.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PopularServices;
