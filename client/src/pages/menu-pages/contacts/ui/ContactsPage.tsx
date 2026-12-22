import "./ContactsPage.css";

export default function ContactsPage() {
    return (
        <section className="contacts-page">
            <div className="contacts-page__content">
                <h1>Контакты</h1>

                <article className="contacts-card">
                    <h2>ГБУЗ СО «Уральский институт кардиологии»</h2>
                    <p className="contacts-card__label">Полное наименование</p>
                    <p>
                        Государственное бюджетное учреждение здравоохранения Свердловской
                        области Научно-практический центр специализированных видов
                        медицинской помощи «УРАЛЬСКИЙ ИНСТИТУТ КАРДИОЛОГИИ»
                    </p>
                </article>

                <article className="contacts-card">
                    <h2>Адрес</h2>
                    <address className="contacts-card__address">
                        620144, г. Екатеринбург, ул. 8 Марта, 78а, корпус 1
                    </address>
                </article>

                <article className="contacts-card">
                    <h2>Телефоны</h2>

                    <div className="contacts-block">
                        <h3>Единый контактный центр</h3>
                        <p className="contacts-block__phone">
                            <a href="tel:+73432243331">+7 (343) 224-33-31</a>
                        </p>
                        <p>По будням: с 8:00 до 19:00</p>
                        <p>Выходные: с 8:30 до 18:00</p>
                    </div>

                    <div className="contacts-block">
                        <h3>Отделение кардиореанимации и интенсивной терапии</h3>
                        <p className="contacts-block__phone">
                            <a href="tel:+73432575405">+7 (343) 257-54-05</a>
                        </p>
                        <p>Внутренний телефон: 136, 142, 138</p>
                        <p>
                            Звонки принимаются с 13:00 до 14:00 и с 17:00 до 18:30
                        </p>
                    </div>
                </article>

                <article className="contacts-card">
                    <h2>Электронная почта</h2>
                    <p>
                        <a href="mailto:reception@cardio-burg.ru">
                            reception@cardio-burg.ru
                        </a>
                    </p>
                </article>

                <article className="contacts-card">
                    <h2>Приём передач</h2>
                    <p>Приём передач осуществляется ежедневно:</p>
                    <ul className="contacts-list">
                        <li>с 11:00 до 13:00</li>
                        <li>с 17:00 до 19:00</li>
                    </ul>
                </article>

                <article className="contacts-card">
                    <h2>Мы в социальных сетях</h2>
                    <ul className="contacts-socials">
                        <li>
                            <a
                                href="https://max.ru/id6661008786_gos"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                MAX
                            </a>
                        </li>
                        <li>
                            <a
                                href="https://vk.ru/public219796498"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                ВКонтакте
                            </a>
                        </li>
                    </ul>
                </article>
            </div>
        </section>
    );
}