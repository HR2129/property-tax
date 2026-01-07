import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import NavbarLogo from "./NavbarLogo";
import NavbarMenu from "./NavbarMenu";
import NavbarTime from "./NavbarTime";

const Navbar = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  const [menuItems, setMenuItems] = useState([]);
  const [logoUrl, setLogoUrl] = useState("");
  const [navbarText] = React.useState({ text1: "CFC", text2: "Department" });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const userId = user.userId;
  const ulbId = user.out_OrgId;
  const deptId = user.deptid || 21;

  const lastLogin = user.Out_LastLogin || "N/A";
  const lastLogout = user.Out_LastLogOut || "N/A";

  const formatDate = (dateString) => {
    if (!dateString || dateString === "N/A") return "N/A";

    let dateObj;
    const regex = /^(\d{2})-(\d{2})-(\d{4})\s+(\d{2}:\d{2}:\d{2}\s+[AP]M)$/i;
    const match = dateString.match(regex);

    if (match) {
      const [, day, month, year, time] = match;
      const formattedString = `${year}-${month}-${day} ${time}`;
      dateObj = new Date(formattedString);
    } else {
      dateObj = new Date(dateString);
    }

    if (!dateObj || isNaN(dateObj.getTime())) {
      return "N/A";
    }

    return dateObj.toLocaleString("en-IN", { hour12: true });
  };

  const normalizePath = (path) => {
  if (!path) return "/";

  // Remove ../ or ./ from backend paths
  let cleanPath = path.replace(/^(\.\.\/)+/, "").replace(/^(\.\/)+/, "");

  // Ensure leading slash
  if (!cleanPath.startsWith("/")) {
    cleanPath = "/" + cleanPath;
  }

  return cleanPath;
};


  const fetchMenus = useCallback(async () => {
    try {
      if (!userId || !ulbId) {
        console.warn("Missing userId or ulbId, skipping menu fetch.");
        return;
      }

      const params = {
        userId,
        ulbId,
        deptId,
      };

      console.log("Fetching menus with params:", params);

      const response = await axios.get(`${API_BASE_URL}/CFCMenus`, {
        params,
      });
      console.log("response:", response)
      const allMenus = Array.isArray(response.data?.data)
        ? response.data.data
        : [];

      if (!allMenus.length) {
        console.warn("No menu items found.");
        setMenuItems([]);
        return;
      }

      const menuMap = {};
      allMenus.forEach((menu) => {
        menuMap[menu.MENUID] = { ...menu, children: [] };
      });

      const structuredMenus = [];
      allMenus.forEach((menu) => {
        if (menu.PARENTID === 0 || menu.PARENTID === null) {
          structuredMenus.push(menuMap[menu.MENUID]);
        } else {
          const parent = menuMap[menu.PARENTID];
          if (parent) {
            parent.children.push(menuMap[menu.MENUID]);
          } else {
            console.warn(`Parent not found for menu ${menu.MENUID}`);
          }
        }
      });

      console.log("Structured menu items:", structuredMenus);
      setMenuItems(structuredMenus);
    } catch (error) {
      console.error(
        "❌ Error fetching menus:",
        error.response?.data || error.message
      );
    }
  }, [userId, ulbId, deptId, API_BASE_URL]);

  const fetchLogo = useCallback(async () => {
    if (!ulbId) {
      console.warn("Missing ulbId, skipping logo fetch.");
      return;
    }
    try {
      console.log("Fetching logo for ulbId:", ulbId);
      const response = await axios.get(`${API_BASE_URL}/textlogo/${ulbId}`);
      if (response.data.success) {
        const { ULBLOGO } = response.data.data;
        setLogoUrl(ULBLOGO);
        // console.log("Logo URL set:", ULBLOGO);
      } else {
        console.warn("Logo fetch returned success=false");
      }
    } catch (error) {
      console.error("Error fetching logo and text:", error);
    }
  }, [ulbId, API_BASE_URL]);

  useEffect(() => {
    fetchMenus();
    fetchLogo();
  }, [fetchMenus, fetchLogo]);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/30 border-b border-blue-200 shadow-lg"
    >
      <div className="container mx-auto flex max-lg:gap-2 max-md:flex-row max-lg:flex-col items-center justify-between lg:px-2 max-md:px-3 py-2 lg:py-3 ">
        <NavbarLogo src={logoUrl} />
        <NavbarMenu menuItems={menuItems} />
        <NavbarTime
          lastLogin={formatDate(lastLogin)}
          lastLogout={formatDate(lastLogout)}
        />
        <Button
          variant="outline"
          className="md:hidden text-blue-900"
          onClick={() => setIsMobileMenuOpen((v) => !v)}
          aria-label="Toggle Menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            {isMobileMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </Button>
      </div>
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white/70 backdrop-blur-md border-t border-blue-200 shadow-lg"
          >
            <ul className="flex flex-col px-6 py-4 space-y-3 text-blue-900 font-semibold">
              <li>
                <Link
                  to="/HomePage/Dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block hover:text-blue-700"
                >
                  Home
                </Link>

              </li>
              {menuItems.map((menu) => (
                <li key={menu.MENUID}>
                  <details>
                    <summary className="cursor-pointer">{menu.MENUTITLE}</summary>
                    {menu.children.length > 0 && (
                      <ul className="pl-4 mt-2 space-y-2">
                        {menu.children.map((subMenu) => (
                          <li key={subMenu.MENUID}>
                            <Link
                              to={normalizePath(subMenu.PAGEPATH)}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block hover:text-blue-700"
                            >
                              {subMenu.MENUTITLE}
                            </Link>

                          </li>
                        ))}
                      </ul>
                    )}
                  </details>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
