import React from "react";
import {
  authorities,
  hotlineContacts,
} from "../model/authoritiesData";
import { AuthorityCard } from "./AuthorityCard";
import { AuthorityContactRow } from "./AuthorityContactRow";
import "./ControllingAuthoritiesPage.css";

const ControllingAuthoritiesPage: React.FC = () => {
  return (
      <section className="authorities-page">
        <div className="authorities-page__content">
          <h1>Контролирующие органы</h1>
          <div className="authorities-grid">
            {authorities.map((authority) => (
                <AuthorityCard key={authority.name} authority={authority} />
            ))}

            <article className="authority-card authority-card--hotlines">
              <h2>Телефоны доверия по вопросам противодействия коррупции</h2>
              <div className="authority-card__contacts">
                {hotlineContacts.map((contact) => (
                    <AuthorityContactRow
                        key={`${contact.label}-${contact.value}`}
                        contact={contact}
                    />
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
  );
};

export default ControllingAuthoritiesPage;