import { Bell, Menu, LogOut, ChevronDown } from "lucide-react";
// import { useState, useRef, useEffect } from "react";
import { useAuth } from "../../context/useAuth";

const roleLabels = {
  admin: "Administrator",
  doctor: "Doctor",
  patient: "Patient",
  receptionist: "Receptionist",
};

export default function NavDashboard({ onToggleSidebar }) {
  const { user } = useAuth();
  //   const [dropdownOpen, setDropdownOpen] = useState(false);
  //   const dropdownRef = useRef(null);

  //   useEffect(() => {
  //     const handler = (e) => {
  //       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
  //         setDropdownOpen(false);
  //       }
  //     };
  //     document.addEventListener("mousedown", handler);
  //     return () => document.removeEventListener("mousedown", handler);
  //   }, []);

  //   const roles = ["admin", "doctor", "patient", "receptionist"];
  // console.log(user);

  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 lg:px-6 shrink-0">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-accent transition-colors active:scale-95"
        >
          <Menu className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h2 className="text-sm font-semibold text-foreground capitalize">
            Welcome back, {user.name.split(" ")[0]}
          </h2>
          <p className="text-xs text-muted-foreground">
            {roleLabels[user.role]}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Notification bell */}
        <button className="relative p-2 rounded-lg hover:bg-accent transition-colors active:scale-95">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive" />
        </button>

        {/* Profile dropdown */}
        {/* <div ref={dropdownRef} className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 p-1.5 pr-3 rounded-lg hover:bg-accent transition-colors active:scale-[0.97]"
          >
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <ChevronDown
              className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-card rounded-xl border border-border shadow-lg py-1.5 z-50 animate-fade-in">
              <div className="px-3 py-2 border-b border-border">
                <p className="text-sm font-medium text-foreground">
                  {user.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {roleLabels[user.role]}
                </p>
              </div>

              <div className="px-2 py-1.5">
                <p className="px-2 py-1 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                  Switch Role
                </p>
                {roles.map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      if (user && setUser) {
                        setUser({ ...user, role: r });
                      }
                      setDropdownOpen(false);
                    }}
                    className={`w-full text-left px-2 py-1.5 rounded-md text-sm transition-colors ${
                      user?.role === r
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground hover:bg-accent"
                    }`}
                  >
                    {roleLabels[r]}
                  </button>
                ))}
              </div>

              <div className="border-t border-border px-2 pt-1.5 pb-0.5">
                <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm text-destructive hover:bg-destructive/5 transition-colors">
                  <LogOut className="w-4 h-4" />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div> */}
      </div>
    </header>
  );
}
