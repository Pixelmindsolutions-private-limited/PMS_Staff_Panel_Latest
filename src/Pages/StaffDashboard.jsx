import { useState, useEffect, useCallback } from "react";
import {
  FiClock, FiDollarSign, FiCheckCircle, FiTrendingUp,
  FiCalendar, FiStar, FiBarChart2, FiSettings, FiLogOut,
  FiMail, FiPhone, FiActivity,
} from "react-icons/fi";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line,
  CartesianGrid, ResponsiveContainer,
} from "recharts";

const style = `
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@600;700;800&display=swap");
:root {
    --t50:#f0fdfa;--t100:#ccfbf1;--t200:#99f6e4;--t300:#5eead4;--t400:#33ab9f;
    --t500:#14b8a6;--t600:#009788;--t700:#007a6e;--t800:#115e59;
    --s400:#94a3b8;--s500:#64748b;--s600:#475569;--s700:#334155;--s800:#1e293b;
    --sur:#fff;--sur2:#f8fffe;
    --rsm:8px;--rmd:12px;--rlg:18px;
    --shmd:0 4px 16px rgba(13,148,136,.10),0 2px 6px rgba(13,148,136,.06);
    --shlg:0 10px 40px rgba(13,148,136,.14),0 4px 12px rgba(13,148,136,.08);
    --glow:0 0 0 3px rgba(20,184,166,.16);
  }
*{box-sizing:border-box;}
.spd-root::before{content:"";position:fixed;top:-180px;right:-180px;width:520px;height:520px;
    background:radial-gradient(circle,rgba(20,184,166,.08) 0%,transparent 70%);pointer-events:none;z-index:0;}
.spd-root::after{content:"";position:fixed;bottom:-140px;left:-140px;width:440px;height:440px;
    background:radial-gradient(circle,rgba(13,148,136,.06) 0%,transparent 70%);pointer-events:none;z-index:0;}
.spd-root > *{position:relative;z-index:1;}
.profile-card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;
    background:linear-gradient(90deg,var(--t300),var(--t500));}
.contact-item span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:150px;}
.contact-item span{max-width:220px;}
@keyframes spin{to{transform:rotate(360deg);}}
::-webkit-scrollbar{width:5px;height:5px;}
::-webkit-scrollbar-track{background:var(--t50);}
::-webkit-scrollbar-thumb{background:var(--t300);border-radius:3px;}
`;

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{background:'#fff',border:'1.5px solid #99f6e4',borderRadius:10,
      padding:'7px 11px',boxShadow:'0 4px 14px rgba(13,148,136,.12)',
      fontFamily:'DM Sans,sans-serif',fontSize:11,color:'#007a6e'}}>
      <p className="font-bold mb-[3px]">{label}</p>
      <p>{payload[0].name}: <strong className="text-teal-500">{payload[0].value}</strong></p>
    </div>
  );
};

const API_BASE_URL = "https://pmsbackend.pixelmindsolutions.com/api";

const requestDashboardData = async (endpoint, token) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || `Unable to load ${endpoint}`);
  }
  return result.data;
};

const getSessionDate = (session) => {
  const date = new Date(session.date || session.startTime);
  return Number.isNaN(date.getTime()) ? null : date;
};

const getSessionWorkHours = (session) => {
  if (session.totalWorkSeconds != null) {
    return Math.max(0, Number(session.totalWorkSeconds) / 3600 || 0);
  }
  return Math.max(0, Number(session.totalWorkDuration) / 60 || 0);
};

const getSessionBreakHours = (session) => {
  if (session.totalBreakSeconds != null) {
    return Math.max(0, Number(session.totalBreakSeconds) / 3600 || 0);
  }
  return Math.max(0, Number(session.totalBreakDuration) / 60 || 0);
};

const formatDashboardDate = (value) => {
  if (!value) return "Not provided";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not provided"
    : date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
};

const createDashboardData = (staff = {}, sessions = [], worksheets = []) => {
  const now = new Date();
  const currentMonthSessions = sessions.filter((session) => {
    const date = getSessionDate(session);
    return (
      date &&
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth()
    );
  });
  const presentDates = new Set(
    currentMonthSessions.map((session) => {
      const date = getSessionDate(session);
      return date.toLocaleDateString("en-CA");
    }),
  );
  const completedSessions = currentMonthSessions.filter((session) => {
    const total = getSessionWorkHours(session) + getSessionBreakHours(session);
    return session.status === "completed" && total > 0;
  });
  const efficiency =
    completedSessions.length > 0
      ? Math.round(
          completedSessions.reduce((total, session) => {
            const work = getSessionWorkHours(session);
            const elapsed = work + getSessionBreakHours(session);
            return total + (elapsed > 0 ? (work / elapsed) * 100 : 0);
          }, 0) / completedSessions.length,
        )
      : null;

  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setHours(0, 0, 0, 0);
    date.setDate(now.getDate() - 6 + index);
    return date;
  });
  const sessionsByDate = new Map();
  sessions.forEach((session) => {
    const date = getSessionDate(session);
    if (!date) return;
    const key = date.toLocaleDateString("en-CA");
    const current = sessionsByDate.get(key) || { work: 0, break: 0 };
    current.work += getSessionWorkHours(session);
    current.break += getSessionBreakHours(session);
    sessionsByDate.set(key, current);
  });
  const weeklyAttendance = weekDays.map((date) => {
    const day = sessionsByDate.get(date.toLocaleDateString("en-CA")) || {
      work: 0,
      break: 0,
    };
    const elapsed = day.work + day.break;
    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      hours: Math.round(day.work * 100) / 100,
      efficiency: elapsed > 0 ? Math.round((day.work / elapsed) * 100) : 0,
    };
  });

  const allTasks = worksheets.flatMap((worksheet) =>
    (worksheet.projects || []).flatMap((project) =>
      (project.tasks || []).map((task) => ({
        ...task,
        projectName: project.projectName || "",
      })),
    ),
  );
  const normalizeTaskStatus = (status) =>
    String(status || "pending").toLowerCase().replace(/_/g, "-");
  const completedTasks = allTasks.filter(
    (task) => normalizeTaskStatus(task.status) === "completed",
  ).length;
  const completionRate =
    allTasks.length > 0
      ? Math.round((completedTasks / allTasks.length) * 100)
      : 0;
  const recentTasks = [...allTasks]
    .sort((a, b) => {
      const dateA = new Date(a.assignedDate || a.dueDate || 0).getTime() || 0;
      const dateB = new Date(b.assignedDate || b.dueDate || 0).getTime() || 0;
      return dateB - dateA;
    })
    .slice(0, 3)
    .map((task, index) => ({
      id: task._id || `${task.projectName}-${index}`,
      title: task.title || task.projectName || "Untitled task",
      status: normalizeTaskStatus(task.status),
      dueDate: task.dueDate ? formatDashboardDate(task.dueDate) : "Not scheduled",
    }));

  const name =
    staff.employeeName || staff.name || staff.fullName || "Staff member";
  const manager =
    typeof staff.manager === "string"
      ? staff.manager
      : staff.manager?.employeeName || staff.managerName || staff.reportingManager;
  const numericSalary = Number(staff.netSalary);
  const salaryValue =
    staff.netSalary != null && Number.isFinite(numericSalary)
      ? numericSalary
      : null;
  const leaveTotal = Number(staff.leaveBalance?.total);
  const leaveTaken = Number(staff.leaveBalance?.taken);
  const leaveBalance =
    Number.isFinite(leaveTotal) && Number.isFinite(leaveTaken)
      ? { total: leaveTotal, taken: leaveTaken }
      : null;

  return {
    personalInfo: {
      name,
      employeeId: staff.employeeId || "",
      department: staff.department || staff.departmentName || staff.role || "Not provided",
      position: staff.designation || staff.position || staff.role || "Not provided",
      joinDate: formatDashboardDate(staff.joiningDate),
      contact: {
        email: staff.email || "Not provided",
        phone: staff.mobile || staff.phone || "Not provided",
      },
      manager: manager || "Not provided",
    },
    attendance: {
      presentThisMonth: presentDates.size,
    },
    tasks: {
      assigned: allTasks.length,
      completed: completedTasks,
      pending: allTasks.length - completedTasks,
      completionRate: `${completionRate}%`,
      completionRateValue: completionRate,
      recentTasks,
    },
    performance: {
      efficiency,
      rank: efficiency == null ? "No completed sessions" : "Based on completed sessions",
    },
    salary: {
      netSalary: salaryValue,
      lastSalaryDate: staff.lastSalaryDate
        ? formatDashboardDate(staff.lastSalaryDate)
        : null,
    },
    leaveBalance,
    charts: {
      attendanceData: { weekly: weeklyAttendance },
      performanceData: { weekly: weeklyAttendance },
    },
  };
};

const StaffPersonalDashboard = () => {
  const [attendanceFilter, setAttendanceFilter] = useState('weekly');
  const [performanceFilter, setPerformanceFilter] = useState('weekly');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    let storedAuth;
    try {
      storedAuth = JSON.parse(sessionStorage.getItem("staffDetails") || "null");
    } catch (authError) {
      console.error("Unable to read dashboard authentication:", authError);
      setError("Unable to read your login details. Please sign in again.");
      setLoading(false);
      return;
    }

    const token = storedAuth?.token || sessionStorage.getItem("token");
    const employeeId =
      storedAuth?.user?.employeeId ||
      storedAuth?.user?._id ||
      sessionStorage.getItem("employeeId");
    if (!token || !employeeId) {
      setError("Your login session was not found. Please sign in again.");
      setLoading(false);
      return;
    }

    const encodedId = encodeURIComponent(employeeId);
    const results = await Promise.allSettled([
      requestDashboardData("/staff/profile", token),
      requestDashboardData(`/work-session/all-sessions/${encodedId}`, token),
      requestDashboardData(`/worksheets/employee/${encodedId}`, token),
    ]);
    const labels = ["profile", "attendance", "tasks"];
    const failedRequests = results
      .map((result, index) =>
        result.status === "rejected"
          ? `${labels[index]}: ${result.reason?.message || String(result.reason || "request failed")}`
          : null,
      )
      .filter(Boolean);

    const profile =
      results[0].status === "fulfilled"
        ? results[0].value || {}
        : storedAuth.user || {};
    const staff = { ...profile, employeeId: profile.employeeId || employeeId };
    const sessionData =
      results[1].status === "fulfilled"
        ? results[1].value?.sessions
        : [];
    const sessions = Array.isArray(sessionData) ? sessionData : [];
    const worksheets =
      results[2].status === "fulfilled" && Array.isArray(results[2].value)
        ? results[2].value
        : [];

    setData(createDashboardData(staff, sessions, worksheets));
    if (failedRequests.length) {
      setError(`Some dashboard data could not be loaded (${failedRequests.join("; ")}).`);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loading) return (
    <div className="loading-screen [display:flex] [align-items:center] [justify-content:center] [min-height:100vh] [flex-direction:column] [gap:12px] [background:linear-gradient(135deg,#f0fdfa,#e6faf7)] [font-family:'DM_Sans',sans-serif]">
      <style>{style}</style>
      <div className="spinner [width:36px] [height:36px] [border:3px_solid_#ccfbf1] [border-top-color:#14b8a6] [border-radius:50%] [animation:spin_.75s_linear_infinite]"/>
      <p className="loading-text [font-size:13px] [color:#009788] [font-weight:600]">Loading dashboard…</p>
    </div>
  );

  if (!data) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 bg-teal-50 p-6 text-center font-sans">
        <style>{style}</style>
        <p role="alert" className="max-w-md text-sm font-semibold text-red-700">
          {error || "Unable to load dashboard data."}
        </p>
        <button
          type="button"
          onClick={loadDashboard}
          className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-bold text-white hover:bg-teal-700"
        >
          Try again
        </button>
      </div>
    );
  }

  const { personalInfo:pi, attendance:att, tasks, performance:perf, salary, leaveBalance:lb, charts } = data;
  const initials = pi.name.split(' ').filter(Boolean).map(n => n[0]).join('');
  const taskCls = s => s==='completed'?'task-status ts-done':s==='in-progress'?'task-status ts-prog':'task-status ts-pend';

  const statCards = [
    { label:'Attendance',  value:`${att.presentThisMonth} days`,           sub:'recorded this month',
      bar:'var(--t400)', bg:'var(--t50)',  color:'var(--t500)', vcolor:'var(--t800)', icon:<FiClock/> },
    { label:'Tasks Done',  value:`${tasks.completed}/${tasks.assigned}`,  sub:`${tasks.completionRate} complete`,
      bar:'#22c55e',    bg:'#f0fdf4',    color:'#16a34a',      vcolor:'#14532d',     icon:<FiCheckCircle/> },
    { label:'Efficiency', value:perf.efficiency == null ? '—' : `${perf.efficiency}%`, sub:perf.rank,
      bar:'#06b6d4',    bg:'#ecfeff',    color:'#009788',      vcolor:'#164e63',     icon:<FiTrendingUp/> },
    { label:'Net Salary',  value:salary.netSalary == null ? '—' : `₹${salary.netSalary.toLocaleString('en-IN')}`, sub:salary.lastSalaryDate ? `Paid ${salary.lastSalaryDate}` : 'Not available',
      bar:'#8b5cf6',    bg:'#faf5ff',    color:'#7c3aed',      vcolor:'#4c1d95',     icon:<FiDollarSign/> },
  ];

  const quickActions = [
    { label:'Punch',  icon:<FiClock      className="text-base text-[#14b8a6]"/> },
    { label:'Leave',  icon:<FiCalendar   className="text-base text-[#16a34a]"/> },
    { label:'Report', icon:<FiBarChart2  className="text-base text-[#009788]"/> },
    { label:'Salary', icon:<FiDollarSign className="text-base text-[#7c3aed]"/> },
  ];

  return (
    <div className="spd-root [font-family:'DM_Sans',sans-serif] [min-height:100vh] [background:linear-gradient(135deg,#f0fdfa_0%,#e6faf7_40%,#f0fdf9_70%,#ecfdf5_100%)] [position:relative] [overflow-x:hidden] [padding:14px_12px_56px] min-[480px]:[padding:18px_16px_60px] min-[640px]:[padding:24px_22px_68px] min-[1024px]:[padding:32px_36px_72px] min-[1024px]:[max-width:1280px] min-[1024px]:[margin:0_auto]">
      <style>{style}</style>

      {/* Page header */}
      <div className="page-hdr [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:14px] [gap:8px] min-[480px]:[margin-bottom:16px]">
        <div className="min-w-0 flex-1">
          <h1 className="welcome-title [font-family:'Syne',sans-serif] [font-size:clamp(15px,3.5vw,22px)] [font-weight:800] [color:#115e59] [margin:0_0_2px] [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap]">
            Welcome back, <span className="welcome-accent [color:#14b8a6]">{pi.name.split(' ')[0]}</span>!
          </h1>
          <p className="page-sub [font-size:11px] [color:#64748b] [margin:0] min-[480px]:[font-size:12px]">Your performance overview for today</p>
        </div>
        <div className="icon-btns [display:flex] [gap:7px] [flex-shrink:0]">
          <button className="icon-btn [width:32px] [height:32px] [display:flex] [align-items:center] [justify-content:center] [border-radius:8px] [background:#fff] [border:1.5px_solid_#ccfbf1] [color:#33ab9f] [cursor:pointer] [transition:all_.15s] [font-size:13px] min-[480px]:[width:34px] min-[480px]:[height:34px] min-[480px]:[font-size:14px] hover:[background:#f0fdfa] hover:[color:#009788] hover:[border-color:#5eead4]"><FiSettings/></button>
          <button className="icon-btn icon-btn-red [width:32px] [height:32px] [display:flex] [align-items:center] [justify-content:center] [border-radius:8px] [background:#fff] [border:1.5px_solid_#ccfbf1] [color:#33ab9f] [cursor:pointer] [transition:all_.15s] [font-size:13px] min-[480px]:[width:34px] min-[480px]:[height:34px] min-[480px]:[font-size:14px] hover:[background:#f0fdfa] hover:[color:#009788] hover:[border-color:#5eead4] hover:[background:#fef2f2] hover:[color:#ef4444] hover:[border-color:#fca5a5]"><FiLogOut/></button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={loadDashboard}
            className="shrink-0 font-bold text-teal-700 underline"
          >
            Refresh
          </button>
        </div>
      )}

      {/* Profile card */}
      <div className="profile-card [background:#fff] [border-radius:18px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.12)] [padding:14px] [margin-bottom:14px] [position:relative] [overflow:hidden] min-[480px]:[padding:16px_18px] min-[480px]:[margin-bottom:16px]">
        <div className="profile-inner [display:flex] [flex-direction:row] [gap:11px] [align-items:flex-start] min-[480px]:[gap:15px]">
          <div className="avatar [width:46px] [height:46px] [border-radius:13px] [flex-shrink:0] [background:linear-gradient(135deg,#33ab9f,#007a6e)] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-family:'Syne',sans-serif] [font-size:17px] [font-weight:800] [box-shadow:0_4px_14px_rgba(13,148,136,.28)] min-[480px]:[width:54px] min-[480px]:[height:54px] min-[480px]:[font-size:19px] min-[480px]:[border-radius:15px] min-[768px]:[width:62px] min-[768px]:[height:62px] min-[768px]:[font-size:21px]">{initials}</div>
          <div className="profile-details [flex:1] [min-width:0]">
            <div className="flex items-center gap-[7px] flex-wrap mb-[2px]">
              <p className="profile-name [font-family:'Syne',sans-serif] [font-size:clamp(12px,2.5vw,15px)] [font-weight:800] [color:#115e59] [margin:0_0_1px] [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap]">{pi.name}</p>
              <span className="emp-chip [display:inline-block] [background:#f0fdfa] [color:#007a6e] [border:1px_solid_#99f6e4] [border-radius:20px] [font-size:9px] [font-weight:700] [padding:1px_8px]">{pi.employeeId}</span>
            </div>
            <p className="profile-role [font-size:11px] [color:#64748b] [margin:0_0_4px]">{pi.position}</p>
            <div className="info-tiles [display:grid] [grid-template-columns:1fr_1fr] [gap:5px] [margin-top:9px] min-[520px]:[grid-template-columns:repeat(4,1fr)] min-[520px]:[gap:7px]">
              {[
                {label:'Department', val:pi.department},
                {label:'Manager',    val:pi.manager},
                {label:'Joined',     val:pi.joinDate},
                {label:'Efficiency', val:perf.efficiency == null ? '—' : `${perf.efficiency}%`},
              ].map((t,i) => (
                <div key={i} className="info-tile [background:#f0fdfa] [border:1px_solid_#ccfbf1] [border-radius:8px] [padding:6px_8px] [min-width:0]">
                  <div className="it-label [font-size:8px] [color:#94a3b8] [font-weight:600] [text-transform:uppercase] [letter-spacing:.04em] [margin-bottom:1px] min-[480px]:[font-size:9px]">{t.label}</div>
                  <div className="it-val [font-size:11px] [font-weight:700] [color:#007a6e] [display:flex] [align-items:center] [gap:3px] [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap]">{t.val}</div>
                </div>
              ))}
            </div>
            <div className="contact-row [display:flex] [flex-wrap:wrap] [gap:8px] [margin-top:8px]">
              <div className="contact-item [display:flex] [align-items:center] [gap:4px] [font-size:10px] [color:#009788] [min-width:0]"><FiMail className="ci-icon [font-size:10px] [color:#33ab9f] [flex-shrink:0]"/><span>{pi.contact.email}</span></div>
              <div className="contact-item [display:flex] [align-items:center] [gap:4px] [font-size:10px] [color:#009788] [min-width:0]"><FiPhone className="ci-icon [font-size:10px] [color:#33ab9f] [flex-shrink:0]"/><span>{pi.contact.phone}</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="stats-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:8px] [margin-bottom:14px] min-[480px]:[gap:10px] min-[860px]:[grid-template-columns:repeat(4,1fr)] min-[860px]:[gap:12px] min-[860px]:[margin-bottom:16px]">
        {statCards.map((s,i) => (
          <div key={i} className="stat-card [background:#fff] [border-radius:18px] [padding:11px_10px] [border:1px_solid_rgba(20,184,166,.10)] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [display:flex] [align-items:center] [gap:9px] [border-left:4px_solid_#33ab9f] [transition:transform_.2s,box-shadow_.2s] [min-width:0] [overflow:hidden] min-[480px]:[padding:13px_12px] min-[480px]:[gap:11px] min-[640px]:[padding:14px] min-[640px]:[gap:12px] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,.14),0_4px_12px_rgba(13,148,136,.08)]"
            style={{'--sc-bar':s.bar,'--sc-bg':s.bg,'--sc-color':s.color,'--sc-vcolor':s.vcolor}}>
            <div className="sc-icon [width:32px] [height:32px] [border-radius:9px] [flex-shrink:0] [display:flex] [align-items:center] [justify-content:center] [font-size:14px] [background:#f0fdfa] [color:#14b8a6] min-[480px]:[width:36px] min-[480px]:[height:36px] min-[480px]:[font-size:15px] min-[640px]:[width:38px] min-[640px]:[height:38px] min-[640px]:[font-size:16px]">{s.icon}</div>
            <div className="sc-text [min-width:0] [flex:1]">
              <p className="sc-label [font-size:9px] [font-weight:600] [color:#64748b] [margin-bottom:1px] [white-space:nowrap] [overflow:hidden] [text-overflow:ellipsis] min-[480px]:[font-size:10px]">{s.label}</p>
              <p className="sc-val [font-family:'Syne',sans-serif] [font-size:clamp(12px,2.8vw,17px)] [font-weight:800] [color:#115e59] [line-height:1] [margin-bottom:1px] [white-space:nowrap] [overflow:hidden] [text-overflow:ellipsis]">{s.value}</p>
              <p className="sc-sub [font-size:9px] [color:#94a3b8] [white-space:nowrap] [overflow:hidden] [text-overflow:ellipsis]">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="charts-grid [display:grid] [grid-template-columns:1fr] [gap:12px] [margin-bottom:14px] min-[768px]:[grid-template-columns:1fr_1fr] min-[768px]:[gap:14px] min-[768px]:[margin-bottom:16px]">
        <div className="chart-card [background:#fff] [border-radius:18px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:14px] [min-width:0] [overflow:hidden] min-[480px]:[padding:16px] min-[640px]:[padding:18px]">
          <div className="chart-hdr [display:flex] [align-items:flex-start] [justify-content:space-between] [margin-bottom:12px] [gap:8px]">
            <div><p className="chart-title [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:700] [color:#115e59] [margin:0_0_2px]">Work Hours</p><p className="chart-sub [font-size:10px] [color:#94a3b8]">Hours logged per day</p></div>
            <select className="chart-sel [font-size:11px] [border:1.5px_solid_#ccfbf1] [background:#f0fdfa] [color:#009788] [border-radius:8px] [padding:5px_10px] [font-family:'DM_Sans',sans-serif] [font-weight:500] [outline:none] [cursor:pointer] [appearance:none] [-webkit-appearance:none] [transition:all_.2s] [flex-shrink:0] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)]" value={attendanceFilter} onChange={e=>setAttendanceFilter(e.target.value)}>
              <option value="weekly">This Week</option>
            </select>
          </div>
          <div className="h-[148px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.attendanceData[attendanceFilter]} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0faf8" vertical={false}/>
                <XAxis dataKey="day" fontSize={10} tick={{fill:'#5eada8',fontFamily:'DM Sans'}} axisLine={false} tickLine={false}/>
                <YAxis fontSize={10} tick={{fill:'#5eada8',fontFamily:'DM Sans'}} axisLine={false} tickLine={false} width={24}/>
                <Tooltip content={<ChartTooltip/>} cursor={{fill:'rgba(20,184,166,.06)'}}/>
                <Bar dataKey="hours" name="Hours" fill="#14b8a6" radius={[5,5,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card [background:#fff] [border-radius:18px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:14px] [min-width:0] [overflow:hidden] min-[480px]:[padding:16px] min-[640px]:[padding:18px]">
          <div className="chart-hdr [display:flex] [align-items:flex-start] [justify-content:space-between] [margin-bottom:12px] [gap:8px]">
            <div><p className="chart-title [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:700] [color:#115e59] [margin:0_0_2px]">Performance</p><p className="chart-sub [font-size:10px] [color:#94a3b8]">Efficiency % per day</p></div>
            <select className="chart-sel [font-size:11px] [border:1.5px_solid_#ccfbf1] [background:#f0fdfa] [color:#009788] [border-radius:8px] [padding:5px_10px] [font-family:'DM_Sans',sans-serif] [font-weight:500] [outline:none] [cursor:pointer] [appearance:none] [-webkit-appearance:none] [transition:all_.2s] [flex-shrink:0] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)]" value={performanceFilter} onChange={e=>setPerformanceFilter(e.target.value)}>
              <option value="weekly">This Week</option>
            </select>
          </div>
          <div className="h-[148px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={charts.performanceData[performanceFilter]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0faf8" vertical={false}/>
                <XAxis dataKey="day" fontSize={10} tick={{fill:'#5eada8',fontFamily:'DM Sans'}} axisLine={false} tickLine={false}/>
                <YAxis fontSize={10} tick={{fill:'#5eada8',fontFamily:'DM Sans'}} axisLine={false} tickLine={false} domain={[0,100]} width={28}/>
                <Tooltip content={<ChartTooltip/>}/>
                <Line type="monotone" dataKey="efficiency" stroke="#14b8a6" strokeWidth={2.5} name="Efficiency %"
                  dot={{fill:'#14b8a6',strokeWidth:2,r:3,stroke:'#fff'}} activeDot={{r:5,fill:'#009788'}}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tasks + Quick Info */}
      <div className="bottom-grid [display:grid] [grid-template-columns:1fr] [gap:12px] [margin-bottom:14px] min-[768px]:[grid-template-columns:1fr_1fr] min-[768px]:[gap:14px] min-[768px]:[margin-bottom:16px]">
        <div className="tasks-card [background:#fff] [border-radius:18px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:14px] [min-width:0] min-[480px]:[padding:16px] min-[640px]:[padding:18px]">
          <div className="card-hdr [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:10px] [gap:8px]">
            <h3 className="card-title [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:700] [color:#115e59] [margin:0]">Recent Tasks</h3>
            <span className="tasks-badge [font-size:10px] [font-weight:700] [color:#007a6e] [background:#f0fdfa] [border:1px_solid_#99f6e4] [border-radius:20px] [padding:3px_10px] [white-space:nowrap] [flex-shrink:0]">{tasks.completed}/{tasks.assigned} done</span>
          </div>
          <div className="progress-track [width:100%] [height:5px] [background:#f0fdfa] [border-radius:3px] [overflow:hidden] [margin-bottom:12px] [border:1px_solid_#ccfbf1]">
            <div className="progress-fill [height:100%] [border-radius:3px] [background:linear-gradient(90deg,#33ab9f,#009788)] [transition:width_.6s_ease]" style={{width:tasks.completionRate}}/>
          </div>
          {tasks.recentTasks.length > 0 ? tasks.recentTasks.map(task => (
            <div key={task.id} className="task-row [display:flex] [align-items:center] [justify-content:space-between] [padding:8px_0] [border-bottom:1px_solid_#f0fdfa] [gap:8px] last:[border-bottom:none]">
              <div className="task-info [flex:1] [min-width:0]">
                <p className="task-title [font-size:12px] [font-weight:600] [color:#115e59] [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap] [margin-bottom:1px]">{task.title}</p>
                <p className="task-due [font-size:10px] [color:#94a3b8]">Due: {task.dueDate}</p>
              </div>
              <span className={taskCls(task.status)}>{task.status.replace(/-/g,' ')}</span>
            </div>
          )) : (
            <p className="py-3 text-center text-xs font-medium text-slate-400">
              No assigned tasks found.
            </p>
          )}
        </div>

        <div className="info-card [background:#fff] [border-radius:18px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:14px] [min-width:0] min-[480px]:[padding:16px] min-[640px]:[padding:18px]">
          <h3 className="card-title mb-[11px] [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:700] [color:#115e59] [margin:0]">Quick Info</h3>
          {[
            { label:'Leave Balance', value:lb ? `${lb.total - lb.taken} days left` : 'Not available', sub:lb ? `${lb.taken} taken` : 'No leave data', icon:<FiCalendar/> },
            { label:'Work Efficiency', value:perf.efficiency == null ? 'Not available' : `${perf.efficiency}%`, sub:perf.rank, icon:<FiStar/> },
            { label:'Last Salary', value:salary.netSalary == null ? 'Not available' : `₹${salary.netSalary.toLocaleString('en-IN')}`, sub:salary.lastSalaryDate ? `on ${salary.lastSalaryDate}` : 'No salary data', icon:<FiDollarSign/> },
            { label:'Attendance This Month', value:`${att.presentThisMonth} days`, sub:'recorded sessions', icon:<FiActivity/> },
          ].map((item,i) => (
            <div key={i} className="qi-item [display:flex] [align-items:center] [gap:9px] [background:#f0fdfa] [border:1px_solid_#ccfbf1] [border-radius:12px] [padding:9px_11px] [margin-bottom:7px] [transition:all_.15s] last:[margin-bottom:0] hover:[background:#ccfbf1]">
              <div className="qi-icon [width:28px] [height:28px] [border-radius:7px] [background:#fff] [border:1px_solid_#99f6e4] [display:flex] [align-items:center] [justify-content:center] [color:#14b8a6] [font-size:12px] [flex-shrink:0] min-[480px]:[width:30px] min-[480px]:[height:30px]">{item.icon}</div>
              <div className="qi-text [flex:1] [min-width:0]">
                <p className="qi-label [font-size:10px] [color:#94a3b8] [font-weight:500] [margin-bottom:1px]">{item.label}</p>
                <p className="qi-val [font-size:12px] [font-weight:800] [color:#007a6e] [line-height:1.2] [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap]">{item.value}</p>
              </div>
              <span className="qi-sub [font-size:9px] [color:#94a3b8] [flex-shrink:0] [display:none] min-[380px]:[display:block]">{item.sub}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="actions-card [background:#fff] [border-radius:18px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:14px] min-[480px]:[padding:16px] min-[640px]:[padding:18px]">
        <h3 className="card-title [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:700] [color:#115e59] [margin:0]">Quick Actions</h3>
        <div className="actions-grid [display:grid] [grid-template-columns:repeat(4,1fr)] [gap:8px] [margin-top:11px] min-[480px]:[gap:10px] min-[640px]:[gap:12px]">
          {quickActions.map((a,i) => (
            <button key={i} className="action-btn [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [gap:5px] [padding:11px_4px] [background:#f0fdfa] [border:1.5px_solid_#ccfbf1] [border-radius:12px] [cursor:pointer] [transition:all_.2s] [font-family:'DM_Sans',sans-serif] [min-width:0] min-[360px]:[padding:12px_6px] min-[480px]:[padding:14px_8px] min-[480px]:[border-radius:18px] min-[480px]:[gap:6px] hover:[background:#ccfbf1] hover:[border-color:#5eead4] hover:[transform:translateY(-2px)] hover:[box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)]">
              <span className="action-icon [font-size:15px] [display:flex] [align-items:center] [justify-content:center] min-[360px]:[font-size:16px] min-[480px]:[font-size:18px]">{a.icon}</span>
              <span className="action-label [font-size:9px] [font-weight:700] [color:#007a6e] [text-align:center] [line-height:1.2] min-[360px]:[font-size:10px] min-[480px]:[font-size:11px]">{a.label}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};

export default StaffPersonalDashboard;