import React from "react";
import { Clock, Calendar, User, ChevronRight } from "lucide-react";

const AppointmentCard = ({ appt, isPatient, onStatusChange }) => {
  const statusStyles = {
    CONFIRMED: "bg-emerald-100 text-emerald-700 border-emerald-200",
    PENDING: "bg-amber-100 text-amber-700 border-amber-200",
    COMPLETED: "bg-blue-100 text-blue-700 border-blue-200",
    CANCELLED: "bg-red-100 text-red-700 border-red-200",
    REJECTED: "bg-orange-100 text-orange-700 border-orange-200",
  };

  const statusOptions = [
    "PENDING",
    "CONFIRMED",
    "COMPLETED",
    "CANCELLED",
    "REJECTED",
  ];

  return (
    <div className="group relative bg-white border border-slate-200 rounded-xl p-5 shadow-sm transition-all duration-200 hover:shadow-md hover:border-blue-400 cursor-pointer active:scale-[0.98]">
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
            <User size={24} />
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold text-slate-900 text-lg capitalize tracking-tight">
              {isPatient
                ? appt.doctor_info?.user_details?.name || "Unknown Doctor"
                : appt.patient_info?.full_name || "Unknown Patient"}
            </h3>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} className="text-blue-500" />
                <span>{appt.appointment_date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={14} className="text-blue-500" />
                <span>{appt.appointment_time}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3">
          {/* LOGIC START: Dropdown for Staff, Badge for Patient */}
          {!isPatient ? (
            <div className="z-10">
              <select
                value={appt.status}
                onClick={(e) => e.stopPropagation()} // Prevents navigating to details page
                onChange={(e) => onStatusChange(appt.id, e.target.value)}
                className="text-[11px] font-bold rounded-lg border-slate-200 bg-white p-1.5 shadow-sm focus:ring-2 focus:ring-blue-500 cursor-pointer uppercase tracking-wider"
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <span
              className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                statusStyles[appt.status] || "bg-slate-100 text-slate-600"
              }`}
            >
              {appt.status}
            </span>
          )}
          {/* LOGIC END */}

          {isPatient && (
            <ChevronRight
              size={18}
              className="text-slate-400 group-hover:text-slate-600"
            />
          )}
        </div>
      </div>

      {/* Dynamic side indicator based on status */}
      <div
        className={`absolute left-0 top-1/2 -translate-y-1/2 h-1/2 w-1 rounded-r-full transition-colors ${
          appt.status === "CONFIRMED"
            ? "bg-emerald-500"
            : appt.status === "PENDING"
              ? "bg-amber-500"
              : "bg-slate-200"
        }`}
      />
    </div>
  );
};

export default AppointmentCard;
