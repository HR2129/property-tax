import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useMenuAccess } from "@/context/MenuAccessContext";

const MenuProtectedRoute = () => {
  const { allowedPaths, loading } = useMenuAccess();
  const location = useLocation();

  // ⛔ VERY IMPORTANT: wait for menus to load
  if (loading) {
    return <div>Loading...</div>; // or spinner
  }

  const currentPath = location.pathname;

  // ✅ Allow dashboard always
  if (currentPath === "/HomePage/Dashboard") {
    return <Outlet />;
  }

  // ✅ Check menu access AFTER loading
  if (!allowedPaths.includes(currentPath)) {
    console.warn("Blocked by menu access:", currentPath);
    return <Navigate to="/not-found" replace />;
  }

  return <Outlet />;
};

export default MenuProtectedRoute;
