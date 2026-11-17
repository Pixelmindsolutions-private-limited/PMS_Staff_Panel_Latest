import { useState, useEffect } from "react";
import StaffSidebar from "../Components/StaffSidebar";
import StaffNavbar from "../Components/StaffNavbar";
import StaffChatNotifications from "../Pages/Chat/StaffChatNotifications";
import { useLocation } from "react-router-dom";

const syncDesktopWidget = async (staffObj) => {
  const user = staffObj?.user;

  if (!staffObj?.token || !user || !(user.employeeId || user._id)) {
    console.error("Widget sync skipped: invalid staff login data");
    return;
  }

  if (staffObj.type && staffObj.type !== "staff") {
    console.error("Widget sync skipped: current user is not staff");
    return;
  }

  try {
    const response = await fetch(
      "https://pmsbackend.pixelmindsolutions.com/login-sync",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(staffObj),
      },
    );

    const result = await response.json();

    if (!response.ok || !result.success || !result.syncId) {
      console.error("Widget sync API failed:", result.message);
      return;
    }

    if (!/^[a-f0-9]{48}$/.test(result.syncId)) {
      console.error("Widget sync returned an invalid sync ID");
      return;
    }

    window.location.href = `pms-widget://sync/${result.syncId}`;
  } catch (error) {
    console.error("Widget sync failed:", error.message);
  }
};

export default function StaffLayout({ children }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();
  const hideWidget = location.pathname === "/chats";

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768;

      setIsMobile(mobile);

      if (mobile) setIsCollapsed(true);
    };

    check();

    window.addEventListener("resize", check);

    return () => window.removeEventListener("resize", check);
  }, []);
  useEffect(() => {
    if (location.pathname === "/chats") {
      setIsCollapsed(true);
    }
  }, [location.pathname]);

  const openWidgetPopup = () => {
    try {
      const staffRaw =
        sessionStorage.getItem("staffDetails") ||
        sessionStorage.getItem("staffDetails");

      if (staffRaw) {
        syncDesktopWidget(JSON.parse(staffRaw));
      }
    } catch (error) {
      console.error("Unable to read staff details:", error);
    }
  };

  return (
    <div className="relative flex h-[100dvh] min-h-0 w-full overflow-hidden bg-slate-50 text-slate-900 antialiased">
      {/* Sidebar */}
      <StaffSidebar
        isCollapsed={isCollapsed}
        isMobile={isMobile}
        setIsCollapsed={setIsCollapsed}
      />

      {/* Main Column */}
      <div className="flex flex-1 flex-col min-w-0 min-h-0 h-full overflow-hidden">
        {/* Fixed Navbar */}
        <div className="shrink-0">
          <StaffNavbar
            isCollapsed={isCollapsed}
            isMobile={isMobile}
            setIsCollapsed={setIsCollapsed}
          />
        </div>

        {/* Scrollable Page Content */}
        <main className="flex-1 min-h-0 min-w-0 overflow-y-auto overflow-x-hidden bg-gradient-to-br from-slate-50 via-teal-50/50 to-slate-100/70 p-3 sm:p-4 md:p-6 xl:p-8">
          <div className="mx-auto min-h-full w-full max-w-[1600px] min-w-0 [&_img]:max-w-full [&_img]:object-contain [&_table]:text-sm">
            {children}
          </div>
        </main>
      </div>

      <StaffChatNotifications />

      {/* Floating Attendance Widget Launcher */}
      {/* Floating Attendance Widget Launcher */}
      {!hideWidget && (
        <div className="fixed bottom-4 right-4 z-40 hidden sm:flex items-center">
          <button
            type="button"
            onClick={openWidgetPopup}
            className="group bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white px-3.5 py-2.5 rounded-full shadow-lg hover:shadow-xl font-bold text-xs flex items-center gap-2 transition-all border border-teal-300/40 hover:-translate-y-0.5"
            title="Open floating attendance card on screen"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Attendance Widget</span>
            <span className="bg-white/20 group-hover:bg-white/30 text-[10px] px-1.5 py-0.5 rounded-md font-semibold transition-colors">
              ↗ Pop Out
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
