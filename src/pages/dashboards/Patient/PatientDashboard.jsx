import { CalendarDays, Stethoscope, Clock, ArrowRight } from "lucide-react";
import AppointmentTable from "../../../components/AppointmentTable";
import { useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";
import { useAuth } from "../../../context/useAuth";
import axios from "axios";
import { toast } from "react-toastify";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function PatientDashboard() {
  const navigate = useNavigate();
  const [myAppointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const token = user?.token;

  // console.log(myAppointments);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        // Assuming you store your JWT token in localStorage

        const response = await axios.get(
          `${API_BASE_URL}/patient/my-appointments/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setAppointments(response.data);
      } catch (error) {
        console.error("Error fetching appointments:", error);
        toast.error(
          error.response?.data?.detail || "Failed to load appointments",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  if (loading) {
    return <div className="text-center p-10">Loading your appointments...</div>;
  }

  const nextAppointment = myAppointments
    .filter((appt) => appt.status === "CONFIRMED" || appt.status === "PENDING")
    .sort((a, b) => {
      const dateA = new Date(`${a.appointment_date}T${a.appointment_time}`);
      const dateB = new Date(`${b.appointment_date}T${b.appointment_time}`);
      return dateA - dateB;
    })[0];

  // console.log(nextAppointment.doctor_info.user_details.name);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-foreground">My Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Your health at a glance
        </p>
      </div>

      {/* Upcoming appointment highlight */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-5">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs font-medium text-primary uppercase tracking-wider">
              Next Appointment
            </p>
            <p className="text-lg font-bold text-foreground mt-1 capitalize">
              {nextAppointment?.reason}
            </p>
            <p className="text-sm text-muted-foreground mt-0.5 capitalize">
              Dr. {nextAppointment?.doctor_info?.user_details?.name} ·{" "}
              {nextAppointment?.appointment_date},{" "}
              {nextAppointment?.appointment_time}
            </p>
            <span className="badge-confirmed mt-2 capitalize">
              {nextAppointment?.status}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <CalendarDays className="w-6 h-6 text-primary" />
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          {
            label: "Book Appointment",
            desc: "Schedule a new visit",
            icon: CalendarDays,
            path: "/dashboard/doctors",
          },
          {
            label: "View Doctors",
            desc: "Browse specialists",
            icon: Stethoscope,
            path: "/dashboard/doctors",
          },
          {
            label: "View History",
            desc: "Past appointments",
            icon: Clock,
            path: "/dashboard/appointments",
          },
        ].map((action) => (
          <button
            key={action.label}
            onClick={() => {
              navigate(action.path);
            }}
            className="stat-card flex items-center gap-4 text-left group cursor-pointer active:scale-[0.97] transition-transform"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors">
              <action.icon className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">
                {action.label}
              </p>
              <p className="text-xs text-muted-foreground">{action.desc}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
          </button>
        ))}
      </div>

      {/* Recent appointments */}
      <div className="stat-card">
        <h3 className="text-sm font-semibold text-foreground mb-3">
          My Appointments
        </h3>
        <AppointmentTable appointments={myAppointments} showPatient={false} />
      </div>
    </div>
  );
}
