import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import ProtectedRoute from "@/routes/ProtectedRoute";
import MenuProtectedRoute from "@/routes/MenuProtectedRoute";

const Layout = () => {
  return (
    <ProtectedRoute>
      <Navbar />
      <MenuProtectedRoute>
        <Outlet />
      </MenuProtectedRoute>
    </ProtectedRoute>
  );
};

export default Layout;
