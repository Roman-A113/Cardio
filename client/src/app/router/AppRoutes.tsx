import {Route, Routes} from "react-router-dom";
import {ROUTES} from "@/shared/routes";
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
import AntiCorruptionPage from "@/pages/menu-pages/AntiCorruptionPage";
import DmsPage from "@/pages/menu-pages/DMSPage";
import ConsentPage from "@/pages/consent";

export function AppRoutes() {
    return (
        <Routes>
            <Route path={ROUTES.home} element={<HomePage/>}/>
            <Route path={ROUTES.history} element={<HistoryPage/>}/>
            <Route path={ROUTES.mission} element={<MissionPage/>}/>
            <Route path={ROUTES.controllingAuthorities} element={<ControllingAuthoritiesPage/>}/>
            <Route path={ROUTES.vacancies} element={<VacanciesPage/>}/>
            <Route path={ROUTES.appointmentRules} element={<AppointmentRulesPage/>}/>
            <Route path={ROUTES.hospitalization} element={<HospitalizationPage/>}/>
            <Route path={ROUTES.services} element={<ServicesPage/>}/>
            <Route path={ROUTES.priceList} element={<PriceListPage/>}/>
            <Route path={ROUTES.medicalCareTypes} element={<MedicalCareTypesPage/>}/>
            <Route path={ROUTES.visitingRules} element={<VisitingRulesPage/>}/>
            <Route path={ROUTES.insuranceOrganizations} element={<InsuranceOrganizationsPage/>}/>
            <Route path={ROUTES.medicalTourism} element={<MedicalTourismPage/>}/>
            <Route path={ROUTES.specialists} element={<SpecialistsPage/>}/>
            <Route path={ROUTES.contacts} element={<ContactsPage/>}/>
            <Route path={ROUTES.appointment} element={<AppointmentPage/>}/>
            <Route path={ROUTES.auth} element={<AuthPage/>}/>
            <Route path={ROUTES.lk} element={<LKPage/>}/>
            <Route path={ROUTES.search} element={<SearchResultPage/>}/>
            <Route path={ROUTES.antiCorruption} element={<AntiCorruptionPage/>}/>
            <Route path={ROUTES.dms} element={<DmsPage/>}/>
            <Route path={ROUTES.consent} element={<ConsentPage/>}/>
            <Route path="*" element={<NotFoundPage/>}/>
        </Routes>

    );
}