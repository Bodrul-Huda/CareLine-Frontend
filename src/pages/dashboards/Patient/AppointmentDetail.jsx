import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../../../context/useAuth";
import {
  ArrowLeft,
  Calendar,
  User,
  MapPin,
  FileText,
  Activity,
  AlertCircle,
  X,
} from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const AppointmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);

  // State to manage modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchAppointmentDetail = async () => {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/patient/my-appointments/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${user?.token}`,
            },
          },
        );
        setAppointment(response.data);
      } catch (error) {
        toast.error("Failed to load appointment details");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (user?.token) {
      fetchAppointmentDetail();
    }
  }, [id, user?.token]);

  const handleCancel = async () => {
    try {
      const response = await axios.patch(
        `${API_BASE_URL}/patient/my-appointments/${id}/`,
        { status: "CANCELLED" },
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
        },
      );

      // Update local state with the returned data from backend
      setAppointment(response.data);
      toast.success("Appointment cancelled successfully");
      setIsModalOpen(false); // Close the modal
    } catch (error) {
      toast.error("Failed to cancel appointment");
      console.error(error);
    }
  };

  if (loading)
    return (
      <div className="p-10 text-center text-slate-500">Loading details...</div>
    );

  if (!appointment)
    return (
      <div className="p-10 text-center text-red-500">Appointment not found</div>
    );

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 relative">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-6 group"
      >
        <ArrowLeft
          size={18}
          className="group-hover:-translate-x-1 transition-transform"
        />
        <span>Back to Appointments</span>
      </button>

      {/* Detail Card */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <h1 className="text-2xl font-bold text-slate-900">
            Appointment Detail
          </h1>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DetailItem
              icon={<User size={18} className="text-blue-500" />}
              label="Doctor"
              value={appointment.doctor_info?.user?.name}
              capitalize
            />
            <DetailItem
              icon={<Calendar size={18} className="text-blue-500" />}
              label="Date & Time"
              value={`${appointment.appointment_date} at ${appointment.appointment_time}`}
            />
            <DetailItem
              icon={<MapPin size={18} className="text-blue-500" />}
              label="Location"
              value={appointment.location || "General Hospital"}
            />
            <DetailItem
              icon={<Activity size={18} className="text-blue-500" />}
              label="Status"
              value={appointment.status}
              isStatus
            />
          </div>

          <div className="pt-4 border-t border-slate-100">
            <DetailItem
              icon={<FileText size={18} className="text-blue-500" />}
              label="Reason for Visit"
              value={appointment.reason || "Routine Consultation"}
            />
          </div>

          {appointment.notes && (
            <div className="p-4 bg-blue-50 rounded-lg text-sm text-blue-800 border border-blue-100">
              <strong className="block mb-1">Doctor's Notes:</strong>{" "}
              {appointment.notes}
            </div>
          )}
        </div>
      </div>

      {/* Only show Cancel button if status is PENDING */}
      {appointment.status === "PENDING" && (
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-6 w-full md:w-auto px-8 py-3 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-xl font-semibold transition-all border border-red-100 shadow-sm"
        >
          Cancel Appointment
        </button>
      )}

      {/* Confirmation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div
            className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-red-100 rounded-full text-red-600">
                <AlertCircle size={24} />
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Cancel Appointment?
            </h3>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">
              Are you sure you want to cancel your appointment with
              <span className="font-semibold text-slate-800">
                {" "}
                {appointment.doctor_info?.user?.name}
              </span>
              ? This action cannot be reversed.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 transition-colors"
              >
                Nevermind
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-200"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DetailItem = ({ icon, label, value, capitalize, isStatus }) => {
  const statusColors = {
    PENDING: "bg-amber-100 text-amber-700 border-amber-200",
    CONFIRMED: "bg-emerald-100 text-emerald-700 border-emerald-200",
    CANCELLED: "bg-red-100 text-red-700 border-red-200",
    COMPLETED: "bg-blue-100 text-blue-700 border-blue-200",
  };

  return (
    <div className="flex items-start gap-3">
      <div className="mt-1">{icon}</div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {label}
        </p>
        <div
          className={`text-slate-700 font-medium ${capitalize ? "capitalize" : ""}`}
        >
          {isStatus ? (
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${statusColors[value] || "bg-slate-100 text-slate-600"}`}
            >
              {value}
            </span>
          ) : (
            value || "N/A"
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentDetail;
