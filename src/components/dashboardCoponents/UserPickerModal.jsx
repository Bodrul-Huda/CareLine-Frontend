import React, { useState, useEffect } from "react";
import axios from "axios";
import { Search, UserPlus, X, Loader2 } from "lucide-react";

const UserPickerModal = ({ isOpen, onClose, onSelect, token, API }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (isOpen) {
      fetchAllPatients();
    }
  }, [isOpen]);

  const fetchAllPatients = async () => {
    setLoading(true);
    try {
      // 🔹 We fetch from /users/ without params to avoid backend filter issues
      const res = await axios.get(`${API}/accounts/users/`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // 🔹 Handle Django Pagination (res.data.results) or standard (res.data)
      const rawData = res.data.results || res.data;

      // 🔹 Filter for patients only on the frontend
      const patientsOnly = Array.isArray(rawData)
        ? rawData.filter((u) => u.role?.toUpperCase() === "PATIENT")
        : [];

      setUsers(patientsOnly);
    } catch (err) {
      console.error("Failed to fetch users", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 This filters the list as you type in the search bar
  const displayedUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase()),
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="font-bold text-gray-800">Choose Patient to Upgrade</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-black">
            <X size={20} />
          </button>
        </div>

        <div className="p-4 flex-1 overflow-hidden flex flex-col">
          <div className="relative mb-4">
            <Search
              className="absolute left-3 top-2.5 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search by name or email..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>

          <div className="overflow-y-auto flex-1 space-y-2 pr-1">
            {loading ? (
              <div className="flex flex-col items-center py-10 text-gray-400">
                <Loader2 className="animate-spin mb-2" />
                <p>Loading user list...</p>
              </div>
            ) : displayedUsers.length > 0 ? (
              displayedUsers.map((u) => (
                <button
                  key={u.id}
                  className="w-full text-left flex items-center justify-between p-3 hover:bg-indigo-50 border rounded-xl transition-all group"
                  onClick={() => onSelect(u)}
                >
                  <div>
                    <p className="font-semibold text-gray-900">
                      {u.name || "Unnamed User"}
                    </p>
                    <p className="text-xs text-gray-500">{u.email}</p>
                  </div>
                  <UserPlus
                    size={18}
                    className="text-indigo-400 group-hover:text-indigo-600 transition-colors"
                  />
                </button>
              ))
            ) : (
              <div className="text-center py-10">
                <p className="text-gray-500">No patients found.</p>
                {search && (
                  <p className="text-xs text-gray-400 mt-1">
                    Try a different name
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPickerModal;
