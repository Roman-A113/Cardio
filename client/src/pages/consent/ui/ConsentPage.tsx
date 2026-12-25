import "@/pages/menu-pages/PatientInfoPages.css";
import { CONSENT } from "@/shared/constants";

const ConsentPage: React.FC = () => {
  return (
    <section className="patient-info-page">
      <div className="patient-info-page__content">
        <h1>{CONSENT.title}</h1>

        <article className="patient-info-card">
          <h2>Редакция {CONSENT.version}</h2>
          <p>{CONSENT.placeholderNotice}</p>
          <p>{CONSENT.scopeNote}</p>
        </article>
      </div>
    </section>
  );
};

export default ConsentPage;
