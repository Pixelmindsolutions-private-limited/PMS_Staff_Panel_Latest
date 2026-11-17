import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";

// ─── Reusable nav item list ───────────────────────────────────────────────────
const NavItems = ({ items, openDropdown, toggleDropdown, setOpenDropdown, expanded, onNav }) => {
  return items.map((item, idx) => {
    const isLogout = !!item.action;
    const isOpen = openDropdown === item.name;

    const baseRow = `w-full flex items-center gap-3 rounded-xl border border-transparent
      text-[13px] font-medium transition-all duration-150 cursor-pointer
      ${expanded ? "px-3 py-2.5" : "py-2.5 justify-center px-0"}`;

    const normalRow = `${baseRow} text-teal-50 hover:bg-teal-300/15 hover:border-teal-300/30 hover:text-white group`;
    const logoutRow = `${baseRow} text-teal-50 hover:bg-red-500/20 hover:border-red-400/40 hover:text-red-100 group`;

    return (
      <div key={idx} className="w-full">
        {/* Divider before Logout */}
        {isLogout && <div className="my-2 mx-1 h-px bg-teal-600/50" />}

        {item.dropdown ? (
          <>
            {/* Dropdown trigger */}
            <button onClick={() => toggleDropdown(item.name)} className={normalRow}>
              <i className={`${item.icon} text-[16px] text-teal-200 group-hover:text-teal-100 flex-shrink-0 transition-colors w-5 text-center`} />
              {expanded && (
                <>
                  <span className="flex-1 text-left">{item.name}</span>
                  <FaChevronDown
                    className={`text-[9px] text-teal-200 flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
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
                    onClick={() => { setOpenDropdown(null); onNav?.(); }}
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
          <button onClick={item.action} className={logoutRow}>
            <i className={`${item.icon} text-[16px] text-teal-200 group-hover:text-red-200 flex-shrink-0 transition-colors w-5 text-center`} />
            {expanded && <span className="flex-1 text-left">{item.name}</span>}
          </button>

        ) : (
          <Link
            to={item.path}
            onClick={() => onNav?.()}
            className={normalRow}
          >
            <i className={`${item.icon} text-[16px] text-teal-200 group-hover:text-teal-100 flex-shrink-0 transition-colors w-5 text-center`} />
            {expanded && <span>{item.name}</span>}
          </Link>
        )}
      </div>
    );
  });
};

// ─── StaffSidebar ──────────────────────────────────────────────────────────────────
const StaffSidebar = ({ isCollapsed, isMobile, setIsCollapsed }) => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) =>
    setOpenDropdown((prev) => (prev === name ? null : name));

  const handleLogout = async () => {
    window.location.href = "/";
  };

  const staffElements = [
    { icon: "ri-dashboard-fill", name: "Dashboard", path: "/dashboard" },
    
    {
      icon: "ri-time-fill", name: "Attendance", dropdown: [
        // { name: "Punch In/Out", path: "/punch" },
        { name: "Attendance History", path: "/attendance" },
        { name: "Monthly Report", path: "/report" },
      ]
    },
    {
      icon: "ri-time-fill", name: "Groups & Chats", dropdown: [
        { name: "Chats", path: "/chats" },
      ]
    },

    // {
    //   icon: "ri-task-fill", name: "Tasks", dropdown: [
    //     { name: "My Tasks", path: "/mytasks" },
    //     { name: "Task History", path: "/taskhistory" },
    //     { name: "Performance", path: "/myperformance" },
    //   ]
    // },
    // {
    //   icon: "ri-calendar-event-fill", name: "Leave", dropdown: [
    //     { name: "Apply Leave", path: "/applyleave" },
    //     { name: "Leave Balance", path: "/leavebalance" },
    //     { name: "Leave History", path: "/leavehistory" },
    //   ]
    // },
    // {
    //   icon: "ri-money-dollar-circle-fill", name: "Salary", dropdown: [
    //     { name: "Salary Slips", path: "/salaryslip" },
    //   ]
    // },
    // {
    //   icon: "ri-bar-chart-fill", name: "Performance", dropdown: [
    //     { name: "Performance Report", path: "/performancereport" },
    //     { name: "KPI Metrics", path: "/kpi" },
    //     { name: "Goals", path: "/goals" },
    //   ]
    // },
    // {
    //   icon: "ri-team-fill", name: "Team", dropdown: [
    //     { name: "Team Members", path: "/teammembers" },
    //     { name: "Team Projects", path: "/teamprojects" },
    //   ]
    // },
    // {
    //   icon: "ri-message-circle-fill", name: "Team Chat", path: "/teamchat" 
    // },
    // {
    //   icon: "ri-file-text-fill", name: "Documents", dropdown: [
    //     { name: "My Documents", path: "/mydocuments" },
    //     { name: "Upload Documents", path: "/upload-documents" },
    //   ]
    // },
    { icon: "ri-user-fill", name: "My Profile", path: "/myprofile" },
    // {
    //   icon: "ri-settings-3-fill", name: "Settings", dropdown: [
    //     { name: "Profile Settings", path: "/profile-settings" },
    //     { name: "Change Password", path: "/change-password" },
    //     { name: "Notifications", path: "/staff-notifications" },
    //   ]
    // },
    { icon: "ri-logout-box-fill", name: "Logout", action: handleLogout },
  ];

  // ── Shared header + nav + footer markup ──
  const Header = ({ showClose }) => (
    <div className="flex items-center justify-between bg-teal-950/45 border-b border-teal-700/50 px-4 py-4 flex-shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-9 h-9 rounded-xl bg-white/25 border border-white/40 flex items-center justify-center flex-shrink-0">
          <i className="ri-user-fill text-white text-lg" />
        </div>
        <div className="min-w-0 overflow-hidden">
          <p className="text-white font-bold text-sm leading-none truncate">Staff Portal</p>
          <p className="text-white/70 text-[10px] mt-0.5 truncate">Employee Management</p>
        </div>
      </div>
      {showClose && (
        <button
          onClick={() => setIsCollapsed(true)}
          className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition ml-2 flex-shrink-0"
        >
          <i className="ri-close-line text-base" />
        </button>
      )}
    </div>
  );

  const Footer = () => (
    <div className="border-t border-teal-700/50 bg-teal-950/35 px-4 py-3 text-center flex-shrink-0">
      <p className="text-[11px] text-teal-200/70">© 2024 Company Name</p>
      <span className="inline-block mt-1.5 bg-teal-800/80 text-teal-100 border border-teal-600/60 rounded-full text-[10px] font-semibold px-3 py-0.5">
        Staff Portal v1.0
      </span>
    </div>
  );

  // ── MOBILE: full-screen overlay drawer ──────────────────────────────────────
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

        {/* Drawer */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] flex flex-col bg-gradient-to-b from-teal-900 via-teal-800 to-teal-900 shadow-2xl
            border-r border-teal-700/50 transition-transform duration-300 ease-in-out
            ${isCollapsed ? "-translate-x-full" : "translate-x-0"}`}
        >
          <Header showClose />
          <nav className="flex-1 overflow-y-auto px-2 py-3 flex flex-col gap-0.5">
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-teal-200/75">
              Main Menu
            </p>
            <NavItems
              items={staffElements}
              openDropdown={openDropdown}
              toggleDropdown={toggleDropdown}
              setOpenDropdown={setOpenDropdown}
              expanded={true}
              onNav={() => setIsCollapsed(true)}
            />
          </nav>
          <Footer />
        </aside>
      </>
    );
  }

  // ── DESKTOP: inline collapsible sidebar ─────────────────────────────────────
  return (
    <aside
      className={`relative h-screen flex flex-col bg-gradient-to-b from-teal-900 via-teal-800 to-teal-900 border-r border-teal-700/50 shadow-xl
        flex-shrink-0 overflow-hidden transition-all duration-300 ease-in-out
        ${isCollapsed ? "w-[60px]" : "w-64"}`}
    >
      {/* Collapsed header shows only icon */}
      {isCollapsed ? (
        <div className="flex items-center justify-center bg-teal-950/45 border-b border-teal-700/50 px-0 py-4 flex-shrink-0 h-[68px]">
          <div className="w-9 h-9 rounded-xl bg-white/25 border border-white/40 flex items-center justify-center flex-shrink-0">
            <i className="ri-user-fill text-white text-lg" />
          </div>
        </div>
      ) : (
        <Header showClose={false} />
      )}

      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-2 py-3 flex flex-col gap-0.5">
        {!isCollapsed && (
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-teal-200/75">
            Main Menu
          </p>
        )}
        <NavItems
          items={staffElements}
          openDropdown={openDropdown}
          toggleDropdown={toggleDropdown}
          setOpenDropdown={setOpenDropdown}
          expanded={!isCollapsed}
        />
      </nav>

      {!isCollapsed && <Footer />}
    </aside>
  );
};

export default StaffSidebar;