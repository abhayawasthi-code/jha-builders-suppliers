import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";

import RegisterPage from "./pages/RegisterPage.jsx";
import Loginpage from "./pages/Loginpage.jsx";
import ForgatePassword from "./pages/ForgatePassword.jsx";
import HomePage from "./pages/HomePage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import Contact2Page from "./pages/Contact2Page.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import CompletedProjectsPage from "./pages/CompletedProjectsPage.jsx";
import OngoingProjectsPage from "./pages/OngoingProjectsPage.jsx";
import PlantsPage from "./pages/PlantsPage.jsx";
import EquipmentPage from "./pages/EquipmentPage.jsx";
import ClientsPage from "./pages/ClientsPage.jsx";
import DeleteAccountPage from "./pages/DeleteAccountPage.jsx";
import PageLoader from "./components/PageLoader.jsx";
import TeamPage from "./pages/TeamPage.jsx";
import TeamMemberPage from "./pages/TeamMemberPage.jsx";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage.jsx";
import TermsPage from "./pages/TermsPage.jsx";
import RequireTeamEnabled from "./components/RequireTeamEnabled.jsx";

// Admin panel
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminComingSoon from "./pages/admin/AdminComingSoon.jsx";
import RequireAdmin from "./components/RequireAdmin.jsx";
import AdminContacts from "./pages/admin/AdminContacts.jsx";
import AdminTeam from "./pages/admin/AdminTeam.jsx";
import AdminTeamForm from "./pages/admin/AdminTeamForm.jsx";
import AdminDesignations from "./pages/admin/AdminDesignations.jsx";
import AdminManagers from "./pages/admin/AdminManagers.jsx";
import AdminWorkers from "./pages/admin/AdminWorkers.jsx";
import AdminAttendance from "./pages/admin/AdminAttendance.jsx";
import AdminOvertime from "./pages/admin/AdminOvertime.jsx";
import AdminSalary from "./pages/admin/AdminSalary.jsx";
import AdminMachines from "./pages/admin/AdminMachines.jsx";
import AdminMaterials from "./pages/admin/AdminMaterials.jsx";
import AdminSuppliers from "./pages/admin/AdminSuppliers.jsx";
import AdminDocuments from "./pages/admin/AdminDocuments.jsx";
import AdminProjectsWeb from "./pages/admin/AdminProjects.jsx";
import AdminProjectForm from "./pages/admin/AdminProjectForm.jsx";
import AdminServices from "./pages/admin/AdminServices.jsx";
import AdminServiceForm from "./pages/admin/AdminServiceForm.jsx";
import AdminClients from "./pages/admin/AdminClients.jsx";
import AdminCounters from "./pages/admin/AdminCounters.jsx";
import AdminManagedProjects from "./pages/admin/AdminManagedProjects.jsx";
import AdminProjectStages from "./pages/admin/AdminProjectStages.jsx";
import AdminDailyProgress from "./pages/admin/AdminDailyProgress.jsx";
import AdminProjectTimeline from "./pages/admin/AdminProjectTimeline.jsx";
import AdminProjectDocuments from "./pages/admin/AdminProjectDocuments.jsx";
import AdminReports from "./pages/admin/AdminReports.jsx";
import AdminSettings from "./pages/admin/AdminSettings.jsx";

const admin = (element) => <RequireAdmin>{element}</RequireAdmin>;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <PageLoader />
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<Loginpage />} />
        <Route path="/forgot-password" element={<ForgatePassword />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact2" element={<Contact2Page />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/projects" element={<CompletedProjectsPage />} />
        <Route path="/ongoing-projects" element={<OngoingProjectsPage />} />
        <Route path="/plants" element={<PlantsPage />} />
        <Route path="/equipment" element={<EquipmentPage />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route
          path="/team"
          element={
            <RequireTeamEnabled>
              <TeamPage />
            </RequireTeamEnabled>
          }
        />
        <Route
          path="/team/:id"
          element={
            <RequireTeamEnabled>
              <TeamMemberPage />
            </RequireTeamEnabled>
          }
        />
        <Route path="/delete-account" element={<DeleteAccountPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />

        {/* Admin panel */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <AdminDashboard />
            </RequireAdmin>
          }
        />
        <Route path="/admin/contacts" element={admin(<AdminContacts />)} />

        <Route path="/admin/team" element={admin(<AdminTeam />)} />
        <Route path="/admin/team/add" element={admin(<AdminTeamForm />)} />
        <Route path="/admin/team/:id/edit" element={admin(<AdminTeamForm />)} />
        <Route path="/admin/designations" element={admin(<AdminDesignations />)} />

        <Route path="/admin/managers" element={admin(<AdminManagers />)} />
        <Route path="/admin/workers" element={admin(<AdminWorkers />)} />
        <Route path="/admin/attendance" element={admin(<AdminAttendance />)} />
        <Route path="/admin/overtime" element={admin(<AdminOvertime />)} />
        <Route path="/admin/salary" element={admin(<AdminSalary />)} />

        <Route path="/admin/machines" element={admin(<AdminMachines />)} />
        <Route path="/admin/materials" element={admin(<AdminMaterials />)} />
        <Route path="/admin/suppliers" element={admin(<AdminSuppliers />)} />
        <Route path="/admin/documents" element={admin(<AdminDocuments />)} />

        {/* Manage Website */}
        <Route path="/admin/projects" element={admin(<AdminProjectsWeb />)} />
        <Route path="/admin/projects/new" element={admin(<AdminProjectForm />)} />
        <Route path="/admin/projects/:id/edit" element={admin(<AdminProjectForm />)} />
        <Route path="/admin/services" element={admin(<AdminServices />)} />
        <Route path="/admin/services/new" element={admin(<AdminServiceForm />)} />
        <Route path="/admin/services/:id/edit" element={admin(<AdminServiceForm />)} />
        <Route path="/admin/clients" element={admin(<AdminClients />)} />
        <Route path="/admin/counters" element={admin(<AdminCounters />)} />

        {/* Project Management */}
        <Route path="/admin/manage-projects" element={admin(<AdminManagedProjects />)} />
        <Route path="/admin/project-stages" element={admin(<AdminProjectStages />)} />
        <Route path="/admin/daily-progress" element={admin(<AdminDailyProgress />)} />
        <Route path="/admin/project-timeline" element={admin(<AdminProjectTimeline />)} />
        <Route path="/admin/project-documents" element={admin(<AdminProjectDocuments />)} />

        <Route path="/admin/reports" element={admin(<AdminReports />)} />
        <Route path="/admin/settings" element={admin(<AdminSettings />)} />

        {/* Fallback for anything not matched above */}
        <Route
          path="/admin/*"
          element={
            <RequireAdmin>
              <AdminComingSoon />
            </RequireAdmin>
          }
        />

        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
