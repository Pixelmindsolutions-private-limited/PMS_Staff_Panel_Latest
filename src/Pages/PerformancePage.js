import React, { useState, useEffect } from 'react';
import {
  FiTrendingUp,
  FiAward,
  FiTarget,
  FiBarChart2,
  FiPieChart,
  FiCalendar,
  FiClock,
  FiUser,
  FiCheckCircle,
  FiStar,
  FiActivity,
  FiDownload,
  FiArrowUp,
  FiArrowDown,
  FiEye,
  FiZap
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
    --shadow-sm: 0 1px 3px rgba(13,148,136,0.08);
    --shadow-md: 0 4px 16px rgba(13,148,136,0.10), 0 2px 6px rgba(13,148,136,0.06);
    --shadow-lg: 0 10px 40px rgba(13,148,136,0.14), 0 4px 12px rgba(13,148,136,0.08);
    --shadow-glow: 0 0 0 3px rgba(20,184,166,0.15);
  }
* { box-sizing: border-box; }
.pp-root::before {
    content: "";
    position: fixed; top: -200px; right: -200px;
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(20,184,166,0.09) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
  }
.pp-root::after {
    content: "";
    position: fixed; bottom: -150px; left: -150px;
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(13,148,136,0.07) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
  }
.stat-card::before {
    content: "";
    position: absolute; top: 0; left: 0; bottom: 0; width: 4px;
    background: var(--accent, var(--teal-400));
    border-radius: 0 2px 2px 0;
  }
.ach-card::before {
    content: "";
    position: absolute; top: -20px; right: -20px;
    width: 70px; height: 70px;
    background: rgba(251,191,36,0.1); border-radius: 50%;
  }
.insight-panel::before {
    content: "";
    position: absolute; top: -50px; right: -50px;
    width: 160px; height: 160px;
    background: rgba(255,255,255,0.07); border-radius: 50%;
  }
.insight-panel::after {
    content: "";
    position: absolute; bottom: -40px; left: -40px;
    width: 120px; height: 120px;
    background: rgba(255,255,255,0.04); border-radius: 50%;
  }
`;

const performanceData = {
  overallScore: 87,
  tasksCompleted: 156,
  avgCompletionTime: 2.3,
  onTimeRate: 94,
  efficiency: 112,
  productivityTrend: [
    { month: 'Jan', score: 78 },
    { month: 'Feb', score: 82 },
    { month: 'Mar', score: 85 },
    { month: 'Apr', score: 87 },
    { month: 'May', score: 90 },
    { month: 'Jun', score: 87 },
  ],
  taskBreakdown: [
    { type: 'Completed',   count: 156, dot: '#22c55e', fill: '#22c55e' },
    { type: 'In Progress', count: 12,  dot: '#06b6d4', fill: '#06b6d4' },
    { type: 'Pending',     count: 8,   dot: '#f59e0b', fill: '#f59e0b' },
    { type: 'Overdue',     count: 3,   dot: '#ef4444', fill: '#ef4444' },
  ],
  priorityPerformance: [
    { priority: 'High',   rate: 94, color: '#ef4444' },
    { priority: 'Medium', rate: 95, color: '#f59e0b' },
    { priority: 'Low',    rate: 87, color: 'var(--teal-500)' },
  ],
  achievements: [
    { id: 1, title: 'Early Bird',       description: 'Completed 10+ tasks before deadline',       icon: '🏆', date: '2024-06-15', points: 50  },
    { id: 2, title: 'Efficiency Master',description: 'Maintained 120%+ efficiency for 2 weeks',  icon: '⚡', date: '2024-06-10', points: 75  },
    { id: 3, title: 'Task Champion',    description: 'Completed 50 tasks in a month',             icon: '🎯', date: '2024-06-05', points: 100 },
    { id: 4, title: 'Quality Star',     description: 'Zero revisions needed for 20 tasks',        icon: '⭐', date: '2024-05-28', points: 60  },
  ],
  teamStats: [
    { name: 'You',          score: 87, tasks: 156, efficiency: 112, trend: 'up'   },
    { name: 'Alex Chen',    score: 82, tasks: 142, efficiency: 105, trend: 'up'   },
    { name: 'Priya Sharma', score: 79, tasks: 138, efficiency: 98,  trend: 'down' },
    { name: 'Mike Johnson', score: 85, tasks: 148, efficiency: 108, trend: 'up'   },
    { name: 'Sarah Wilson', score: 91, tasks: 162, efficiency: 118, trend: 'up'   },
  ],
  weeklyPerformance: [
    { day: 'Mon', productivity: 85, tasks: 8  },
    { day: 'Tue', productivity: 92, tasks: 10 },
    { day: 'Wed', productivity: 88, tasks: 9  },
    { day: 'Thu', productivity: 95, tasks: 11 },
    { day: 'Fri', productivity: 82, tasks: 7  },
    { day: 'Sat', productivity: 65, tasks: 4  },
    { day: 'Sun', productivity: 45, tasks: 2  },
  ],
};

const weeklyFillColor = p => p >= 90 ? 'var(--teal-500)' : p >= 70 ? '#f59e0b' : '#ef4444';

const PerformancePage = () => {
  const [timeRange, setTimeRange] = useState('month');
  const totalTasks = performanceData.taskBreakdown.reduce((s, i) => s + i.count, 0);

  const statCards = [
    {
      label: 'Overall Score', value: `${performanceData.overallScore}/100`, sub: 'Performance rating',
      accent: 'var(--teal-400)', iconBg: 'var(--teal-50)', iconColor: 'var(--teal-600)',
      labelColor: 'var(--teal-600)', valueColor: 'var(--teal-800)', subColor: 'var(--teal-500)',
      icon: <FiAward />,
      bar: true, barPct: performanceData.overallScore, barFill: 'var(--teal-500)', barTrack: 'var(--teal-100)',
      trend: '+5 pts this month', trendColor: '#16a34a',
    },
    {
      label: 'Tasks Completed', value: performanceData.tasksCompleted, sub: 'Total completed',
      accent: '#22c55e', iconBg: '#f0fdf4', iconColor: '#16a34a',
      labelColor: '#16a34a', valueColor: '#14532d', subColor: '#15803d',
      icon: <FiCheckCircle />,
      trend: '+12% from last month', trendColor: '#16a34a',
    },
    {
      label: 'Avg. Completion', value: `${performanceData.avgCompletionTime}d`, sub: 'Per task',
      accent: '#a78bfa', iconBg: '#f5f3ff', iconColor: '#7c3aed',
      labelColor: '#7c3aed', valueColor: '#4c1d95', subColor: '#6d28d9',
      icon: <FiClock />,
      trend: '−0.5 days improvement', trendColor: '#16a34a',
    },
    {
      label: 'Efficiency', value: `${performanceData.efficiency}%`, sub: 'Vs estimated',
      accent: '#fb923c', iconBg: '#fff7ed', iconColor: '#c2410c',
      labelColor: '#c2410c', valueColor: '#7c2d12', subColor: '#ea580c',
      icon: <FiTarget />,
      trend: '+8% better than target', trendColor: '#16a34a',
    },
  ];

  return (
    <div className="pp-root [font-family:'DM_Sans',_sans-serif] [min-height:100vh] [background:linear-gradient(135deg,_#f0fdfa_0%,_#e6faf7_40%,_#f0fdf9_70%,_#ecfdf5_100%)] [position:relative] [overflow-x:hidden]">
      <style>{style}</style>
      <div className="pp-inner [position:relative] [z-index:1] [max-width:1280px] [margin:0_auto] [padding:24px_16px_64px] min-[640px]:[padding:32px_24px_64px] min-[1024px]:[padding:40px_40px_80px]">

        {/* Header */}
        <div className="pp-header [display:flex] [flex-direction:column] [gap:16px] [margin-bottom:36px] min-[640px]:[flex-direction:row] min-[640px]:[align-items:flex-start] min-[640px]:[justify-content:space-between]">
          <div>
            <h1 className="pp-title [font-family:'Syne',_sans-serif] [font-size:clamp(22px,_4vw,_32px)] [font-weight:800] [color:#115e59] [letter-spacing:-0.5px] [line-height:1.1] [display:flex] [align-items:center] [gap:12px] [margin:0_0_6px_0]">
              <span className="pp-title-icon [width:42px] [height:42px] [background:linear-gradient(135deg,_#33ab9f,_#009788)] [border-radius:12px] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:19px] [flex-shrink:0] [box-shadow:0_4px_14px_rgba(13,148,136,0.3)]"><FiActivity /></span>
              Performance Analytics
            </h1>
            <p className="pp-subtitle [font-size:14px] [color:#64748b] [margin:0]">Track your productivity, efficiency, and performance metrics</p>
          </div>
          <div className="header-actions [display:flex] [gap:10px] [flex-wrap:wrap]">
            <select className="select-filter [padding:10px_32px_10px_14px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',_sans-serif] [font-size:13px] [font-weight:500] [color:#475569] [background:#f8fffe] [outline:none] [cursor:pointer] [transition:all_0.2s] [appearance:none] [-webkit-appearance:none] [background-image:url('data:image/svg+xml,%3Csvg_xmlns='http://www.w3.org/2000/svg'_width='12'_height='12'_viewBox='0_0_24_24'_fill='none'_stroke='%230d9488'_stroke-width='2'%3E%3Cpath_d='M6_9l6_6_6-6'/%3E%3C/svg%3E')] [background-repeat:no-repeat] [background-position:right_10px_center] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.15)]" value={timeRange} onChange={e => setTimeRange(e.target.value)}>
              <option value="week">Last Week</option>
              <option value="month">Last Month</option>
              <option value="quarter">Last Quarter</option>
              <option value="year">Last Year</option>
            </select>
            <button className="btn-export [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,_#14b8a6,_#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:10px_20px] [font-family:'DM_Sans',_sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_0.2s] [box-shadow:0_4px_14px_rgba(13,148,136,0.28)] [white-space:nowrap] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,0.38)] hover:[background:linear-gradient(135deg,_#33ab9f,_#14b8a6)]" onClick={() => alert('Exported!')}>
              <FiDownload className="text-sm" /> Export Report
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:12px] [margin-bottom:24px] min-[768px]:[grid-template-columns:repeat(4,_1fr)] min-[768px]:[gap:16px]">
          {statCards.map((s, i) => (
            <div key={i} className="stat-card [background:#ffffff] [border-radius:20px] [padding:20px_18px] [border:1px_solid_rgba(20,184,166,0.10)] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),_0_2px_6px_rgba(13,148,136,0.06)] [position:relative] [overflow:hidden] [transition:transform_0.2s,_box-shadow_0.2s] hover:[transform:translateY(-3px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,0.14),_0_4px_12px_rgba(13,148,136,0.08)]" style={{ '--accent': s.accent }}>
              <div className="stat-top [display:flex] [align-items:flex-start] [justify-content:space-between]">
                <div>
                  <div className="stat-label [font-size:12px] [font-weight:600] [margin-bottom:4px]" style={{ color: s.labelColor }}>{s.label}</div>
                  <div className="stat-value [font-family:'Syne',_sans-serif] [font-size:clamp(22px,_3.5vw,_28px)] [font-weight:800] [line-height:1] [margin:6px_0_2px]" style={{ color: s.valueColor }}>{s.value}</div>
                  <div className="stat-sub [font-size:11px]" style={{ color: s.subColor }}>{s.sub}</div>
                </div>
                <div className="stat-icon [width:42px] [height:42px] [border-radius:10px] [display:flex] [align-items:center] [justify-content:center] [font-size:18px] [flex-shrink:0]" style={{ background: s.iconBg, color: s.iconColor }}>{s.icon}</div>
              </div>
              {s.bar && (
                <div className="stat-bar-track [width:100%] [height:5px] [border-radius:3px] [margin-top:14px] [overflow:hidden]" style={{ background: s.barTrack }}>
                  <div className="stat-bar-fill [height:100%] [border-radius:3px] [transition:width_0.8s_ease]" style={{ width: `${s.barPct}%`, background: s.barFill }} />
                </div>
              )}
              <div className="stat-trend [display:flex] [align-items:center] [gap:5px] [margin-top:10px] [font-size:12px] [font-weight:500]" style={{ color: s.trendColor }}>
                <FiTrendingUp className="text-[12px]" /> {s.trend}
              </div>
            </div>
          ))}
        </div>

        {/* Productivity Chart + Distribution */}
        <div className="grid-2-1 [display:grid] [grid-template-columns:1fr] [gap:20px] [margin-bottom:20px] min-[1024px]:[grid-template-columns:2fr_1fr] min-[1024px]:[gap:24px]">
          <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [overflow:hidden] [padding:24px] min-[640px]:[padding:26px_28px]">
            <div className="card-header [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:20px]">
              <h2 className="card-title [font-family:'Syne',_sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0]">
                <span className="card-title-icon [width:28px] [height:28px] [border-radius:7px] [background:linear-gradient(135deg,_#ccfbf1,_#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:13px]"><FiTrendingUp /></span>
                Productivity Trend
              </h2>
              <span className="card-badge [font-size:11px] [font-weight:600] [background:#f0fdfa] [color:#007a6e] [border:1px_solid_#99f6e4] [padding:3px_10px] [border-radius:20px]">Last 6 Months</span>
            </div>
            <div className="chart-wrap [display:flex] [align-items:flex-end] [justify-content:space-between] [height:160px] [gap:6px] [padding-bottom:28px] [margin-top:16px]">
              {performanceData.productivityTrend.map((m, i) => (
                <div key={i} className="chart-col [display:flex] [flex-direction:column] [align-items:center] [flex:1] [height:100%] [justify-content:flex-end]">
                  <div className="chart-bar-outer [width:100%] [background:#f0fdfa] [border-radius:6px_6px_0_0] [border:1px_solid_#ccfbf1] [display:flex] [flex-direction:column] [justify-content:flex-end] [height:120px] [overflow:hidden] [position:relative]">
                    <div className="chart-bar-inner [background:linear-gradient(to_top,_#009788,_#33ab9f)] [border-radius:5px_5px_0_0] [transition:height_0.7s_ease] [position:relative]" style={{ height: `${m.score}%` }} />
                  </div>
                  <div className="chart-score [font-size:11px] [font-weight:700] [color:#007a6e] [margin-top:6px] [text-align:center]">{m.score}</div>
                  <div className="chart-month [font-size:10px] [color:#94a3b8] [font-weight:500] [margin-top:2px]">{m.month}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [overflow:hidden] [padding:24px] min-[640px]:[padding:26px_28px]">
            <div className="card-header [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:20px]">
              <h2 className="card-title [font-family:'Syne',_sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0]">
                <span className="card-title-icon [width:28px] [height:28px] [border-radius:7px] [background:linear-gradient(135deg,_#ccfbf1,_#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:13px]"><FiPieChart /></span>
                Task Distribution
              </h2>
            </div>
            {performanceData.taskBreakdown.map((item, i) => (
              <div key={i} className="dist-row [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:12px] last:[margin-bottom:0]">
                <div className="dist-dot [width:10px] [height:10px] [border-radius:50%] [flex-shrink:0]" style={{ background: item.dot }} />
                <span className="dist-label [font-size:13px] [color:#475569] [flex:1] [margin-left:10px]">{item.type}</span>
                <div className="dist-bar-wrap [display:flex] [align-items:center] [gap:8px]">
                  <div className="dist-track [width:80px] [height:6px] [background:#f1f5f9] [border-radius:3px] [overflow:hidden] min-[480px]:[width:100px]">
                    <div className="dist-fill [height:100%] [border-radius:3px] [transition:width_0.5s_ease]" style={{ width: `${(item.count / totalTasks) * 100}%`, background: item.fill }} />
                  </div>
                  <span className="dist-count [font-size:12px] [font-weight:700] [color:#334155] [width:24px] [text-align:right]">{item.count}</span>
                </div>
              </div>
            ))}

            <div className="section-divider [height:1px] [background:#ccfbf1] [margin:20px_0]" />
            <p className="subsection-title [font-family:'Syne',_sans-serif] [font-size:13px] [font-weight:700] [color:#115e59] [margin:0_0_14px_0]">Priority Performance</p>
            {performanceData.priorityPerformance.map((p, i) => (
              <div key={i} className="pri-row [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:10px] last:[margin-bottom:0]">
                <span className="pri-label [font-size:12px] [font-weight:500] [color:#475569] [text-transform:capitalize] [min-width:56px]">{p.priority}</span>
                <div className="pri-bar-wrap [display:flex] [align-items:center] [gap:8px] [flex:1] [margin-left:8px]">
                  <div className="pri-track [flex:1] [height:7px] [background:#f1f5f9] [border-radius:4px] [overflow:hidden]">
                    <div className="pri-fill [height:100%] [border-radius:4px] [transition:width_0.5s_ease]" style={{ width: `${p.rate}%`, background: p.color }} />
                  </div>
                  <span className="pri-pct [font-size:12px] [font-weight:700] [color:#007a6e] [width:36px] [text-align:right]">{p.rate}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly + Team */}
        <div className="grid-1-1 [display:grid] [grid-template-columns:1fr] [gap:20px] [margin-bottom:20px] min-[768px]:[grid-template-columns:1fr_1fr] min-[768px]:[gap:24px]">
          <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [overflow:hidden] [padding:24px] min-[640px]:[padding:26px_28px]">
            <div className="card-header [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:20px]">
              <h2 className="card-title [font-family:'Syne',_sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0]">
                <span className="card-title-icon [width:28px] [height:28px] [border-radius:7px] [background:linear-gradient(135deg,_#ccfbf1,_#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:13px]"><FiCalendar /></span>
                Weekly Performance
              </h2>
            </div>
            {performanceData.weeklyPerformance.map((d, i) => (
              <div key={i} className="weekly-row [display:flex] [align-items:center] [margin-bottom:10px] [gap:10px] last:[margin-bottom:0]">
                <span className="weekly-day [font-size:12px] [font-weight:600] [color:#475569] [width:30px] [flex-shrink:0]">{d.day}</span>
                <div className="weekly-track [flex:1] [height:8px] [background:#f0fdfa] [border-radius:4px] [overflow:hidden] [border:1px_solid_#ccfbf1]">
                  <div className="weekly-fill [height:100%] [border-radius:4px] [transition:width_0.5s_ease]" style={{ width: `${d.productivity}%`, background: weeklyFillColor(d.productivity) }} />
                </div>
                <span className="weekly-pct [font-size:11px] [font-weight:700] [width:36px] [text-align:right] [flex-shrink:0]" style={{ color: weeklyFillColor(d.productivity) }}>{d.productivity}%</span>
                <span className="weekly-tasks [font-size:11px] [color:#94a3b8] [width:44px] [text-align:right] [flex-shrink:0] [white-space:nowrap]">{d.tasks} tasks</span>
              </div>
            ))}
          </div>

          <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [overflow:hidden] [padding:24px] min-[640px]:[padding:26px_28px]">
            <div className="card-header [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:20px]">
              <h2 className="card-title [font-family:'Syne',_sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0]">
                <span className="card-title-icon [width:28px] [height:28px] [border-radius:7px] [background:linear-gradient(135deg,_#ccfbf1,_#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:13px]"><FiUser /></span>
                Team Comparison
              </h2>
              <span className="card-badge [font-size:11px] [font-weight:600] [background:#f0fdfa] [color:#007a6e] [border:1px_solid_#99f6e4] [padding:3px_10px] [border-radius:20px]">This Month</span>
            </div>
            {performanceData.teamStats.map((m, i) => {
              const isSelf = m.name === 'You';
              return (
                <div key={i} className={`team-row ${isSelf ? 'team-row-self' : 'team-row-other'}`}>
                  <div className="team-left [display:flex] [align-items:center] [gap:10px]">
                    <div className={`team-avatar ${isSelf ? 'team-avatar-self' : ''}`}>
                      {m.name.charAt(0)}
                    </div>
                    <div>
                      <div className={`team-name ${isSelf ? 'team-name-self' : ''}`}>{m.name}</div>
                      <div className="team-eff [display:flex] [align-items:center] [gap:4px] [font-size:11px] [color:#64748b] [margin-top:2px]">
                        {m.trend === 'up'
                          ? <FiArrowUp className="text-[#22c55e] text-[11px]" />
                          : <FiArrowDown className="text-[#ef4444] text-[11px]" />}
                        {m.efficiency}% efficiency
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="team-score [font-family:'Syne',_sans-serif] [font-size:18px] [font-weight:800] [color:#007a6e]">{m.score}</div>
                    <div className="team-tasks [font-size:11px] [color:#94a3b8] [text-align:right]">{m.tasks} tasks</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievements */}
        <div className="card card-padded mb-[20px] [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [overflow:hidden] [padding:24px] min-[640px]:[padding:26px_28px]">
          <div className="card-header [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:20px]">
            <h2 className="card-title [font-family:'Syne',_sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0]">
              <span className="card-title-icon [width:28px] [height:28px] [border-radius:7px] [background:linear-gradient(135deg,_#ccfbf1,_#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:13px]"><FiStar /></span>
              Recent Achievements
            </h2>
            <span className="card-badge [font-size:11px] [font-weight:600] [background:#f0fdfa] [color:#007a6e] [border:1px_solid_#99f6e4] [padding:3px_10px] [border-radius:20px]">{performanceData.achievements.length} unlocked</span>
          </div>
          <div className="ach-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:12px] min-[768px]:[grid-template-columns:repeat(4,_1fr)] min-[768px]:[gap:16px]">
            {performanceData.achievements.map(a => (
              <div key={a.id} className="ach-card [background:linear-gradient(135deg,_#fffbeb,_#fef3c7)] [border-radius:14px] [padding:16px] [border:1px_solid_#fde68a] [transition:all_0.2s_ease] [position:relative] [overflow:hidden] hover:[transform:translateY(-2px)] hover:[box-shadow:0_6px_20px_rgba(245,158,11,0.2)]">
                <div className="ach-icon-wrap [width:38px] [height:38px] [border-radius:10px] [background:rgba(251,191,36,0.15)] [display:flex] [align-items:center] [justify-content:center] [font-size:20px] [margin-bottom:10px]">{a.icon}</div>
                <p className="ach-title [font-size:13px] [font-weight:700] [color:#1e293b] [margin:0_0_4px_0]">{a.title}</p>
                <p className="ach-desc [font-size:11px] [color:#64748b] [line-height:1.4] [margin:0_0_10px_0]">{a.description}</p>
                <div className="ach-footer [display:flex] [align-items:center] [justify-content:space-between]">
                  <span className="ach-date [font-size:10px] [color:#94a3b8]">{new Date(a.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</span>
                  <span className="ach-pts [font-size:11px] [font-weight:700] [color:#d97706] [background:rgba(217,119,6,0.1)] [padding:2px_8px] [border-radius:20px]">+{a.points} pts</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Panels */}
        <div className="grid-1-1 [display:grid] [grid-template-columns:1fr] [gap:20px] [margin-bottom:20px] min-[768px]:[grid-template-columns:1fr_1fr] min-[768px]:[gap:24px]">
          <div className="insight-panel insight-panel-teal [border-radius:20px] [padding:24px] [position:relative] [overflow:hidden] [color:#fff] [background:linear-gradient(135deg,_#009788,_#115e59)] [box-shadow:0_8px_32px_rgba(13,148,136,0.35)]">
            <h3 className="insight-title [font-family:'Syne',_sans-serif] [font-size:15px] [font-weight:700] [display:flex] [align-items:center] [gap:8px] [margin:0_0_16px_0] [position:relative] [z-index:1] [color:#fff]"><FiEye className="text-base" /> Performance Insights</h3>
            <div className="insight-list [display:flex] [flex-direction:column] [gap:11px] [position:relative] [z-index:1]">
              {[
                { icon: <FiTrendingUp className="text-[#6ee7b7] text-sm shrink-0 mt-[2px]" />, text: 'Your productivity has increased by 15% over the last quarter' },
                { icon: <FiTarget className="text-[#a5f3fc] text-sm shrink-0 mt-[2px]" />,     text: 'You consistently exceed efficiency targets by 8–12%' },
                { icon: <FiClock className="text-[#fde68a] text-sm shrink-0 mt-[2px]" />,      text: 'Average task completion time improved by 18% this month' },
                { icon: <FiAward className="text-[#fca5a5] text-sm shrink-0 mt-[2px]" />,      text: 'Ranked #2 in team performance for this quarter' },
              ].map((ins, i) => (
                <div key={i} className="insight-item [display:flex] [align-items:flex-start] [gap:10px] [font-size:13px] [color:rgba(255,255,255,0.9)] [line-height:1.45]">{ins.icon}<span>{ins.text}</span></div>
              ))}
            </div>
          </div>

          <div className="insight-panel insight-panel-emerald [border-radius:20px] [padding:24px] [position:relative] [overflow:hidden] [color:#fff] [background:linear-gradient(135deg,_#059669,_#007a6e)] [box-shadow:0_8px_32px_rgba(5,150,105,0.3)]">
            <h3 className="insight-title [font-family:'Syne',_sans-serif] [font-size:15px] [font-weight:700] [display:flex] [align-items:center] [gap:8px] [margin:0_0_16px_0] [position:relative] [z-index:1] [color:#fff]"><FiStar className="text-[#fde68a] text-base" /> Recommendations</h3>
            <div className="insight-list [display:flex] [flex-direction:column] [gap:11px] [position:relative] [z-index:1]">
              {[
                'Focus on high-priority tasks in the morning for peak efficiency',
                'Take regular breaks to maintain consistent productivity all week',
                'Consider delegating low-priority tasks to focus on strategic work',
                'Your peak performance window is between 10 AM – 12 PM',
              ].map((text, i) => (
                <div key={i} className="insight-item [display:flex] [align-items:flex-start] [gap:10px] [font-size:13px] [color:rgba(255,255,255,0.9)] [line-height:1.45]">
                  <div className="insight-bullet [width:7px] [height:7px] [border-radius:50%] [background:rgba(255,255,255,0.6)] [margin-top:5px] [flex-shrink:0]" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PerformancePage;