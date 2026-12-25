import "@/pages/menu-pages/PatientInfoPages.css";
import "./DMSPage.css";

const insuranceCompanies = [
    "Абсолют страхование",
    "Ак Барс-Мед",
    "Альфа страхование",
    "СОГАЗ",
    "ВСК",
    'Доктис ("Диджитал Медикэл Оперейшнс")',
    "Капитал лайф",
    "ПСБ страхование",
    "Ренесанс страхование",
    "Ресо-гарантия",
    "Росгосстрах",
    "Сбербанк страхование (не СберЗдоровье)",
    "Совкомбанк страхование",
    "Согласие",
    "Страховая компания XXI век",
    "Энергогарант",
    "Югория",
];

export default function DMSPage() {
    return (
        <section className="patient-info-page">
            <div className="patient-info-page__content">
                <h1>ДМС</h1>

                <article className="patient-info-card">
                    <p>
                        В Уральский Институт Кардиологии можно попасть по полису
                        Дополнительного Медицинского Страхования. Для записи обратитесь,
                        пожалуйста, по номеру{" "}
                        <a className="patient-info-link" href="tel:+73432243331">
                            (343) 224-33-31
                        </a>
                        . После этого необходимо запросить гарантийное письмо в вашей
                        страховой компании, они направят его на электронную почту,
                        прописанную в договоре (
                        <a className="patient-info-link" href="mailto:ps@cardio-burg.ru">
                            ps@cardio-burg.ru
                        </a>
                        ).
                    </p>
                </article>

                <article className="patient-info-card">
                    <h2>Список страховых компаний, с которыми мы сотрудничаем</h2>
                    <ul className="dms-companies">
                        {insuranceCompanies.map((company) => (
                            <li key={company}>{company}</li>
                        ))}
                    </ul>
                </article>
            </div>
        </section>
    );
}