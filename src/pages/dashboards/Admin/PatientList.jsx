import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useAuth } from "../../../context/useAuth";
import { User, Pencil, Trash2, Plus, Mail, Phone, Search } from "lucide-react";
import PatientFormModal from "../../../components/dashboardCoponents/PatientFormModal";
import UserPickerModal from "../../../components/dashboardCoponents/UserPickerModal"; // ✅ Added back

const PatientList = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Modal States
  const [editingPatient, setEditingPatient] = useState(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false); // ✅ Added back for User Picker

  const { user } = useAuth();
  const token = user?.token;
  const isAdmin = user?.role === "ADMIN";
  const API = import.meta.env.VITE_API_BASE_URL;

  // 1. Fetch Logic
  const fetchPatients = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/accounts/patients/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPatients(res.data || []);
    } catch (err) {
      console.error("Error fetching patients:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchPatients();
  }, [token]);

  // 2. User Picker Selection Handler
  const handleUserSelect = (selectedUser) => {
    setEditingPatient({
      user_details: selectedUser, // Link the user found by the picker
      phone: "",
      gender: "Male",
      address: "",
      isNewProfile: true,
    });
    setIsPickerOpen(false);
  };

  // 3. Memoized Filter
  const filteredPatients = useMemo(() => {
    if (!patients) return [];
    return patients.filter((p) => {
      const name = (p.user_details?.name || p.full_name || "").toLowerCase();
      const email = (
        p.user?.email ||
        p.user_details?.email ||
        ""
      ).toLowerCase();
      const searchTerm = search.toLowerCase();
      return name.includes(searchTerm) || email.includes(searchTerm);
    });
  }, [search, patients]);

  // 4. Delete Logic (Using corrected endpoint)
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient record?"))
      return;
    try {
      // ✅ Updated endpoint to match your accounts/patients structure
      await axios.delete(`${API}/accounts/patients/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPatients();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patients</h1>
          <p className="text-muted-foreground text-sm">
            Manage patient records and contact information
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setIsPickerOpen(true)} // ✅ Opens Picker instead of blank form
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors shadow-sm"
          >
            <Plus size={18} /> Add Patient
          </button>
        )}
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg pl-10 pr-4 py-2 w-full focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <div className="absolute left-3 top-2.5 text-gray-400">
          <Search size={18} />
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                  Patient
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                  Contact
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                  Gender
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan="4" className="px-6 py-10 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                      <span>Loading patients...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredPatients.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    No patients found.
                  </td>
                </tr>
              ) : (
                filteredPatients.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold uppercase">
                          {(p.user_details?.name || p.full_name || "P").charAt(
                            0,
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 capitalize">
                            {p.user_details?.name || p.full_name}
                          </p>
                          <p className="text-xs text-gray-400">
                            ID: #{String(p.id).slice(-6)}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail size={14} className="text-gray-400 shrink-0" />
                          <span>{p.user?.email || p.user_details?.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone size={14} className="text-gray-400 shrink-0" />
                          {p.phone || "N/A"}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          p.gender === "Male"
                            ? "bg-blue-100 text-blue-700"
                            : p.gender === "Female"
                              ? "bg-pink-100 text-pink-700"
                              : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {p.gender || "Other"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingPatient(p)}
                          className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- MODALS --- */}

      {/* 1. User Picker Modal */}
      <UserPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={handleUserSelect}
        token={token}
        API={API}
      />

      {/* 2. Add/Edit Form Modal */}
      {editingPatient && (
        <PatientFormModal
          patient={editingPatient}
          onClose={() => setEditingPatient(null)}
          onSuccess={() => {
            fetchPatients();
            setEditingPatient(null);
          }}
        />
      )}
    </div>
  );
};

export default PatientList;
