import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from "recharts";
import { FiDownload, FiCalendar, FiClock, FiBarChart2, FiActivity, FiCoffee } from "react-icons/fi";

const monthlyData = {
  "2024-01":{
    month:"January 2024",
    summary:{ workingDays:22, presentDays:20, absentDays:1, halfDays:1, totalHours:176.5, avgEfficiency:92 },
    performance:{ attendanceRate:91, punctuality:88, productivity:92, consistency:90 },
    breaks:{ totalBreaks:42, teaBreaks:28, lunchBreaks:14, avgBreakTime:"32 mins" },
    trends:[
      {week:"Week 1",hours:42.5,efficiency:92},{week:"Week 2",hours:38.5,efficiency:90},
      {week:"Week 3",hours:43.0,efficiency:94},{week:"Week 4",hours:38.5,efficiency:91},
    ],
    dailyData:[
      {date:"2024-01-01",status:"holiday"},{date:"2024-01-02",status:"present"},{date:"2024-01-03",status:"present"},
      {date:"2024-01-04",status:"present"},{date:"2024-01-05",status:"present"},{date:"2024-01-06",status:"weekend"},
      {date:"2024-01-07",status:"weekend"},{date:"2024-01-08",status:"present"},{date:"2024-01-09",status:"present"},
      {date:"2024-01-10",status:"half-day"},{date:"2024-01-11",status:"present"},{date:"2024-01-12",status:"present"},
      {date:"2024-01-13",status:"weekend"},{date:"2024-01-14",status:"weekend"},{date:"2024-01-15",status:"present"},
      {date:"2024-01-16",status:"present"},{date:"2024-01-17",status:"present"},{date:"2024-01-18",status:"present"},
      {date:"2024-01-19",status:"present"},{date:"2024-01-20",status:"weekend"},{date:"2024-01-21",status:"weekend"},
      {date:"2024-01-22",status:"absent"},{date:"2024-01-23",status:"present"},{date:"2024-01-24",status:"present"},
      {date:"2024-01-25",status:"present"},{date:"2024-01-26",status:"present"},{date:"2024-01-27",status:"weekend"},
      {date:"2024-01-28",status:"weekend"},{date:"2024-01-29",status:"present"},{date:"2024-01-30",status:"present"},
      {date:"2024-01-31",status:"present"},
    ],
  },
};

const statusColors = {
  present: "bg-teal-500", absent: "bg-red-500", "half-day": "bg-amber-500",
  weekend: "bg-slate-200", holiday: "bg-violet-500",
};
const summaryBorders = ["border-t-teal-400", "border-t-red-500", "border-t-cyan-500", "border-t-violet-500", "border-t-amber-500"];
const metricWidths = ["w-[0%]", "w-[1%]", "w-[2%]", "w-[3%]", "w-[4%]", "w-[5%]", "w-[6%]", "w-[7%]", "w-[8%]", "w-[9%]", "w-[10%]", "w-[11%]", "w-[12%]", "w-[13%]", "w-[14%]", "w-[15%]", "w-[16%]", "w-[17%]", "w-[18%]", "w-[19%]", "w-[20%]", "w-[21%]", "w-[22%]", "w-[23%]", "w-[24%]", "w-[25%]", "w-[26%]", "w-[27%]", "w-[28%]", "w-[29%]", "w-[30%]", "w-[31%]", "w-[32%]", "w-[33%]", "w-[34%]", "w-[35%]", "w-[36%]", "w-[37%]", "w-[38%]", "w-[39%]", "w-[40%]", "w-[41%]", "w-[42%]", "w-[43%]", "w-[44%]", "w-[45%]", "w-[46%]", "w-[47%]", "w-[48%]", "w-[49%]", "w-[50%]", "w-[51%]", "w-[52%]", "w-[53%]", "w-[54%]", "w-[55%]", "w-[56%]", "w-[57%]", "w-[58%]", "w-[59%]", "w-[60%]", "w-[61%]", "w-[62%]", "w-[63%]", "w-[64%]", "w-[65%]", "w-[66%]", "w-[67%]", "w-[68%]", "w-[69%]", "w-[70%]", "w-[71%]", "w-[72%]", "w-[73%]", "w-[74%]", "w-[75%]", "w-[76%]", "w-[77%]", "w-[78%]", "w-[79%]", "w-[80%]", "w-[81%]", "w-[82%]", "w-[83%]", "w-[84%]", "w-[85%]", "w-[86%]", "w-[87%]", "w-[88%]", "w-[89%]", "w-[90%]", "w-[91%]", "w-[92%]", "w-[93%]", "w-[94%]", "w-[95%]", "w-[96%]", "w-[97%]", "w-[98%]", "w-[99%]", "w-[100%]"];
const cardClass = "rounded-2xl border border-teal-100 bg-white p-4 shadow-[0_4px_16px_rgba(13,148,136,0.10)] sm:p-5";

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return <div className="rounded-xl border border-teal-200 bg-white px-3 py-2 text-xs text-teal-800 shadow-lg">
    <p className="mb-1 font-bold">{label}</p>
    {payload.map((item, index) => <p key={index}>{item.name}: <strong className={index === 0 ? "text-teal-600" : "text-cyan-600"}>{item.value}</strong></p>)}
  </div>;
};

export default function MonthlyReport() {
  const [selectedMonth, setSelectedMonth] = useState("2024-01");
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => { setReportData(monthlyData[selectedMonth]); setLoading(false); }, 700);
    return () => clearTimeout(timeout);
  }, [selectedMonth]);

  if (loading) return <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-gradient-to-br from-teal-50 to-emerald-50">
    <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-teal-100 border-t-teal-600" />
    <p className="text-sm font-semibold text-teal-700">Loading report…</p>
  </div>;

  const { summary: s, performance: p, breaks: b, trends, dailyData, month } = reportData;
  const summaryCards = [
    { label: "Present Days", val: s.presentDays },
    { label: "Absent Days", val: s.absentDays },
    { label: "Total Hours", val: `${s.totalHours}h` },
    { label: "Avg Efficiency", val: `${s.avgEfficiency}%` },
    { label: "Total Breaks", val: b.totalBreaks },
  ];
  const perfMetrics = [
    { label: "Attendance Rate", val: p.attendanceRate },
    { label: "Punctuality", val: p.punctuality },
    { label: "Productivity", val: p.productivity },
    { label: "Consistency", val: p.consistency },
  ];
  const legend = [
    { status: "present", label: "Present" }, { status: "absent", label: "Absent" },
    { status: "half-day", label: "Half Day" }, { status: "weekend", label: "Weekend" },
    { status: "holiday", label: "Holiday" },
  ];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return <main className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-teal-50 via-emerald-50 to-teal-50 px-4 pb-16 pt-6 text-slate-800 sm:px-6 sm:pt-8 lg:mx-auto lg:max-w-7xl lg:px-10 lg:pt-9">
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight text-teal-900 sm:text-2xl">Monthly Attendance Report</h1>
        <p className="mt-1 text-xs text-slate-500">Performance overview for {month}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <select className="cursor-pointer rounded-lg border border-teal-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100" value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
          <option value="2024-01">January 2024</option>
        </select>
        <button className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"><FiDownload />Export PDF</button>
      </div>
    </header>

    <section className="mb-5 grid grid-cols-2 gap-3 min-[480px]:grid-cols-3 lg:grid-cols-5" aria-label="Monthly summary">
      {summaryCards.map((item, index) => <div key={item.label} className={`${cardClass} border-t-[3px] ${summaryBorders[index]} transition hover:-translate-y-0.5 hover:shadow-lg`}>
        <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">{item.label}</div>
        <div className="text-2xl font-extrabold text-teal-900">{item.val}</div>
      </div>)}
    </section>

    <section className="mb-5 grid gap-4 md:grid-cols-2" aria-label="Charts and performance">
      <div className={`${cardClass} min-w-0 overflow-hidden`}>
        <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-teal-900"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-100 text-teal-700"><FiActivity /></span>Weekly Trend</h2>
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trends}>
              <CartesianGrid stroke="#e0faf8" vertical={false} />
              <XAxis dataKey="week" fontSize={10} tick={{ fill: "#5eada8" }} axisLine={false} tickLine={false} />
              <YAxis fontSize={10} tick={{ fill: "#5eada8" }} axisLine={false} tickLine={false} width={28} />
              <Tooltip content={<ChartTooltip />} />
              <Legend />
              <Line dataKey="hours" name="Hours" stroke="#009788" strokeWidth={2.5} dot={{ r: 4, fill: "#009788", stroke: "#fff", strokeWidth: 2 }} activeDot={{ r: 6 }} />
              <Line dataKey="efficiency" name="Efficiency" stroke="#06b6d4" strokeWidth={2.5} dot={{ r: 4, fill: "#06b6d4", stroke: "#fff", strokeWidth: 2 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className={`${cardClass} min-w-0`}>
        <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-teal-900"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-100 text-teal-700"><FiBarChart2 /></span>Performance Breakdown</h2>
        <div className="grid grid-cols-2 gap-3">
          {perfMetrics.map(metric => <div key={metric.label} className="rounded-xl border border-teal-100 bg-teal-50 p-3 text-center transition hover:bg-teal-100">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">{metric.label}</p>
            <p className="text-xl font-extrabold text-teal-800">{metric.val}%</p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-teal-100"><div className={`h-full rounded-full bg-gradient-to-r from-teal-400 to-teal-700 transition-all duration-500 ${metricWidths[Math.max(0, Math.min(100, Math.round(metric.val)))]}`} /></div>
          </div>)}
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-teal-800">
          <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-3 py-1"><FiCoffee className="text-amber-600" />Tea Breaks: {b.teaBreaks}</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-3 py-1">☀️ Lunch Breaks: {b.lunchBreaks}</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-3 py-1"><FiClock className="text-teal-600" />Avg: {b.avgBreakTime}</span>
        </div>
      </div>
    </section>

    <section className={cardClass} aria-label="Attendance heatmap">
      <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-teal-900"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-100 text-teal-700"><FiCalendar /></span>Attendance Heatmap — {month}</h2>
      <div className="overflow-x-auto pb-1"><div className="min-w-[220px]">
        <div className="mb-1 grid grid-cols-7 gap-1">{days.map(day => <div key={day} className="text-center text-[10px] font-semibold uppercase text-slate-400">{day}</div>)}</div>
        <div className="grid grid-cols-7 gap-1">{dailyData.map(day => <div key={day.date} className={`aspect-square cursor-default rounded transition-transform hover:scale-110 ${statusColors[day.status] || "bg-slate-200"}`} title={`${day.date} · ${day.status}`} />)}</div>
      </div></div>
      <div className="mt-4 flex flex-wrap gap-3">{legend.map(item => <div key={item.status} className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500"><span className={`h-2.5 w-2.5 rounded-sm ${statusColors[item.status]}`} />{item.label}</div>)}</div>
    </section>
  </main>;
}
