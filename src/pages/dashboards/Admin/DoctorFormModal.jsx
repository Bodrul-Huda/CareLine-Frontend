import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../../../context/useAuth";
import { toast } from "react-toastify";

const GENDERS = ["Male", "Female", "Other"];

export default function DoctorFormModal({ doctor, onClose, onSuccess }) {
  const { user } = useAuth();
  const token = user?.token;
  const API = import.meta.env.VITE_API_BASE_URL;

  const isEdit = !!doctor?.id;

  // ✅ Initialize state: checks user_details (from GET list) and user (from Picker selection)
  const [form, setForm] = useState({
    name: doctor?.user_details?.name || doctor?.user?.name || "",
    specialization: doctor?.specialization || "",
    qualification: doctor?.qualification || "",
    consultation_fee: doctor?.consultation_fee || "",
    phone: doctor?.phone || doctor?.user_details?.phone || "",
    address: doctor?.address || "",
    date_of_birth: doctor?.date_of_birth || "",
    gender: doctor?.gender || "",
    years_of_experience: doctor?.years_of_experience || "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1️⃣ Determine the User ID (Foreign Key)
    const getUserId = () => {
      if (typeof doctor?.user === "number") return doctor.user;
      if (typeof doctor?.user === "string") return parseInt(doctor.user);
      return doctor?.user_details?.id || doctor?.user?.id;
    };

    // 2️⃣ Get the existing Email (Required by Django Serializer validation)
    const userEmail = doctor?.user_details?.email || doctor?.user?.email;

    const userId = getUserId();

    if (!userId) {
      toast.error("User ID could not be determined.");
      return;
    }

    if (!userEmail) {
      toast.error("User email is missing. Required for update.");
      return;
    }

    // 3️⃣ Build the Payload
    const payload = {
      // DoctorProfile fields
      specialization: form.specialization,
      qualification: form.qualification,
      // Ensure empty numeric fields are sent as 0 or null, not ""
      consultation_fee: form.consultation_fee || 0,
      years_of_experience: form.years_of_experience || 0,
      phone: form.phone,
      address: form.address,
      date_of_birth: form.date_of_birth || null,
      gender: form.gender,

      // Nested User details (Matches backend user_details field)
      user_details: {
        name: form.name,
        phone: form.phone,
        email: userEmail, // ✅ Critical: Satisfies "email required" error
        role: "DOCTOR", // Automatically promotes the user
      },

      user: userId, // The Foreign Key ID
    };

    try {
      const url = isEdit ? `${API}/doctors/${doctor.id}/` : `${API}/doctors/`;
      const method = isEdit ? "put" : "post";

      await axios[method](url, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(
        isEdit ? "Doctor updated successfully!" : "Doctor profile created!",
      );
      onSuccess();
      onClose();
    } catch (err) {
      const backendErrors = err.response?.data;
      console.error("Backend Validation Error:", backendErrors);

      // Display specific error messages from backend if they exist
      if (backendErrors) {
        // If email error still persists, show it specifically
        if (backendErrors.user_details?.email) {
          toast.error("Email error: " + backendErrors.user_details.email[0]);
        } else {
          toast.error("Save failed: " + JSON.stringify(backendErrors));
        }
      } else {
        toast.error("Something went wrong on the server.");
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-lg max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h2 className="text-xl font-bold text-gray-800">
            {isEdit ? "Edit Doctor Profile" : "Complete Doctor Profile"}
          </h2>
          {/* Displaying email as read-only for context */}
          <span className="text-xs text-gray-400">
            Account: {doctor?.user_details?.email || doctor?.user?.email}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Full Name (User Record)
              </label>
              <input
                name="name"
                placeholder="Doctor Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Specialization
              </label>
              <input
                name="specialization"
                placeholder="e.g. Cardiology"
                value={form.specialization}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Qualification
              </label>
              <input
                name="qualification"
                placeholder="e.g. MBBS, MD"
                value={form.qualification}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Consultation Fee ($)
              </label>
              <input
                name="consultation_fee"
                type="number"
                placeholder="0.00"
                value={form.consultation_fee}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Experience (Years)
              </label>
              <input
                name="years_of_experience"
                type="number"
                placeholder="0"
                value={form.years_of_experience}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Contact Phone
              </label>
              <input
                name="phone"
                placeholder="+123456789"
                value={form.phone}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Date of Birth
              </label>
              <input
                name="date_of_birth"
                type="date"
                value={form.date_of_birth}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Clinic/Home Address
              </label>
              <input
                name="address"
                placeholder="123 Medical St, City"
                value={form.address}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-gray-500 uppercase">
                Gender
              </label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="">Select Gender</option>
                {GENDERS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium shadow-md transition-colors"
            >
              {isEdit ? "Save Changes" : "Confirm Upgrade"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
