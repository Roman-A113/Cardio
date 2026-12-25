import "../PatientInfoPages.css";

const VisitingRulesPage: React.FC = () => {
  return (
      <section className="patient-info-page">
        <div className="patient-info-page__content">
          <h1>Правила и график посещения</h1>

          <article className="patient-info-card">
            <h2>График посещения</h2>
            <p>
              Посещение пациентов стационара разрешено с 13:00 до 15:00 и с
              17:00 до 18:30.
            </p>
            <p>
              Передача посылок с 11:00 до 12:00 и с 17:00 до 18:00.
            </p>
          </article>
        </div>
      </section>
  );
};

export default VisitingRulesPage;