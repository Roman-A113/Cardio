import React from "react";
import { Link } from "react-router-dom";
import {ROUTES} from "@/shared/routes";
import "./PopularCategories.css";

const PopularServices: React.FC = () => {
  const services = [
    { title: "Услуги", icon: "/images/stetoscope.jpeg", path: ROUTES.priceList },
    {
      title: "Контактная информация",
      icon: "/images/hospital.jpeg",
      path: ROUTES.contacts,
    },
    { title: "Специалисты", icon: "/images/specialists.jpeg", path: ROUTES.specialists },
    {
      title: "Правила записи на прием",
      icon: "/images/calendar.jpeg",
      path: ROUTES.appointmentRules,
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
