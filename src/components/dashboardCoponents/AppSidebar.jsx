import {
  LayoutDashboard,
  Users,
  CalendarDays,
  FileText,
  Stethoscope,
  UserCircle,
  ClipboardList,
  UserPlus,
  Heart,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

import { useAuth } from "../../context/useAuth";

// const menusByRole = {
//   ADMIN: [
//     { label: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
//     { label: "Manage Users", icon: Users, id: "users" },
//     { label: "System Analytics", icon: BarChart3, id: "analytics" },
//   ],
//   DOCTOR: [
//     { label: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
//     { label: "Appointments", icon: CalendarDays, id: "appointments" },
//     { label: "Patient Records", icon: FileText, id: "records" },
//   ],
//   PATIENT: [
//     { label: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
//     { label: "Doctors", icon: Stethoscope, id: "doctors" },
//     { label: "My Appointments", icon: CalendarDays, id: "appointments" },
//     { label: "Profile", icon: UserCircle, id: "profile" },
//   ],
//   RECEPTIONIST: [
//     { label: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
//     { label: "Manage Appointments", icon: ClipboardList, id: "appointments" },
//     { label: "Patient Registration", icon: UserPlus, id: "registration" },
//   ],
// };

const menusByRole = {
  ADMIN: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Doctors", icon: Stethoscope, path: "/dashboard/doctors" },
    { label: "Patients", icon: Users, path: "/dashboard/patients" },
    {
      label: "Appointments",
      icon: CalendarDays,
      path: "/dashboard/appointments",
    },
  ],
  DOCTOR: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    {
      label: "Appointments",
      icon: CalendarDays,
      path: "/dashboard/appointments",
    },
    { label: "Patient Records", icon: FileText, path: "/dashboard/records" },
  ],
  PATIENT: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Doctors", icon: Stethoscope, path: "/dashboard/doctors" },
    {
      label: "My Appointments",
      icon: CalendarDays,
      path: "/dashboard/appointments",
    },
    { label: "Profile", icon: UserCircle, path: "/dashboard/profile" },
  ],
  RECEPTIONIST: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    {
      label: "Manage Appointments",
      icon: ClipboardList,
      path: "/dashboard/appointments",
    },
    {
      label: "Patient Registration",
      icon: UserPlus,
      path: "/dashboard/registration",
    },
  ],
};

export default function AppSidebar({
  // activeItem,
  // onNavigate,
  isOpen,
  onClose,
}) {
  const { user } = useAuth();
  const items = menusByRole[user.role] || [];
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 min-h-screen w-64
          bg-indigo-950
          flex flex-col
          transition-transform duration-300 ease-out
          lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 h-16 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
            <Heart className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">
            CareLine
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
          {items.map((item) => {
            const active = location.pathname === item.path;

            return (
              <button
                key={item.label}
                onClick={() => {
                  navigate(item.path);
                  onClose();
                }}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-300 group relative overflow-hidden
                  ${
                    active
                      ? "bg-white/10 backdrop-blur-md border border-white/20 shadow-lg text-white scale-[1.02]"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }
                `}
              >
                {/* Glass highlight layers (only for active) */}
                {active && (
                  <>
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/30 via-transparent to-transparent opacity-40 pointer-events-none" />
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-tl from-white/20 via-transparent to-transparent opacity-30 pointer-events-none" />
                  </>
                )}

                {/* Icon */}
                <item.icon
                  className={`
                    w-[18px] h-[18px] shrink-0 transition-colors
                    ${
                      active
                        ? "text-white"
                        : "text-gray-400 group-hover:text-white"
                    }
                  `}
                />

                {/* Label */}
                <span className="relative z-10">{item.label}</span>

                {/* Active dot */}
                {active && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white relative z-10" />
                )}
              </button>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="px-4 pb-20">
          <p className="text-xs text-gray-400">Signed in as</p>
          <p className="text-sm font-medium text-white truncate">
            {user?.name}
          </p>
          <span className="inline-block mt-1 text-[11px] font-medium uppercase tracking-wider text-white bg-white/10 px-2 py-0.5 rounded-full border border-white/20">
            {user?.role}
          </span>
        </div>
      </aside>
    </>
  );
}
