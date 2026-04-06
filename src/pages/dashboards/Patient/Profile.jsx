import React, { useState, useEffect } from "react";
import { useAuth } from "../../../context/useAuth";
import axios from "axios";
import { toast } from "react-toastify";

const Profile = () => {
  const { user } = useAuth();
  const API = import.meta.env.VITE_API_BASE_URL;
  const token = user?.token;

  const [loading, setLoading] = useState(true);
  const [profileExists, setProfileExists] = useState(false);
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    address: "",
    date_of_birth: "",
    gender: "",
    blood_group: "",
    medical_history: "",
    allergies: "",
    current_medication: "",
    emergency_contact_name: "",
    emergency_contact_phone: "",
  });

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${API}/patient/profile/me/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data && res.data.id) {
          setForm(res.data);
          setProfileExists(true);
        }
      } catch (err) {
        if (err.response?.status !== 404) toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchProfile();
  }, [API, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = profileExists
        ? `${API}/patient/profile/me/`
        : `${API}/patient/profile/create/`;
      const method = profileExists ? "patch" : "post";

      const response = await axios[method](url, form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setForm(response.data);
      setProfileExists(true);
      setEditing(false);
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error("Error saving profile. Please check all fields.");
      console.error("Profile save error:", err);
    }
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 bg-white shadow-lg rounded-xl mt-6 border border-gray-100">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b pb-6 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">
            Patient Records
          </h1>
          <p className="text-gray-500">
            Manage your personal and medical information
          </p>
        </div>
        {profileExists && (
          <button
            onClick={() => setEditing(!editing)}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              editing
                ? "bg-gray-100 text-gray-600 hover:bg-gray-200"
                : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md"
            }`}
          >
            {editing ? "Cancel" : "Edit Profile"}
          </button>
        )}
      </div>

      {!editing && profileExists ? (
        <div className="space-y-8 animate-in fade-in duration-500">
          {/* Section: Basic Info */}
          <section>
            <h2 className="text-lg font-bold text-indigo-700 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-indigo-700 rounded-full"></span> Basic
              Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50 p-6 rounded-xl">
              <InfoItem label="Full Name" value={form.full_name} />
              <InfoItem label="Phone" value={form.phone} />
              <InfoItem label="Date of Birth" value={form.date_of_birth} />
              <InfoItem label="Gender" value={form.gender} />
              <InfoItem
                label="Blood Group"
                value={form.blood_group}
                highlight
              />
              <div className="md:col-span-3">
                <InfoItem label="Address" value={form.address} />
              </div>
            </div>
          </section>

          {/* Section: Medical Details */}
          <section>
            <h2 className="text-lg font-bold text-red-600 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-red-600 rounded-full"></span> Medical
              Records
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-red-50/30 p-6 rounded-xl border border-red-100">
              <InfoItem
                label="Medical History"
                value={form.medical_history || "No history provided"}
              />
              <InfoItem
                label="Allergies"
                value={form.allergies || "None reported"}
                color="text-red-700"
              />
              <div className="md:col-span-2">
                <InfoItem
                  label="Current Medication"
                  value={form.current_medication || "None"}
                />
              </div>
            </div>
          </section>

          {/* Section: Emergency Contact */}
          <section>
            <h2 className="text-lg font-bold text-green-700 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-700 rounded-full"></span>{" "}
              Emergency Contact
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-green-50/30 p-6 rounded-xl border border-green-100">
              <InfoItem
                label="Contact Name"
                value={form.emergency_contact_name}
              />
              <InfoItem
                label="Contact Phone"
                value={form.emergency_contact_phone}
              />
            </div>
          </section>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Full Name"
              value={form.full_name}
              onChange={update("full_name")}
              required
            />
            <Input
              label="Phone Number"
              value={form.phone}
              onChange={update("phone")}
              required
            />
            <div className="md:col-span-2">
              <Input
                label="Home Address"
                value={form.address}
                onChange={update("address")}
                required
              />
            </div>
            <Input
              label="Date of Birth"
              type="date"
              value={form.date_of_birth}
              onChange={update("date_of_birth")}
              required
            />

            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-gray-700">
                Gender
              </span>
              <select
                value={form.gender}
                onChange={update("gender")}
                className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-gray-700">
                Blood Group
              </span>
              <select
                value={form.blood_group}
                onChange={update("blood_group")}
                className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            <TextArea
              label="Medical History"
              value={form.medical_history}
              onChange={update("medical_history")}
            />
            <TextArea
              label="Allergies"
              value={form.allergies}
              onChange={update("allergies")}
            />
            <div className="md:col-span-2">
              <TextArea
                label="Current Medication"
                value={form.current_medication}
                onChange={update("current_medication")}
              />
            </div>
            <Input
              label="Emergency Contact Name"
              value={form.emergency_contact_name}
              onChange={update("emergency_contact_name")}
            />
            <Input
              label="Emergency Contact Phone"
              value={form.emergency_contact_phone}
              onChange={update("emergency_contact_phone")}
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg transition-all transform active:scale-95"
          >
            {profileExists
              ? "Update and Save Changes"
              : "Create My Patient Profile"}
          </button>
        </form>
      )}
    </div>
  );
};

// --- Helper Components for Cleanliness ---

const InfoItem = ({ label, value, highlight, color = "text-gray-900" }) => (
  <div>
    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
      {label}
    </p>
    <p
      className={`${highlight ? "text-xl font-black" : "text-base font-medium"} ${color}`}
    >
      {value || "—"}
    </p>
  </div>
);

const Input = ({ label, ...props }) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-semibold text-gray-700">{label}</label>
    <input
      {...props}
      className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
    />
  </div>
);

const TextArea = ({ label, ...props }) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-semibold text-gray-700">{label}</label>
    <textarea
      {...props}
      rows="3"
      className="border p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
    />
  </div>
);

export default Profile;
