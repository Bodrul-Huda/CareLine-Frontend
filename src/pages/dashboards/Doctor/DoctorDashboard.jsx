import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { CalendarDays, Clock, Users, FileText, Loader2 } from "lucide-react";
import StatCard from "../../../components/StatCard";
import AppointmentTable from "../../../components/AppointmentTable";
import { useAuth } from "../../../context/useAuth";

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();
  const token = user?.token;

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  // Fetch data on component mount
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`${API_BASE_URL}/appointments/`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const sortedData = response.data.sort((a, b) => b.id - a.id);
        const topFive = sortedData.slice(0, 5);

        // Axios stores the JSON response in .data
        setAppointments(topFive);
      } catch (error) {
        console.error("API Error:", error);
        toast.error("Could not load appointments. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  // console.log(appointments);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-foreground">Doctor Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Your schedule and patients
        </p>
      </div>

      {/* Stats - Dynamic count for Today's Appointments */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Today's Appointments"
          value={appointments.length}
          icon={CalendarDays}
        />
        <StatCard
          label="Upcoming This Week"
          value={18}
          icon={Clock}
          accentColor="text-warning bg-warning/10"
        />
        <StatCard
          label="Total Patients"
          value={312}
          icon={Users}
          accentColor="text-success bg-success/10"
        />
        <StatCard
          label="Pending Reports"
          value={6}
          icon={FileText}
          accentColor="text-destructive bg-destructive/10"
        />
      </div>

      {/* Schedule overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 stat-card min-h-[300px] flex flex-col">
          <h3 className="text-sm font-semibold text-foreground mb-3">
            Today's Schedule
          </h3>

          {isLoading ? (
            <div className="flex flex-1 flex-col items-center justify-center text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin mb-2" />
              <p>Loading schedule...</p>
            </div>
          ) : (
            <AppointmentTable appointments={appointments} showDoctor={false} />
          )}
        </div>

        {/* Patient Summary */}
        <div className="stat-card bg-blue-100 p-3 rounded-2xl">
          <h3 className="text-sm font-semibold text-foreground mb-4">
            Patient Summary
          </h3>

          <div className="space-y-4">
            {[
              { label: "New patients this month", value: "14" },
              { label: "Follow-ups pending", value: "8" },
              { label: "Lab results to review", value: "6" },
              { label: "Prescriptions issued today", value: "3" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-2 border-b border-border/50 last:border-0"
              >
                <span className="text-sm text-muted-foreground">
                  {item.label}
                </span>
                <span className="text-sm font-semibold text-foreground tabular-nums">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
