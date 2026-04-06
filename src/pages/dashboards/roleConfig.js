export const roleConfig = {
  admin: [
    { name: "Overview", path: "/dashboard" },
    { name: "Manage Users", path: "/dashboard/manage-users" },
  ],
  doctor: [
    { name: "Overview", path: "/dashboard" },
    { name: "Appointments", path: "/dashboard/appointments" },
  ],
  patient: [
    { name: "Overview", path: "/dashboard" },
    { name: "My Records", path: "/dashboard/my-records" },
    { name: "Doctors", path: "/dashboard/doctors" },
    { name: "Book Appointment", path: "/dashboard/book" },
    { name: "Appointment History", path: "/dashboard/appointments" },
    { name: "Profile", path: "/dashboard/profile" },
  ],
  receptionist: [
    { name: "Overview", path: "/dashboard" },
    { name: "Schedule", path: "/dashboard/schedule" },
  ],
};
