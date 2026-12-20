import {Route, Routes} from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import News from "@/components/News";
import HistoryPage from "@/components/menuPages/HistoryPage";
import MissionPage from "@/components/menuPages/MissionPage";
import ControllingAuthoritiesPage from "@/components/menuPages/ControllingAuthoritiesPage";
import VacanciesPage from "@/components/menuPages/VacanciesPage/VacanciesPage.tsx";
import AppointmentRulesPage from "@/components/menuPages/AppointmentRulesPage";
import HospitalizationPage from "@/components/menuPages/HospitalizationPage";
import ServicesPage from "@/components/menuPages/ServicesPage";
import MedicalCareTypesPage from "@/components/menuPages/MedicalCareTypesPage";
import VisitingRulesPage from "@/components/menuPages/VisitingRulesPage/VisitingRulesPage.tsx";
import InsuranceOrganizationsPage from "@/components/menuPages/InsuranceOrganizationsPage";
import MedicalTourismPage from "@/components/menuPages/MedicalTourismPage";
import SpecialistsPage from "@/components/menuPages/SpecialistsPage/SpecialistsPage.tsx";
import AppointmentForm from "@/components/AppointmentForm";
import AuthPage from "@/components/AuthPage";
import LKPage from "@/components/LKPage";
import { SiteSearchResults } from "@/components/SiteSearch";
import NotFoundPage from "@/components/NotFoundPage";

export function AppRoutes() {
    return (
        <Routes>
            <Route
                path="/"
                element={
                    <>
                        <HeroSection />
                        <News />
                    </>
                }
            />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/missiya" element={<MissionPage />} />
            <Route
                path="/kontroliruyushchie-organy"
                element={<ControllingAuthoritiesPage />}
            />
            <Route path="/vakansii" element={<VacanciesPage />} />
            <Route
                path="/pravila-zapisi-na-priem"
                element={<AppointmentRulesPage />}
            />
            <Route
                path="/gospitalizatsiya-ot-a-do-ya"
                element={<HospitalizationPage />}
            />
            <Route path="/uslugi" element={<ServicesPage />} />
            <Route
                path="/vidy-meditsinskoy-pomoshchi"
                element={<MedicalCareTypesPage />}
            />
            <Route
                path="/pravila-i-grafik-poseshcheniya"
                element={<VisitingRulesPage />}
            />
            <Route
                path="/informatsiya-o-strakhovykh-organizatsiyakh"
                element={<InsuranceOrganizationsPage />}
            />
            <Route path="/meditsinskiy-turizm" element={<MedicalTourismPage />} />
            <Route path="/specialists" element={<SpecialistsPage />} />
            <Route path="/appointment" element={<AppointmentForm />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/lk" element={<LKPage />} />
            <Route path="/search" element={<SiteSearchResults />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>

    );
}