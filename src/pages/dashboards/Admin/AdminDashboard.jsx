import {
  Users,
  Stethoscope,
  CalendarDays,
  BarChart3,
  TrendingUp,
  Activity,
} from "lucide-react";
import StatCard from "../../../components/StatCard";
import AppointmentTable from "../../../components/AppointmentTable";

const recentAppointments = [
  {
    id: "1",
    patientName: "Marcus Webb",
    doctorName: "Dr. James Carter",
    date: "Mar 20",
    time: "9:00 AM",
    status: "confirmed",
    type: "Checkup",
  },
  {
    id: "2",
    patientName: "Priya Sharma",
    doctorName: "Dr. Lisa Huang",
    date: "Mar 20",
    time: "10:30 AM",
    status: "pending",
    type: "Consultation",
  },
  {
    id: "3",
    patientName: "Tom O'Brien",
    doctorName: "Dr. James Carter",
    date: "Mar 21",
    time: "2:00 PM",
    status: "confirmed",
    type: "Follow-up",
  },
  {
    id: "4",
    patientName: "Aisha Patel",
    doctorName: "Dr. Ana Ruiz",
    date: "Mar 21",
    time: "3:30 PM",
    status: "cancelled",
    type: "Lab Review",
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          System overview and management
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Users"
          value={1284}
          icon={Users}
          trend="+8.2% this month"
          trendUp
        />
        <StatCard
          label="Active Doctors"
          value={47}
          icon={Stethoscope}
          trend="+3 this week"
          trendUp
          accentColor="text-success bg-success/10"
        />
        <StatCard
          label="Total Appointments"
          value={3842}
          icon={CalendarDays}
          trend="+12.4% this month"
          trendUp
          accentColor="text-warning bg-warning/10"
        />
        <StatCard
          label="System Uptime"
          value="99.7%"
          icon={Activity}
          accentColor="text-primary bg-primary/10"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Appointment Trends */}
        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">
              Appointment Trends
            </h3>
            <BarChart3 className="w-4 h-4 text-muted-foreground" />
          </div>

          <div className="h-40 flex items-end gap-2">
            {[65, 40, 78, 52, 90, 68, 85, 45, 72, 88, 60, 95].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-primary/15 rounded-t-md transition-all hover:bg-primary/25"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          <div className="flex justify-between mt-2 text-[10px] text-muted-foreground">
            <span>Jan</span>
            <span>Mar</span>
            <span>May</span>
            <span>Jul</span>
            <span>Sep</span>
            <span>Nov</span>
          </div>
        </div>

        {/* User Growth */}
        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">
              User Growth
            </h3>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </div>

          <div className="space-y-3">
            {[
              { label: "Patients", value: 1089, pct: 85 },
              { label: "Doctors", value: 47, pct: 62 },
              { label: "Receptionists", value: 12, pct: 30 },
              { label: "Admins", value: 4, pct: 10 },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-foreground font-medium">
                    {item.label}
                  </span>
                  <span className="text-muted-foreground tabular-nums">
                    {item.value}
                  </span>
                </div>

                <div className="h-2 bg-accent rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary/60 rounded-full transition-all"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Appointments */}
      <div className="stat-card">
        <h3 className="text-sm font-semibold text-foreground mb-3">
          Recent Appointments
        </h3>
        <AppointmentTable appointments={recentAppointments} />
      </div>
    </div>
  );
}
