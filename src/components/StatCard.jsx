export default function StatCard({
  label,
  value,
  trend,
  trendUp,
  icon: Icon,
  accentColor = "text-primary bg-primary/10",
}) {
  const [textColor, bgColor] = accentColor.split(" ");

  return (
    <div className="stat-card flex items-start gap-3">
      <div
        className={`w-10 h-10 rounded-lg ${bgColor} flex items-center justify-center shrink-0`}
      >
        {Icon ? <Icon className={`w-5 h-5 ${textColor}`} /> : null}
      </div>

      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold text-foreground mt-1 tabular-nums">
          {value}
        </p>

        {trend && (
          <p
            className={`text-xs mt-1.5 font-medium ${
              trendUp ? "text-success" : "text-destructive"
            }`}
          >
            {trend}
          </p>
        )}
      </div>
    </div>
  );
}
