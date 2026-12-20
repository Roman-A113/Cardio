import React, { useLayoutEffect, useRef } from "react";
import { readPageText } from "../lib/readPageText";
import { setSiteSearchDocuments } from "../model/siteSearch.ts";
import AppointmentRulesPage from "@/components/menuPages/AppointmentRulesPage";
import ControllingAuthoritiesPage from "@/components/menuPages/ControllingAuthoritiesPage";
import HistoryPage from "@/components/menuPages/HistoryPage";
import HospitalizationPage from "@/components/menuPages/HospitalizationPage";
import InsuranceOrganizationsPage from "@/components/menuPages/InsuranceOrganizationsPage";
import MedicalCareTypesPage from "@/components/menuPages/MedicalCareTypesPage";
import MedicalTourismPage from "@/components/menuPages/MedicalTourismPage";
import MissionPage from "@/components/menuPages/MissionPage";
import ServicesPage from "@/components/menuPages/ServicesPage";
import VacanciesPage from "../../menuPages/VacanciesPage/VacanciesPage.tsx";
import VisitingRulesPage from "../../menuPages/VisitingRulesPage/VisitingRulesPage.tsx";

const pagesNeedToSearch = [
  { path: "/history", title: "История", element: <HistoryPage /> },
  { path: "/missiya", title: "Миссия", element: <MissionPage /> },
  {
    path: "/kontroliruyushchie-organy",
    title: "Контролирующие органы",
    element: <ControllingAuthoritiesPage />,
  },
  { path: "/vakansii", title: "Вакансии", element: <VacanciesPage /> },
  {
    path: "/pravila-zapisi-na-priem",
    title: "Правила записи на прием",
    element: <AppointmentRulesPage />,
  },
  {
    path: "/gospitalizatsiya-ot-a-do-ya",
    title: "Госпитализация от А до Я",
    element: <HospitalizationPage />,
  },
  { path: "/uslugi", title: "Услуги", element: <ServicesPage /> },
  {
    path: "/vidy-meditsinskoy-pomoshchi",
    title: "Виды медицинской помощи",
    element: <MedicalCareTypesPage />,
  },
  {
    path: "/pravila-i-grafik-poseshcheniya",
    title: "Правила и график посещения",
    element: <VisitingRulesPage />,
  },
  {
    path: "/informatsiya-o-strakhovykh-organizatsiyakh",
    title: "Информация о страховых организациях",
    element: <InsuranceOrganizationsPage />,
  },
  {
    path: "/meditsinskiy-turizm",
    title: "Медицинский туризм",
    element: <MedicalTourismPage />,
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
