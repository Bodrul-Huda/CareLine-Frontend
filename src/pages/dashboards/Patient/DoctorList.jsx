import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useAuth } from "../../../context/useAuth";
import BookingModal from "../../../components/dashboardCoponents/BookingModal";
import { Stethoscope, Pencil, Trash2, Plus } from "lucide-react";
import DoctorFormModal from "../Admin/DoctorFormModal";
import UserPickerModal from "../../../components/dashboardCoponents/UserPickerModal";

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("All");

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [editingDoctor, setEditingDoctor] = useState(null);

  const { user } = useAuth();
  const token = user?.token;
  const isAdmin = user?.role === "ADMIN";

  const API = import.meta.env.VITE_API_BASE_URL;

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/doctors/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDoctors(res.data || []);
      setFilteredDoctors(res.data || []);
    } catch (err) {
      console.error("Error fetching doctors:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchDoctors();
  }, [token]);

  // 🔹 Filter Logic
  useEffect(() => {
    let result = doctors;
    if (search) {
      result = result.filter((doc) =>
        doc.user_details?.name?.toLowerCase().includes(search.toLowerCase()),
      );
    }
    if (specialization !== "All") {
      result = result.filter((doc) => doc.specialization === specialization);
    }
    setFilteredDoctors(result);
  }, [search, specialization, doctors]);

  const specializations = useMemo(() => {
    const specs = doctors.map((d) => d.specialization).filter(Boolean);
    return ["All", ...new Set(specs)];
  }, [doctors]);

  // 🔹 Handle User Selection from Picker
  const handleUserSelect = (selectedUser) => {
    setEditingDoctor({
      user: selectedUser,
      specialization: "",
      qualification: "",
      consultation_fee: "",
    });
    setIsPickerOpen(false); // Close picker, which will then trigger DoctorFormModal
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;
    try {
      await axios.delete(`${API}/doctors/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchDoctors();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Doctors</h1>
          <p className="text-muted-foreground text-sm">
            {isAdmin
              ? "Manage doctors in the system"
              : "Find and book appointments"}
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setIsPickerOpen(true)} // ✅ Opens Picker instead of blank form
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
          >
            <Plus size={16} /> Add Doctor
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="Search doctor name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full md:w-1/2 focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <select
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full md:w-1/4 outline-none"
        >
          {specializations.map((spec, i) => (
            <option key={i} value={spec}>
              {spec}
            </option>
          ))}
        </select>
      </div>

      {/* Grid List */}
      {loading ? (
        <div className="py-10 text-center text-gray-500 font-medium">
          Loading doctors...
        </div>
      ) : filteredDoctors.length === 0 ? (
        <div className="py-10 text-center text-gray-500">No doctors found.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="p-5 border rounded-xl shadow-sm bg-white"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Stethoscope size={24} />
                </div>
                <div>
                  <h2 className="font-semibold text-lg capitalize">
                    {doc.user_details?.name}
                  </h2>
                  <p className="text-sm text-indigo-600">
                    {doc.specialization}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex gap-2">
                {!isAdmin ? (
                  <button
                    onClick={() => setSelectedDoctor(doc)}
                    className="w-full px-3 py-2 bg-indigo-600 text-white rounded-lg"
                  >
                    Make Appointment
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => setEditingDoctor(doc)}
                      className="flex-1 px-3 py-2 bg-amber-500 text-white rounded-lg flex items-center justify-center gap-1"
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(doc.id)}
                      className="flex-1 px-3 py-2 bg-red-600 text-white rounded-lg flex items-center justify-center gap-1"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- MODALS --- */}

      {/* 1. Picker: Choose a Patient */}
      <UserPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={handleUserSelect}
        token={token}
        API={API}
      />

      {/* 2. Form: Create Profile for chosen Patient OR Edit existing Doctor */}
      {editingDoctor && (
        <DoctorFormModal
          doctor={editingDoctor}
          onClose={() => setEditingDoctor(null)}
          onSuccess={() => {
            fetchDoctors();
            setEditingDoctor(null);
          }}
        />
      )}

      {/* 3. Booking Modal */}
      {selectedDoctor && (
        <BookingModal
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
        />
      )}
    </div>
  );
};

export default DoctorList;
