import { Navigate } from "react-router";
import { useAuth } from "@/Context/AuthContext"; 
import { jwtDecode } from "jwt-decode";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();

  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/login" />;

  try {
    const decoded = jwtDecode(token);
    const isExpired = decoded.exp * 1000 < Date.now();
    if (isExpired) return <Navigate to="/" />;
  } catch (err) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;
