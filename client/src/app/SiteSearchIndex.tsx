import React, { useLayoutEffect, useRef } from "react";
import { ROUTES } from "@/shared/routes"
import { setSiteSearchDocuments, readPageText } from "@/features/site-search";
import AppointmentRulesPage from "@/pages/menu-pages/AppointmentRulesPage";
import ControllingAuthoritiesPage from "@/pages/menu-pages/ControllingAuthoritiesPage";
import HistoryPage from "@/pages/menu-pages/HistoryPage";
import HospitalizationPage from "@/pages/menu-pages/HospitalizationPage";
import InsuranceOrganizationsPage from "@/pages/menu-pages/InsuranceOrganizationsPage";
import MedicalCareTypesPage from "@/pages/menu-pages/MedicalCareTypesPage";
import MedicalTourismPage from "@/pages/menu-pages/MedicalTourismPage";
import MissionPage from "@/pages/menu-pages/MissionPage";
import ServicesPage from "@/pages/menu-pages/ServicesPage";
import PriceListPage from "@/pages/menu-pages/PriceListPage";
import VacanciesPage from "@/pages/menu-pages/VacanciesPage";
import VisitingRulesPage from "@/pages/menu-pages/VisitingRulesPage";
import ContactsPage from "@/pages/menu-pages/contacts";
import AntiCorruptionPage from "@/pages/menu-pages/AntiCorruptionPage";
import DmsPage from "@/pages/menu-pages/DMSPage";

const pagesNeedToSearch = [
  { path: ROUTES.history, title: "История", element: <HistoryPage /> },
  { path: ROUTES.mission, title: "Миссия", element: <MissionPage /> },
  {
    path: ROUTES.controllingAuthorities,
    title: "Контролирующие органы",
    element: <ControllingAuthoritiesPage />,
  },
  { path: ROUTES.vacancies, title: "Вакансии", element: <VacanciesPage /> },
  {
    path: ROUTES.appointmentRules,
    title: "Правила записи на прием",
    element: <AppointmentRulesPage />,
  },
  {
    path: ROUTES.hospitalization,
    title: "Госпитализация от А до Я",
    element: <HospitalizationPage />,
  },
  { path: ROUTES.services, title: "Услуги", element: <ServicesPage /> },
  { path: ROUTES.priceList, title: "Прейскурант", element: <PriceListPage /> },
  {
    path: ROUTES.medicalCareTypes,
    title: "Виды медицинской помощи",
    element: <MedicalCareTypesPage />,
  },
  {
    path: ROUTES.visitingRules,
    title: "Правила и график посещения",
    element: <VisitingRulesPage />,
  },
  {
    path: ROUTES.insuranceOrganizations,
    title: "Информация о страховых организациях",
    element: <InsuranceOrganizationsPage />,
  },
  {
    path: ROUTES.medicalTourism,
    title: "Медицинский туризм",
    element: <MedicalTourismPage />,
  },
  {
    path: ROUTES.contacts,
    title: "Контакты",
    element: <ContactsPage />,
  },
  {
    path: ROUTES.antiCorruption,
    title: "Противодействие коррупции",
    element: <AntiCorruptionPage />,
  },
  {
    path: ROUTES.dms,
    title: "ДМС",
    element: <DmsPage />,
  },
];


const SiteSearchIndex: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const pages = Array.from(
      containerRef.current?.querySelectorAll<HTMLElement>(
        "[data-site-search-path]",
      ) ?? [],
    );

    const pageDocuments = pages.map((page) => {
      const content = readPageText(page);

      return {
        path: page.dataset.siteSearchPath ?? "/",
        title:
          page.dataset.siteSearchTitle ??
          page.querySelector("h1")?.textContent?.trim() ??
          "Раздел",
        section: "",
        content,
      };
    });

    setSiteSearchDocuments(pageDocuments);
  }, []);

  return (
    <div
      className="site-search-index"
      ref={containerRef}
      hidden
      aria-hidden="true"
    >
      {pagesNeedToSearch.map((page) => (
        <div
          key={page.path}
          data-site-search-path={page.path}
          data-site-search-title={page.title}
        >
          {page.element}
        </div>
      ))}
    </div>
  );
};

export default SiteSearchIndex;
