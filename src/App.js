import React from "react";
import { Route, Routes } from "react-router-dom";

// Import your components
import StaffLayout from "./Layout/StaffLayout.jsx";
import StaffDashboard from "./Pages/StaffDashboard.jsx";
import LoginPage from "./Pages/Login.js";
import StaffMyProfile from "./Pages/MyProfile.js";
import StaffPunchInOut from "./Pages/StaffPunchInOut.js";
import AttendanceHistory from "./Pages/AttendanceHistory.js";
import MonthlyReport from "./Pages/MonthlyReport.js";
import MyTasks from "./Pages/MyTasks.js";
import TaskHistory from "./Pages/TaskHistory.js";
import PerformancePage from "./Pages/PerformancePage.js";
import LeaveBalance from "./Pages/LeaveBalance.js";
import ApplyLeave from "./Pages/ApplyLeave.js";
import LeaveHistory from "./Pages/LeaveHistory.js";
import SalarySlip from "./Pages/SalarySlip.js";
import PerformanceReport from "./Pages/PerformanceReport.js";
import KPIMetrics from "./Pages/KPIMetrics.js";
import Goals from "./Pages/Goals.js";
import TeamProjects from "./Pages/TeamProjects.js";
import TeamMembers from "./Pages/TeamMembers.js";
import MyDocuments from "./Pages/MyDocuments.js";
import PunchWidgetPopup from "./Pages/PunchWidgetPopup.js";
import StaffChat from "./Pages/Chat/StaffChat.js";

function App() {
  return (
    <Routes>
      {/* Login page rendered outside StaffLayout */}
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/punch-widget" element={<PunchWidgetPopup />} />

      {/* All other routes inside StaffLayout */}
      <Route
        path="/*"
        element={
          <StaffLayout>
            <Routes>
              <Route path="/dashboard" element={<StaffDashboard />} />

              <Route path="/myprofile" element={<StaffMyProfile />} />
              <Route path="/chats" element={<StaffChat />} />
              <Route path="/punch" element={<StaffPunchInOut />} />
              <Route path="/attendance" element={<AttendanceHistory />} />
              <Route path="/report" element={<MonthlyReport />} />
              <Route path="/mytasks" element={<MyTasks />} />
              <Route path="/taskhistory" element={<TaskHistory />} />
              <Route path="/myperformance" element={<PerformancePage />} />
              <Route path="/leavebalance" element={<LeaveBalance />} />
              <Route path="/applyleave" element={<ApplyLeave />} />
              <Route path="/leavehistory" element={<LeaveHistory />} />
              <Route path="/salaryslip" element={<SalarySlip />} />
              <Route
                path="/performancereport"
                element={<PerformanceReport />}
              />
              <Route path="/kpi" element={<KPIMetrics />} />
              <Route path="/goals" element={<Goals />} />
              <Route path="/teamprojects" element={<TeamProjects />} />
              <Route path="/teammembers" element={<TeamMembers />} />
              <Route path="/mydocuments" element={<MyDocuments />} />
            </Routes>
          </StaffLayout>
        }
      />
    </Routes>
  );
}

export default App;
