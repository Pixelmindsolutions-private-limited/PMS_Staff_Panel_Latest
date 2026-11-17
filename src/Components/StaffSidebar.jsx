
import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";

// ─── Reusable nav item list ─────────────────────────────────────
const NavItems = ({
  items,
  openDropdown,
  toggleDropdown,
  setOpenDropdown,
  expanded,
  onNav,
}) => {
  return items.map((item, idx) => {
    const isLogout = !!item.action;
    const isOpen = openDropdown === item.name;

    const baseRow = `w-full flex items-center gap-3 rounded-xl border border-transparent
      text-[13px] font-medium transition-all duration-150 cursor-pointer
      ${expanded ? "px-3 py-2.5" : "py-2.5 justify-center px-0"}`;

    const normalRow = `${baseRow} text-teal-50 hover:bg-teal-300/15 hover:border-teal-300/30 hover:text-white group`;

    const logoutRow = `${baseRow} text-teal-50 hover:bg-red-500/20 hover:border-red-400/40 hover:text-red-100 group`;

    return (
      <div
        key={idx}
        className={`w-full ${isLogout ? "mt-auto" : ""}`}
      >
        {/* Divider before Logout */}
        {isLogout && (
          <div className="my-2 mx-1 h-px bg-teal-600/50" />
        )}

        {item.dropdown ? (
          <>
            {/* Dropdown trigger */}
            <button
              type="button"
              onClick={() => toggleDropdown(item.name)}
              className={normalRow}
            >
              <i
                className={`${item.icon} text-[16px] text-teal-200 group-hover:text-teal-100 flex-shrink-0 transition-colors w-5 text-center`}
              />

              {expanded && (
                <>
                  <span className="flex-1 text-left">
                    {item.name}
                  </span>

                  <FaChevronDown
                    className={`text-[9px] text-teal-200 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </>
              )}
            </button>

            {/* Dropdown items */}
            {isOpen && expanded && (
              <div className="ml-[30px] pl-3 border-l-2 border-teal-500/40 mt-0.5 mb-1.5 flex flex-col gap-0.5">
                {item.dropdown.map((sub, si) => (
                  <Link
                    key={si}
                    to={sub.path}
                    onClick={() => {
                      setOpenDropdown(null);
                      onNav?.();
                    }}
                    className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12px] text-teal-100 hover:bg-teal-400/20 hover:text-white transition-all"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-300 flex-shrink-0" />
                    {sub.name}
                  </Link>
                ))}
              </div>
            )}
          </>
        ) : isLogout ? (
          <button
            type="button"
            onClick={item.action}
            className={logoutRow}
          >
            <i
              className={`${item.icon} text-[16px] text-teal-200 group-hover:text-red-200 flex-shrink-0 transition-colors w-5 text-center`}
            />

            {expanded && (
              <span className="flex-1 text-left">
                {item.name}
              </span>
            )}
          </button>
        ) : (
          <Link
            to={item.path}
            onClick={() => onNav?.()}
            className={normalRow}
          >
            <i
              className={`${item.icon} text-[16px] text-teal-200 group-hover:text-teal-100 flex-shrink-0 transition-colors w-5 text-center`}
            />

            {expanded && <span>{item.name}</span>}
          </Link>
        )}
      </div>
    );
  });
};

// ─── StaffSidebar ────────────────────────────────────────────────
const StaffSidebar = ({
  isCollapsed,
  isMobile,
  setIsCollapsed,
}) => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) =>
      prev === name ? null : name
    );
  };

  // Existing logout functionality unchanged
  const handleLogout = async () => {
    window.location.href = "/";
  };

  const staffElements = [
    {
      icon: "ri-dashboard-fill",
      name: "Dashboard",
      path: "/dashboard",
    },
    {
      icon: "ri-time-fill",
      name: "Attendance",
      dropdown: [
        {
          name: "Attendance History",
          path: "/attendance",
        },
        {
          name: "Monthly Report",
          path: "/report",
        },
      ],
    },
    {
      icon: "ri-time-fill",
      name: "Groups & Chats",
      dropdown: [
        {
          name: "Chats",
          path: "/chats",
        },
      ],
    },
    {
      icon: "ri-user-fill",
      name: "My Profile",
      path: "/myprofile",
    },
    {
      icon: "ri-logout-box-fill",
      name: "Logout",
      action: handleLogout,
    },
  ];

  // Separate Logout from main navigation
  const mainNavItems = staffElements.filter(
    (item) => !item.action
  );

  const logoutItems = staffElements.filter(
    (item) => !!item.action
  );

  // ─── Shared Header ────────────────────────────────────────────
  const Header = ({ showClose }) => (
    <div className="flex items-center justify-between bg-teal-950/45 border-b border-teal-700/50 px-4 py-4 flex-shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-9 h-9 rounded-xl bg-white/25 border border-white/40 flex items-center justify-center flex-shrink-0">
          <i className="ri-user-fill text-white text-lg" />
        </div>

        <div className="min-w-0 overflow-hidden">
          <p className="text-white font-bold text-sm leading-none truncate">
            Staff Portal
          </p>

          <p className="text-white/70 text-[10px] mt-0.5 truncate">
            Employee Management
          </p>
        </div>
      </div>

      {showClose && (
        <button
          type="button"
          onClick={() => setIsCollapsed(true)}
          className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition ml-2 flex-shrink-0"
        >
          <i className="ri-close-line text-base" />
        </button>
      )}
    </div>
  );

  // ─── Shared Footer ────────────────────────────────────────────
  const Footer = () => (
    <div className="border-t border-teal-700/50 bg-teal-950/35 px-4 py-3 text-center flex-shrink-0">
      <p className="text-[11px] text-teal-200/70">
        © 2024 Company Name
      </p>

      <span className="inline-block mt-1.5 bg-teal-800/80 text-teal-100 border border-teal-600/60 rounded-full text-[10px] font-semibold px-3 py-0.5">
        Staff Portal v1.0
      </span>
    </div>
  );

  // ─── Shared Navigation ────────────────────────────────────────
  const Navigation = ({ expanded, onNav }) => (
    <>
      {/* Main navigation - scrollable */}
      <nav className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-2 py-3 flex flex-col gap-0.5">
        {expanded && (
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-teal-200/75">
            Main Menu
          </p>
        )}

        <NavItems
          items={mainNavItems}
          openDropdown={openDropdown}
          toggleDropdown={toggleDropdown}
          setOpenDropdown={setOpenDropdown}
          expanded={expanded}
          onNav={onNav}
        />
      </nav>

      {/* Logout - fixed at bottom above footer */}
      <div className="flex-shrink-0 px-2 pb-2">
        <NavItems
          items={logoutItems}
          openDropdown={openDropdown}
          toggleDropdown={toggleDropdown}
          setOpenDropdown={setOpenDropdown}
          expanded={expanded}
          onNav={onNav}
        />
      </div>
    </>
  );

  // ─── Mobile Sidebar ───────────────────────────────────────────
  if (isMobile) {
    return (
      <>
        {/* Backdrop */}
        {!isCollapsed && (
          <div
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]"
            onClick={() => setIsCollapsed(true)}
          />
        )}

        {/* Mobile drawer */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] flex flex-col bg-gradient-to-b from-teal-900 via-teal-800 to-teal-900 shadow-2xl border-r border-teal-700/50 transition-transform duration-300 ease-in-out ${
            isCollapsed
              ? "-translate-x-full"
              : "translate-x-0"
          }`}
        >
          <Header showClose={true} />

          <Navigation
            expanded={true}
            onNav={() => setIsCollapsed(true)}
          />

          <Footer />
        </aside>
      </>
    );
  }

  // ─── Desktop Sidebar ──────────────────────────────────────────
  return (
    <aside
      className={`relative h-screen flex flex-col bg-gradient-to-b from-teal-900 via-teal-800 to-teal-900 border-r border-teal-700/50 shadow-xl flex-shrink-0 overflow-hidden transition-all duration-300 ease-in-out ${
        isCollapsed ? "w-[60px]" : "w-64"
      }`}
    >
      {/* Header */}
      {isCollapsed ? (
        <div className="flex items-center justify-center bg-teal-950/45 border-b border-teal-700/50 px-0 py-4 flex-shrink-0 h-[68px]">
          <div className="w-9 h-9 rounded-xl bg-white/25 border border-white/40 flex items-center justify-center flex-shrink-0">
            <i className="ri-user-fill text-white text-lg" />
          </div>
        </div>
      ) : (
        <Header showClose={false} />
      )}

      {/* Navigation and Logout */}
      <Navigation expanded={!isCollapsed} />

      {/* Footer */}
      {!isCollapsed && <Footer />}
    </aside>
  );
};

export default StaffSidebar;
