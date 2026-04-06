import React, { useState, useEffect } from "react";
import axios from "axios";
import { X, Save, User, Phone, Mail, VenusAndMars } from "lucide-react";
import { useAuth } from "../../context/useAuth";
import { toast } from "react-toastify";

const PatientFormModal = ({ patient, onClose, onSuccess }) => {
  const { user: currentUser } = useAuth();
  const token = currentUser?.token;
  const API = import.meta.env.VITE_API_BASE_URL;

  const isEdit = !!patient;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "Male",
    address: "",
    blood_group: "O+",
  });

  const [loading, setLoading] = useState(false);

  console.log("Patient Data in Modal:", formData);

  useEffect(() => {
    if (patient) {
      setFormData({
        name: patient.user_details?.name || patient.full_name || "",
        email: patient.user_details?.email || patient.user?.email || "",
        phone: patient.phone || "",
        gender: patient.gender || "Male",
        address: patient.address || "",
        blood_group: patient.blood_group || "O+",
      });
    }
  }, [patient]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const userId =
      patient?.user_details?.id || patient?.user?.id || patient?.user;

    const isUpdatingExisting = isEdit && patient.id && !patient.isNewProfile;

    try {
      const url = isUpdatingExisting
        ? `${API}/accounts/patients/${patient.id}/` // Update existing
        : `${API}/accounts/patients/`; // Create new

      const method = isUpdatingExisting ? "patch" : "post";

      const payload = {
        full_name: formData.name,
        blood_group: formData.blood_group,
        phone: formData.phone,
        gender: formData.gender,
        address: formData.address,
        user: userId, // Send the User ID
      };

      await axios({
        method: method,
        url: url,
        data: payload,
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(
        isEdit
          ? "Patient updated successfully!"
          : "Patient added successfully!",
      ); // ✅ Success Toast
      onSuccess();
    } catch (err) {
      console.error("Form Submission Error:", err);
      // ✅ Error Toast with fallback message
      const errorMsg =
        err.response?.data?.detail || "Failed to save patient data.";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-xl font-bold text-gray-800">
            {isEdit ? "Edit Patient" : "Add New Patient"}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Removed local error div as toast handles it now */}

          {/* Name Field */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <User size={14} /> Full Name
            </label>
            <input
              required
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="John Doe"
            />
          </div>

          {/* Email Field */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Mail size={14} /> Email Address
            </label>
            <input
              required
              type="email"
              name="email"
              disabled={isEdit}
              value={formData.email}
              onChange={handleChange}
              className={`w-full border rounded-lg px-3 py-2 outline-none transition-all ${
                isEdit
                  ? "bg-gray-50 text-gray-500 cursor-not-allowed"
                  : "focus:ring-2 focus:ring-indigo-500"
              }`}
              placeholder="john@example.com"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Phone Field */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Phone size={14} /> Phone
              </label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="+123456789"
              />
            </div>

            {/* Gender Field */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <VenusAndMars size={14} /> Gender
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Address Field */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Address</label>
            <textarea
              name="address"
              rows="2"
              value={formData.address}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
              placeholder="Street address, City..."
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Blood Group
            </label>
            <select
              name="blood_group"
              value={formData.blood_group}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                <option key={bg} value={bg}>
                  {bg}
                </option>
              ))}
            </select>
          </div>

          {/* Footer Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Save size={18} />
                  {isEdit ? "Update" : "Save"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PatientFormModal;
