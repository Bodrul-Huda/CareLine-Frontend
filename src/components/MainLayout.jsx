import Navbar from "./Navbar";

// Layouts
export const MainLayout = ({ children }) => (
  <>
    <Navbar />
    {children}
  </>
);

export const AuthLayout = ({ children }) => <>{children}</>; // no navbar
