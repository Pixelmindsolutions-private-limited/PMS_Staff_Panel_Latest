import React, { useState, useEffect } from 'react';
import {
  FiCheckCircle,
  FiClock,
  FiCalendar,
  FiTrendingUp,
  FiAward,
  FiTarget,
  FiPieChart,
  FiBarChart2,
  FiDownload,
  FiZap,
  FiActivity,
  FiStar
} from 'react-icons/fi';

const style = `
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@600;700;800&display=swap");
:root {
    --teal-50:  #f0fdfa;
    --teal-100: #ccfbf1;
    --teal-200: #99f6e4;
    --teal-300: #5eead4;
    --teal-400: #33ab9f;
    --teal-500: #14b8a6;
    --teal-600: #009788;
    --teal-700: #007a6e;
    --teal-800: #115e59;
    --teal-900: #134e4a;
    --slate-50:  #f8fafc;
    --slate-100: #f1f5f9;
    --slate-200: #e2e8f0;
    --slate-300: #cbd5e1;
    --slate-400: #94a3b8;
    --slate-500: #64748b;
    --slate-600: #475569;
    --slate-700: #334155;
    --slate-800: #1e293b;
    --surface: #ffffff;
    --surface-2: #f8fffe;
    --radius-sm: 8px;
    --radius-md: 14px;
    --radius-lg: 20px;
    --radius-xl: 28px;
    --shadow-sm: 0 1px 3px rgba(13,148,136,0.08), 0 1px 2px rgba(13,148,136,0.04);
    --shadow-md: 0 4px 16px rgba(13,148,136,0.10), 0 2px 6px rgba(13,148,136,0.06);
    --shadow-lg: 0 10px 40px rgba(13,148,136,0.14), 0 4px 12px rgba(13,148,136,0.08);
    --shadow-glow: 0 0 0 3px rgba(20,184,166,0.15);
  }
* { box-sizing: border-box; }
.th-root::before {
    content: "";
    position: fixed;
    top: -180px; right: -180px;
    width: 560px; height: 560px;
    background: radial-gradient(circle, rgba(20,184,166,0.09) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
  }
.th-root::after {
    content: "";
    position: fixed;
    bottom: -140px; left: -140px;
    width: 480px; height: 480px;
    background: radial-gradient(circle, rgba(13,148,136,0.07) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
  }
.stat-card::before {
    content: "";
    position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: var(--accent, var(--teal-400));
  }
.insights-card::before {
    content: "";
    position: absolute;
    top: -60px; right: -60px;
    width: 180px; height: 180px;
    background: rgba(255,255,255,0.06);
    border-radius: 50%;
  }
.insights-card::after {
    content: "";
    position: absolute;
    bottom: -40px; left: -40px;
    width: 130px; height: 130px;
    background: rgba(255,255,255,0.04);
    border-radius: 50%;
  }
`;

const taskHistoryData = [
  { id: 1, title: 'Complete Monthly Sales Report', description: 'Prepare and submit the monthly sales performance report', status: 'completed', priority: 'high', dueDate: '2024-01-20', assignedDate: '2024-01-15', completedDate: '2024-01-19', estimatedHours: 8, actualHours: 6.5, assigner: 'Priya Patel', category: 'Reporting', efficiency: 123 },
  { id: 2, title: 'Customer Feedback Analysis', description: 'Analyze recent customer feedback and prepare suggestions', status: 'completed', priority: 'medium', dueDate: '2024-01-24', assignedDate: '2024-01-20', completedDate: '2024-01-23', estimatedHours: 6, actualHours: 5.5, assigner: 'Priya Patel', category: 'Analysis', efficiency: 109 },
  { id: 3, title: 'Social Media Campaign', description: 'Create and schedule social media posts for product launch', status: 'completed', priority: 'medium', dueDate: '2024-01-28', assignedDate: '2024-01-22', completedDate: '2024-01-26', estimatedHours: 10, actualHours: 8, assigner: 'Neha Singh', category: 'Marketing', efficiency: 125 },
  { id: 4, title: 'Vendor Contract Review', description: 'Review and finalize contracts with new vendors', status: 'completed', priority: 'high', dueDate: '2024-01-19', assignedDate: '2024-01-12', completedDate: '2024-01-18', estimatedHours: 7, actualHours: 9, assigner: 'Arjun Mehta', category: 'Legal', efficiency: 78 },
  { id: 5, title: 'Team Training Documentation', description: 'Prepare training materials for new team members', status: 'completed', priority: 'low', dueDate: '2024-01-30', assignedDate: '2024-01-25', completedDate: '2024-01-28', estimatedHours: 5, actualHours: 4, assigner: 'Anjali Sharma', category: 'Training', efficiency: 125 },
  { id: 6, title: 'Website Performance Audit', description: 'Conduct performance audit and optimization', status: 'completed', priority: 'high', dueDate: '2024-01-22', assignedDate: '2024-01-18', completedDate: '2024-01-21', estimatedHours: 12, actualHours: 10, assigner: 'Rajesh Kumar', category: 'Technical', efficiency: 120 },
  { id: 7, title: 'Client Proposal Draft', description: 'Draft proposal for new client acquisition', status: 'completed', priority: 'medium', dueDate: '2024-01-25', assignedDate: '2024-01-20', completedDate: '2024-01-24', estimatedHours: 8, actualHours: 9.5, assigner: 'Meera Joshi', category: 'Sales', efficiency: 84 },
  { id: 8, title: 'Budget Review Meeting', description: 'Quarterly budget review and planning session', status: 'completed', priority: 'high', dueDate: '2024-01-31', assignedDate: '2024-01-28', completedDate: '2024-01-30', estimatedHours: 6, actualHours: 5, assigner: 'Amit Verma', category: 'Finance', efficiency: 120 },
];

const productivityTrend = [
  { week: 'Week 1', productivity: 85 },
  { week: 'Week 2', productivity: 92 },
  { week: 'Week 3', productivity: 78 },
  { week: 'Week 4', productivity: 100 },
  { week: 'Current', productivity: 105 },
];

const efficiencyDist = [
  { label: 'Excellent (110%+)', pct: 45, trackBg: '#d1fae5', fillBg: '#10b981' },
  { label: 'Good (90–109%)',    pct: 35, trackBg: '#fef9c3', fillBg: '#f59e0b' },
  { label: 'Needs Improvement',pct: 20, trackBg: '#fee2e2', fillBg: '#ef4444' },
];

const getEffInfo = eff => {
  if (eff >= 110) return { text: 'Excellent',         cls: 'bg:#dcfce7;color:#166534;', iconBg: '#dcfce7', iconColor: '#16a34a' };
  if (eff >= 90)  return { text: 'Good',              cls: 'bg:#fef9c3;color:#854d0e;', iconBg: '#fef9c3', iconColor: '#b45309' };
  return              { text: 'Needs Improvement', cls: 'bg:#fee2e2;color:#991b1b;', iconBg: '#fee2e2', iconColor: '#dc2626' };
};

const weekFillColor = p => p >= 100 ? 'var(--teal-500)' : p >= 80 ? '#f59e0b' : '#ef4444';

const TaskHistory = () => {
  const [timeRange, setTimeRange] = useState('month');
  const [stats, setStats] = useState({});

  useEffect(() => {
    const total = taskHistoryData.length;
    const avgEff = Math.round(taskHistoryData.reduce((a, t) => a + t.efficiency, 0) / total);
    const avgDays = Math.round(taskHistoryData.reduce((a, t) => {
      return a + (new Date(t.completedDate) - new Date(t.assignedDate)) / 86400000;
    }, 0) / total * 10) / 10;
    const onTime = taskHistoryData.filter(t => new Date(t.completedDate) <= new Date(t.dueDate)).length;
    const prodScore = Math.round(taskHistoryData.reduce((a, t) => a + Math.min(t.efficiency, 150), 0) / total);
    setStats({ total, avgEff, avgDays, onTimeRate: Math.round((onTime / total) * 100), prodScore });
  }, [timeRange]);

  const statCards = [
    {
      label: 'Productivity Score', value: stats.prodScore || 0, sub: 'Overall efficiency',
      accent: 'var(--teal-400)', iconBg: 'var(--teal-50)', iconColor: 'var(--teal-600)', icon: <FiAward />,
      labelColor: 'var(--teal-600)', valueColor: 'var(--teal-800)', subColor: 'var(--teal-500)',
      bar: true, barFill: stats.prodScore || 0,
    },
    {
      label: 'Tasks Completed', value: stats.total || 0, sub: 'Total completed',
      accent: '#06b6d4', iconBg: '#ecfeff', iconColor: '#009788', icon: <FiCheckCircle />,
      labelColor: '#009788', valueColor: '#164e63', subColor: '#0891b2',
    },
    {
      label: 'Avg. Completion', value: `${stats.avgDays || 0}d`, sub: 'Days per task',
      accent: '#a78bfa', iconBg: '#f5f3ff', iconColor: '#7c3aed', icon: <FiClock />,
      labelColor: '#7c3aed', valueColor: '#4c1d95', subColor: '#6d28d9',
    },
    {
      label: 'On-Time Delivery', value: `${stats.onTimeRate || 0}%`, sub: 'Meeting deadlines',
      accent: '#fb923c', iconBg: '#fff7ed', iconColor: '#c2410c', icon: <FiTarget />,
      labelColor: '#c2410c', valueColor: '#7c2d12', subColor: '#ea580c',
    },
  ];

  const recentCompletions = [...taskHistoryData]
    .sort((a, b) => new Date(b.completedDate) - new Date(a.completedDate))
    .slice(0, 6);

  return (
    <div className="th-root [font-family:'DM_Sans',_sans-serif] [min-height:100vh] [background:linear-gradient(135deg,_#f0fdfa_0%,_#e6faf7_40%,_#f0fdf9_70%,_#ecfdf5_100%)] [position:relative] [overflow-x:hidden]">
      <style>{style}</style>
      <div className="th-inner [position:relative] [z-index:1] [max-width:1280px] [margin:0_auto] [padding:24px_16px_56px] min-[640px]:[padding:32px_24px_56px] min-[1024px]:[padding:40px_40px_72px]">

        {/* ── Header ── */}
        <div className="th-header [display:flex] [flex-direction:column] [gap:16px] [margin-bottom:36px] min-[640px]:[flex-direction:row] min-[640px]:[align-items:flex-start] min-[640px]:[justify-content:space-between]">
          <div>
            <h1 className="th-title [font-family:'Syne',_sans-serif] [font-size:clamp(22px,_4vw,_32px)] [font-weight:800] [color:#115e59] [letter-spacing:-0.5px] [line-height:1.1] [display:flex] [align-items:center] [gap:12px] [margin:0_0_6px_0]">
              <span className="th-title-icon [width:40px] [height:40px] [background:linear-gradient(135deg,_#33ab9f,_#009788)] [border-radius:12px] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:18px] [flex-shrink:0] [box-shadow:0_4px_14px_rgba(13,148,136,0.3)]"><FiTrendingUp /></span>
              Task History & Analytics
            </h1>
            <p className="th-subtitle [font-size:14px] [color:#64748b] [margin:0]">Track your productivity and completion patterns over time</p>
          </div>
          <div className="header-actions [display:flex] [gap:10px] [flex-wrap:wrap]">
            <select className="select-filter [padding:10px_32px_10px_14px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',_sans-serif] [font-size:13px] [font-weight:500] [color:#475569] [background:#f8fffe] [outline:none] [cursor:pointer] [transition:all_0.2s_ease] [appearance:none] [-webkit-appearance:none] [background-image:url('data:image/svg+xml,%3Csvg_xmlns='http://www.w3.org/2000/svg'_width='12'_height='12'_viewBox='0_0_24_24'_fill='none'_stroke='%230d9488'_stroke-width='2'%3E%3Cpath_d='M6_9l6_6_6-6'/%3E%3C/svg%3E')] [background-repeat:no-repeat] [background-position:right_10px_center] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.15)]" value={timeRange} onChange={e => setTimeRange(e.target.value)}>
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
              <option value="quarter">Last 3 Months</option>
              <option value="year">Last Year</option>
              <option value="all">All Time</option>
            </select>
            <button className="btn-export [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,_#14b8a6,_#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:10px_20px] [font-family:'DM_Sans',_sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_0.2s_ease] [box-shadow:0_4px_14px_rgba(13,148,136,0.28)] [white-space:nowrap] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,0.38)] hover:[background:linear-gradient(135deg,_#33ab9f,_#14b8a6)]" onClick={() => alert('Exported!')}>
              <FiDownload className="text-sm" /> Export Report
            </button>
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="stats-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:12px] [margin-bottom:28px] min-[768px]:[grid-template-columns:repeat(4,_1fr)] min-[768px]:[gap:16px]">
          {statCards.map((s, i) => (
            <div key={i} className="stat-card [background:#ffffff] [border-radius:20px] [padding:20px_18px] [border:1px_solid_rgba(20,184,166,0.12)] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),_0_2px_6px_rgba(13,148,136,0.06)] [position:relative] [overflow:hidden] [transition:transform_0.2s_ease,_box-shadow_0.2s_ease] hover:[transform:translateY(-3px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,0.14),_0_4px_12px_rgba(13,148,136,0.08)]" style={{ '--accent': s.accent }}>
              <div className="stat-card-top [display:flex] [align-items:flex-start] [justify-content:space-between]">
                <div>
                  <div className="stat-label [font-size:12px] [font-weight:600] [margin-bottom:4px] [color:#009788]" style={{ color: s.labelColor }}>{s.label}</div>
                  <div className="stat-value [font-family:'Syne',_sans-serif] [font-size:clamp(24px,_3.5vw,_30px)] [font-weight:800] [line-height:1] [margin:6px_0_2px] [color:#115e59]" style={{ color: s.valueColor }}>{s.value}</div>
                  <div className="stat-sub [font-size:11px] [color:#14b8a6]" style={{ color: s.subColor }}>{s.sub}</div>
                </div>
                <div className="stat-card-icon [width:40px] [height:40px] [border-radius:10px] [display:flex] [align-items:center] [justify-content:center] [font-size:17px] [flex-shrink:0] [background:#f0fdfa] [color:#009788]" style={{ background: s.iconBg, color: s.iconColor }}>
                  {s.icon}
                </div>
              </div>
              {s.bar && (
                <div className="stat-bar-track [width:100%] [height:5px] [border-radius:3px] [margin-top:12px] [background:#ccfbf1] [overflow:hidden]" style={{ '--track': 'var(--teal-100)' }}>
                  <div className="stat-bar-fill [height:100%] [border-radius:3px] [transition:width_0.8s_ease] [background:#33ab9f]" style={{ width: `${Math.min(s.barFill, 100)}%`, '--fill': s.accent }} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── Main Grid ── */}
        <div className="main-grid [display:grid] [grid-template-columns:1fr] [gap:20px] min-[1024px]:[grid-template-columns:2fr_1fr] min-[1024px]:[gap:24px]">

          {/* Recent Completions */}
          <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [overflow:hidden] [padding:24px] min-[640px]:[padding:28px_30px]">
            <div className="card-header [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:20px]">
              <h2 className="card-title [font-family:'Syne',_sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0]">
                <span className="card-title-icon [width:28px] [height:28px] [background:linear-gradient(135deg,_#ccfbf1,_#99f6e4)] [border-radius:7px] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:13px]"><FiCheckCircle /></span>
                Recently Completed Tasks
              </h2>
              <span className="card-badge [font-size:11px] [font-weight:600] [background:#f0fdfa] [color:#007a6e] [border:1px_solid_#99f6e4] [padding:3px_10px] [border-radius:20px]">{recentCompletions.length} tasks</span>
            </div>
            <div className="completion-list [display:flex] [flex-direction:column] [gap:10px]">
              {recentCompletions.map(task => {
                const eff = getEffInfo(task.efficiency);
                return (
                  <div key={task.id} className="completion-item [display:flex] [flex-direction:column] [gap:10px] [padding:14px_16px] [border-radius:14px] [background:#f0fdfa] [border:1px_solid_#ccfbf1] [transition:all_0.2s_ease] [cursor:default] min-[540px]:[flex-direction:row] min-[540px]:[align-items:center] min-[540px]:[justify-content:space-between] hover:[background:#ccfbf1] hover:[border-color:#99f6e4]">
                    <div className="completion-left [display:flex] [align-items:flex-start] [gap:12px] [flex:1] [min-width:0]">
                      <div
                        className="completion-icon-wrap [width:34px] [height:34px] [border-radius:9px] [display:flex] [align-items:center] [justify-content:center] [font-size:15px] [flex-shrink:0]"
                        style={{ background: eff.iconBg, color: eff.iconColor }}
                      >
                        <FiCheckCircle />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="completion-title [font-size:14px] [font-weight:600] [color:#1e293b] [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap]">{task.title}</div>
                        <div className="completion-desc [font-size:12px] [color:#64748b] [margin-top:2px] [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap]">{task.description}</div>
                        <div className="completion-meta [display:flex] [align-items:center] [gap:12px] [margin-top:6px] [flex-wrap:wrap]">
                          <span className="completion-meta-item [display:flex] [align-items:center] [gap:4px] [font-size:11px] [color:#64748b]">
                            <FiCalendar className="text-[11px]" />
                            {new Date(task.completedDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                          </span>
                          <span className="completion-meta-item [display:flex] [align-items:center] [gap:4px] [font-size:11px] [color:#64748b]" style={{
                            background: 'var(--teal-50)', color: 'var(--teal-700)',
                            border: '1px solid var(--teal-200)', borderRadius: 6,
                            padding: '1px 7px', fontWeight: 600, fontSize: 10
                          }}>
                            {task.category}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="completion-right [display:flex] [flex-direction:column] [align-items:flex-start] [gap:4px] [flex-shrink:0] min-[540px]:[align-items:flex-end]">
                      <span
                        className="efficiency-badge [padding:4px_12px] [border-radius:20px] [font-size:11px] [font-weight:700] [white-space:nowrap]"
                        style={{ background: eff.iconBg, color: eff.iconColor, border: `1px solid ${eff.iconBg}` }}
                      >
                        {task.efficiency}% — {eff.text}
                      </span>
                      <span className="time-label [font-size:11px] [color:#64748b]">{task.actualHours}h / {task.estimatedHours}h est.</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Side column */}
          <div className="side-stack [display:flex] [flex-direction:column] [gap:20px]">

            {/* Weekly Productivity */}
            <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [overflow:hidden] [padding:24px] min-[640px]:[padding:28px_30px]">
              <div className="card-header mb-[16px] [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:20px]">
                <h3 className="card-title [font-family:'Syne',_sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0]">
                  <span className="card-title-icon [width:28px] [height:28px] [background:linear-gradient(135deg,_#ccfbf1,_#99f6e4)] [border-radius:7px] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:13px]"><FiBarChart2 /></span>
                  Weekly Productivity
                </h3>
              </div>
              {productivityTrend.map((w, i) => (
                <div key={i} className="week-row [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:12px] last:[margin-bottom:0]">
                  <span className="week-name [font-size:13px] [color:#475569] [min-width:70px]">{w.week}</span>
                  <div className="week-bar-wrap [display:flex] [align-items:center] [gap:8px] [flex:1]">
                    <div className="week-track [flex:1] [height:7px] [background:#ccfbf1] [border-radius:4px] [overflow:hidden]">
                      <div
                        className="week-fill [height:100%] [border-radius:4px] [transition:width_0.6s_ease]"
                        style={{ width: `${Math.min(w.productivity, 100)}%`, background: weekFillColor(w.productivity) }}
                      />
                    </div>
                    <span className="week-pct [font-size:12px] [font-weight:700] [color:#007a6e] [width:36px] [text-align:right]" style={{ color: weekFillColor(w.productivity) }}>{w.productivity}%</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Efficiency Distribution */}
            <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [overflow:hidden] [padding:24px] min-[640px]:[padding:28px_30px]">
              <div className="card-header mb-[16px] [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:20px]">
                <h3 className="card-title [font-family:'Syne',_sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0]">
                  <span className="card-title-icon [width:28px] [height:28px] [background:linear-gradient(135deg,_#ccfbf1,_#99f6e4)] [border-radius:7px] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:13px]"><FiPieChart /></span>
                  Efficiency Distribution
                </h3>
              </div>
              {efficiencyDist.map((e, i) => (
                <div key={i} className="eff-row [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:12px] last:[margin-bottom:0]">
                  <span className="eff-label [font-size:12px] [color:#475569] [flex:1]">{e.label}</span>
                  <div className="eff-bar-wrap [display:flex] [align-items:center] [gap:8px]">
                    <div className="eff-track [width:70px] [height:8px] [border-radius:4px] [overflow:hidden] min-[480px]:[width:90px]" style={{ background: e.trackBg }}>
                      <div className="eff-fill [height:100%] [border-radius:4px] [transition:width_0.5s_ease]" style={{ width: `${e.pct}%`, background: e.fillBg }} />
                    </div>
                    <span className="eff-pct [font-size:12px] [font-weight:700] [width:32px] [text-align:right]" style={{ color: e.fillBg }}>{e.pct}%</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Performance Insights */}
            <div className="insights-card [border-radius:20px] [background:linear-gradient(135deg,_#0d9488_0%,_#115e59_100%)] [padding:24px] [position:relative] [overflow:hidden] [box-shadow:0_8px_32px_rgba(13,148,136,0.35)]">
              <h3 className="insights-title [font-family:'Syne',_sans-serif] [font-size:15px] [font-weight:700] [color:#fff] [margin:0_0_16px_0] [display:flex] [align-items:center] [gap:8px] [position:relative] [z-index:1]">
                <FiStar className="text-[#fde68a] text-base" />
                Performance Insights
              </h3>
              <div className="insights-list [display:flex] [flex-direction:column] [gap:11px] [position:relative] [z-index:1]">
                {[
                  { icon: <FiActivity className="insight-green [color:#6ee7b7]" />, text: "You're 23% more productive than last month" },
                  { icon: <FiCheckCircle className="insight-green [color:#6ee7b7]" />, text: 'Best task: Social Media Campaign at 125% efficiency' },
                  { icon: <FiClock className="insight-yellow [color:#fde68a]" />, text: 'Avg. completion time improved by 2 days' },
                  { icon: <FiTarget className="insight-blue [color:#a5f3fc]" />, text: '92% of tasks completed before deadline' },
                ].map((ins, i) => (
                  <div key={i} className="insight-item [display:flex] [align-items:flex-start] [gap:10px] [font-size:13px] [color:rgba(255,255,255,0.9)] [line-height:1.4]">
                    <span className="insight-icon [flex-shrink:0] [margin-top:1px] [font-size:14px]">{ins.icon}</span>
                    <span>{ins.text}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskHistory;