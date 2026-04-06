import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);

  const isDashboard = location.pathname.startsWith("/dashboard");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Final condition
  const isSolid = isDashboard || isScrolled;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isSolid
          ? "bg-linear-to-r from-slate-100 to bg-slate-400 shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className={`font-bold text-xl transition-colors duration-300 ${
            isSolid ? "text-black" : "text-white"
          }`}
        >
          CareLine
        </Link>

        {/* Menu */}
        <div className="flex gap-4 items-center">
          <Link
            to="/"
            className={`transition-all duration-150 ${
              isSolid
                ? "text-black hover:text-blue-600"
                : "text-white hover:text-gray-200"
            }`}
          >
            Home
          </Link>
          <Link
            to="/profession"
            className={`transition-all duration-150 ${
              isSolid
                ? "text-black hover:text-blue-600"
                : "text-white hover:text-gray-200"
            }`}
          >
            Health Professionals
          </Link>

          {!user ? (
            <>
              <Link
                to="/login"
                className={`transition-all duration-150 ${
                  isSolid
                    ? "text-black hover:text-blue-600"
                    : "text-white hover:text-gray-200"
                }`}
              >
                Login
              </Link>

              <Link
                to="/signup"
                className={`transition-all duration-150 ${
                  isSolid
                    ? "text-black hover:text-blue-600"
                    : "text-white hover:text-gray-200"
                }`}
              >
                SignUp
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/dashboard"
                className={`transition-all duration-150 ${
                  isSolid
                    ? "text-black hover:text-blue-600"
                    : "text-white hover:text-gray-200"
                }`}
              >
                Dashboard
              </Link>

              <button
                onClick={logout}
                className={`px-3 py-1 rounded border transition-all duration-150 ${
                  isSolid
                    ? "border-black text-black hover:bg-black hover:text-white"
                    : "border-white text-white hover:bg-white hover:text-black"
                }`}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
