import { CalendarDays, Clock, UserPlus, ClipboardList } from "lucide-react";
import StatCard from "../../../components/StatCard";
import AppointmentTable from "../../../components/AppointmentTable";

const todayBookings = [
  {
    id: "1",
    patientName: "Marcus Webb",
    doctorName: "Dr. James Carter",
    date: "Today",
    time: "9:00 AM",
    status: "confirmed",
    type: "Checkup",
  },
  {
    id: "2",
    patientName: "Priya Sharma",
    doctorName: "Dr. Lisa Huang",
    date: "Today",
    time: "10:30 AM",
    status: "pending",
    type: "Consultation",
  },
  {
    id: "3",
    patientName: "Leo Hartmann",
    doctorName: "Dr. Ana Ruiz",
    date: "Today",
    time: "11:00 AM",
    status: "confirmed",
    type: "Follow-up",
  },
  {
    id: "4",
    patientName: "Aisha Patel",
    doctorName: "Dr. James Carter",
    date: "Today",
    time: "2:00 PM",
    status: "pending",
    type: "New Patient",
  },
  {
    id: "5",
    patientName: "Dimitri Volkov",
    doctorName: "Dr. Lisa Huang",
    date: "Today",
    time: "4:00 PM",
    status: "cancelled",
    type: "Lab Review",
  },
];

export default function ReceptionistDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-foreground">
          Reception Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Today's bookings and registrations
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Today's Bookings" value={12} icon={CalendarDays} />
        <StatCard
          label="Pending Appointments"
          value={5}
          icon={Clock}
          accentColor="text-warning bg-warning/10"
        />
        <StatCard
          label="New Registrations"
          value={3}
          icon={UserPlus}
          accentColor="text-success bg-success/10"
        />
        <StatCard
          label="Check-ins Today"
          value={8}
          icon={ClipboardList}
          accentColor="text-primary bg-primary/10"
        />
      </div>

      {/* Main section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Appointment table */}
        <div className="lg:col-span-2 stat-card">
          <h3 className="text-sm font-semibold text-foreground mb-3">
            Today's Appointments
          </h3>
          <AppointmentTable appointments={todayBookings} />
        </div>

        {/* Quick registration */}
        <div className="stat-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">
            Quick Patient Registration
          </h3>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground">
                Full Name
              </label>
              <input
                className="mt-1 w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
                placeholder="Patient name"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground">
                Phone
              </label>
              <input
                className="mt-1 w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
                placeholder="Phone number"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground">
                Email
              </label>
              <input
                className="mt-1 w-full px-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
                placeholder="Email address"
              />
            </div>

            <button className="w-full mt-1 px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:opacity-90 active:scale-[0.97] transition-all">
              Register Patient
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
