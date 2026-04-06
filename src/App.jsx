import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "./context/useAuth";
import LandingPage from "./pages/landing/LandingPage";

import DoctorsList from "./pages/dashboards/Patient/DoctorList";
import PatientProfile from "./pages/dashboards/Patient/Profile";
import Appointments from "./pages/dashboards/Patient/Appointments";
import AppointmentDetail from "./pages/dashboards/Patient/AppointmentDetail";
// import BookAppointment from "./pages/dashboards/Patient/BookAppointment";
import { MainLayout, AuthLayout } from "./components/MainLayout";
import RegistrationPage from "./pages/landing/RegistrationPage";
import LoginPage from "./pages/landing/LoginPage";
import NotFound from "./pages/landing/NotFound";
import Profession from "./pages/landing/Profession";
import DashboardLayout from "./components/dashboardCoponents/DashboardLayout";
import DashboardHome from "./pages/dashboards/DashboardHome";
import PatientList from "./pages/dashboards/Admin/PatientList";

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" />;
}

export default function App() {
  return (
    <>
      <Routes>
        {/* Main pages with Navbar */}
        <Route
          path="/"
          element={
            <MainLayout>
              <LandingPage />
            </MainLayout>
          }
        />
        <Route
          path="/profession"
          element={
            <MainLayout>
              <Profession />
            </MainLayout>
          }
        />
        <Route path="*" element={<NotFound />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <MainLayout>
                <DashboardLayout />
              </MainLayout>
              {/* Contains sidebar, navbar, and <Outlet /> */}
            </PrivateRoute>
          }
        >
          {/* Nested Routes inside DashboardLayout */}
          <Route index element={<DashboardHome />} />
          <Route path="doctors" element={<DoctorsList />} />
          <Route path="patients" element={<PatientList />} />
          <Route path="profile" element={<PatientProfile />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="appointments/:id" element={<AppointmentDetail />} />
        </Route>

        {/* Auth pages without Navbar */}
        <Route
          path="/signup"
          element={
            <AuthLayout>
              <RegistrationPage />
            </AuthLayout>
          }
        />
        <Route
          path="/login"
          element={
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          }
        />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  );
}
