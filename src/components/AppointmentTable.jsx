const statusClasses = {
  PENDING: "badge-pending",
  CONFIRMED: "badge-confirmed",
  CANCELLED: "badge-cancelled",
};

export default function AppointmentTable({
  appointments,
  showDoctor = true,
  showPatient = true,
}) {
  if (!appointments || appointments.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-sm">No appointments yet</p>
        <p className="text-xs text-muted-foreground/70 mt-1">
          Appointments will appear here once scheduled
        </p>
      </div>
    );
  }

  // console.log(appointments);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {showPatient && (
              <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Patient
              </th>
            )}
            {showDoctor && (
              <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Doctor
              </th>
            )}
            <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Date
            </th>
            <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Time
            </th>
            <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Type
            </th>
            <th className="text-left py-3 px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Status
            </th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((apt) => (
            <tr
              key={apt.id}
              className="border-b border-border/50 hover:bg-accent/40 transition-colors"
            >
              {showPatient && (
                <td className="py-3 px-3 font-medium text-foreground capitalize">
                  {apt.patient_info.full_name || "Unknown Patient"}
                </td>
              )}

              {showDoctor && (
                <td className="py-3 px-3 text-foreground capitalize">
                  {apt.doctor_info?.user_details?.name || "Unknown Doctor"}
                </td>
              )}

              <td className="py-3 px-3 text-muted-foreground tabular-nums">
                {apt.appointment_date}
              </td>

              <td className="py-3 px-3 text-muted-foreground tabular-nums">
                {apt.appointment_time}
              </td>

              <td className="py-3 px-3 text-muted-foreground">{apt.reason}</td>

              <td className="py-3 px-3">
                <span className={statusClasses[apt.status]}>{apt.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
