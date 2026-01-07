import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const MenuAccessContext = createContext();

export const MenuAccessProvider = ({ children }) => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [allowedPaths, setAllowedPaths] = useState([]);
  const [loading, setLoading] = useState(true);

  const normalizePath = (path) => {
    if (!path) return null;
    let clean = path.replace(/^(\.\.\/)+/, "");
    return clean.startsWith("/") ? clean : `/${clean}`;
  };

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        if (!user.userId || !user.out_OrgId) return;

        const res = await axios.get(`${API_BASE_URL}/CFCMenus`, {
          params: {
            userId: user.userId,
            ulbId: user.out_OrgId,
            deptId: user.deptid || 21,
          },
        });

        const menus = res.data?.data || [];

        const paths = menus
          .map((m) => normalizePath(m.PAGEPATH))
          .filter(Boolean);

        // Always allow dashboard
        paths.push("/HomePage/Dashboard");

        setAllowedPaths(paths);
      } catch (e) {
        console.error("Menu access error", e);
        setAllowedPaths(["/HomePage/Dashboard"]);
      } finally {
        setLoading(false);
      }
    };

    fetchMenus();
  }, []);

  return (
    <MenuAccessContext.Provider value={{ allowedPaths, loading }}>
      {children}
    </MenuAccessContext.Provider>
  );
};

export const useMenuAccess = () => useContext(MenuAccessContext);
