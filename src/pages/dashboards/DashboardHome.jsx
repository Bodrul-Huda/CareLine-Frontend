import { useAuth } from "../../context/useAuth";
import AdminDashboard from "./Admin/AdminDashboard";
import PatientDashboard from "./Patient/PatientDashboard";
import DoctorDashboard from "./Doctor/DoctorDashboard";
import ReceptionDashboard from "./Receptionist/ReceptionDashboard";

// Map roles to corresponding components
const dashboardMap = {
  ADMIN: AdminDashboard,
  DOCTOR: DoctorDashboard,
  PATIENT: PatientDashboard,
  RECEPTIONIST: ReceptionDashboard,
};

export default function DashboardHome() {
  const { user } = useAuth();

  if (!user) return <div>Loading...</div>;

  const DashboardView = dashboardMap[user.role];

  if (!DashboardView) return <div>Unauthorized: {user.role}</div>;

  return <DashboardView />;
}
