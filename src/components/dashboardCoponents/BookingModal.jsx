import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify"; // Or your preferred toast library

const BookingModal = ({ doctor, onClose }) => {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    reason: "",
  });

  if (!doctor) return null;
  const API = import.meta.env.VITE_API_BASE_URL;

  // Helpers for date/time restriction
  const now = new Date();
  const todayStr = now.toISOString().split("T")[0];
  const currentTimeStr = now.toTimeString().slice(0, 5); // "HH:MM"

  const handleConfirm = async () => {
    const { date, time, reason } = formData;

    // Validation
    if (!date || !time) {
      toast.error("Please select both a date and a time.");
      return;
    }

    if (date === todayStr && time < currentTimeStr) {
      toast.error("That time has already passed.");
      return;
    }

    if (!reason.trim()) {
      toast.error("Please provide a reason.");
      return;
    }

    try {
      const token = localStorage.getItem("token"); // or from context

      const res = await axios.post(
        `${API}/appointments/`,
        {
          doctor: doctor.id,
          appointment_date: date,
          appointment_time: `${time}:00`, // convert "HH:MM" → "HH:MM:SS"
          reason: reason,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      toast.success(`Appointment booked with ${doctor.user_details.name}!`);
      onClose();
    } catch (err) {
      console.error(err.response?.data);

      // 🔥 Handle backend errors nicely
      const errorMsg =
        err.response?.data?.non_field_errors?.[0] ||
        err.response?.data?.detail ||
        "Booking failed. Try another slot.";

      toast.error(errorMsg);
    }
  };

  // console.log(doctor.user_details.name);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800">Book Appointment</h2>
        <p className="text-sm text-gray-500 mb-6">
          Scheduling with{" "}
          <span className="font-semibold text-cyan-700 capitalize">
            {doctor.user_details.name}
          </span>
        </p>

        <div className="space-y-4">
          {/* Date Input */}
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
              Select Date
            </label>
            <input
              type="date"
              min={todayStr}
              className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-cyan-500 outline-none transition"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value, time: "" })
              }
            />
          </div>

          {/* Time Input */}
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
              Select Time
            </label>
            <input
              type="time"
              // Only apply min time if the date is today
              min={formData.date === todayStr ? currentTimeStr : "00:00"}
              disabled={!formData.date}
              className="border rounded-lg px-3 py-2 w-full disabled:bg-gray-50 disabled:text-gray-400 focus:ring-2 focus:ring-cyan-500 outline-none transition"
              value={formData.time}
              onChange={(e) =>
                setFormData({ ...formData, time: e.target.value })
              }
            />
          </div>

          {/* Reason Input */}
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
              Reason for Visit
            </label>
            <textarea
              placeholder="Briefly describe your symptoms..."
              className="border rounded-lg px-3 py-2 w-full h-24 focus:ring-2 focus:ring-cyan-500 outline-none transition resize-none"
              value={formData.reason}
              onChange={(e) =>
                setFormData({ ...formData, reason: e.target.value })
              }
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-8">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg font-medium text-gray-600 hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-5 py-2 rounded-lg font-medium bg-cyan-600 text-white hover:bg-cyan-700 shadow-lg shadow-cyan-200 transition active:scale-95"
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
