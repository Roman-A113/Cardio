import {Route, Routes} from "react-router-dom";
import HomePage from "@/pages/home";
import HistoryPage from "@/pages/menu-pages/HistoryPage";
import MissionPage from "@/pages/menu-pages/MissionPage";
import ControllingAuthoritiesPage from "@/pages/menu-pages/ControllingAuthoritiesPage";
import VacanciesPage from "@/pages/menu-pages/VacanciesPage";
import AppointmentRulesPage from "@/pages/menu-pages/AppointmentRulesPage";
import HospitalizationPage from "@/pages/menu-pages/HospitalizationPage";
import ServicesPage from "@/pages/menu-pages/ServicesPage";
import PriceListPage from "@/pages/menu-pages/PriceListPage";
import MedicalCareTypesPage from "@/pages/menu-pages/MedicalCareTypesPage";
import VisitingRulesPage from "@/pages/menu-pages/VisitingRulesPage";
import InsuranceOrganizationsPage from "@/pages/menu-pages/InsuranceOrganizationsPage";
import MedicalTourismPage from "@/pages/menu-pages/MedicalTourismPage";
import SpecialistsPage from "@/pages/menu-pages/SpecialistsPage";
import AppointmentPage from "@/pages/appointment";
import AuthPage from "@/pages/auth";
import LKPage from "@/pages/lk";
import SearchResultPage from "@/pages/search";
import NotFoundPage from "@/pages/not-found";
import ContactsPage from "@/pages/menu-pages/contacts";

export function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={ <HomePage />}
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
            <Route path="/price-list" element={<PriceListPage />} />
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
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/appointment" element={<AppointmentPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/lk" element={<LKPage />} />
            <Route path="/search" element={<SearchResultPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>

    );
}