import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../../../context/useAuth";
import AppointmentCard from "../../../components/dashboardCoponents/AppointmentCard";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const token = user?.token;

  // Determine role
  const isPatient = user?.role === "PATIENT";
  const canUpdateStatus =
    user?.role === "DOCTOR" || user?.role === "RECEPTIONIST";

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        // Dynamic URL based on role
        const endpoint = isPatient
          ? `${API_BASE_URL}/patient/my-appointments/`
          : `${API_BASE_URL}/appointments/`; // Adjust based on your general API

        const response = await axios.get(endpoint, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAppointments(response.data);
      } catch (error) {
        toast.error("Failed to load appointments");
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchAppointments();
  }, [token, isPatient]);

  // Handler for status updates (Doctor/Receptionist only)
  const handleStatusChange = async (appointmentId, newStatus) => {
    try {
      await axios.patch(
        `${API_BASE_URL}/appointments/${appointmentId}/update_status/`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      // Update local state so UI reflects change immediately
      setAppointments((prev) =>
        prev.map((appt) =>
          appt.id === appointmentId ? { ...appt, status: newStatus } : appt,
        ),
      );
      toast.success(`Status updated to ${newStatus}`);
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  if (loading) return <div className="text-center p-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-50/50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {isPatient ? "My Appointments" : "Patient Appointments"}
          </h1>
        </div>

        {appointments.length > 0 ? (
          <div className="grid gap-4">
            {appointments.map((appt) => (
              <div key={appt.id} className="relative group">
                {isPatient ? (
                  <Link to={`/dashboard/appointments/${appt.id}`}>
                    <AppointmentCard appt={appt} isPatient={true} />
                  </Link>
                ) : (
                  <AppointmentCard
                    appt={appt}
                    isPatient={false}
                    onStatusChange={handleStatusChange}
                  />
                )}

                {/* Status Dropdown Overlay for Staff */}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-16 text-center">
            <h3 className="text-lg font-semibold text-slate-900">
              No appointments
            </h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;
