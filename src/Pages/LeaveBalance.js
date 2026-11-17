import React, { useState } from 'react';
import {
  FiCalendar, FiClock, FiPlus, FiMinus,
  FiTrendingUp, FiAward, FiRefreshCw, FiActivity
} from 'react-icons/fi';

const leaveConfig = [
  { key: 'casual',    label: 'Casual',    icon: <FiCalendar />,   accent: '#14b8a6', accentLight: 'rgba(20,184,166,0.08)' },
  { key: 'sick',      label: 'Sick',      icon: <FiClock />,      accent: '#22c55e', accentLight: 'rgba(34,197,94,0.08)'  },
  { key: 'earned',    label: 'Earned',    icon: <FiTrendingUp />, accent: '#f59e0b', accentLight: 'rgba(245,158,11,0.08)' },
  { key: 'maternity', label: 'Maternity', icon: <FiAward />,      accent: '#ec4899', accentLight: 'rgba(236,72,153,0.08)' },
  { key: 'paternity', label: 'Paternity', icon: <FiPlus />,       accent: '#8b5cf6', accentLight: 'rgba(139,92,246,0.08)' },
  { key: 'optional',  label: 'Optional',  icon: <FiMinus />,      accent: '#06b6d4', accentLight: 'rgba(6,182,212,0.08)'  },
];

const getFillClass = pct => pct >= 80 ? 'bg-rose-500' : pct >= 60 ? 'bg-amber-500' : 'bg-teal-500';

const LeaveBalance = () => {
  const [leaveData] = useState({
    casual:    { total: 12, used: 5,   remaining: 7   },
    sick:      { total: 10, used: 2,   remaining: 8   },
    earned:    { total: 15, used: 8,   remaining: 7   },
    maternity: { total: 180, used: 0,  remaining: 180 },
    paternity: { total: 15, used: 0,   remaining: 15  },
    optional:  { total: 3, used: 1,    remaining: 2   },
  });

  return (
    <div className="before:content-[''] before:pointer-events-none before:fixed before:-right-44 before:-top-44 before:size-[540px] before:rounded-full before:bg-teal-200/20 after:content-[''] after:pointer-events-none after:fixed after:-bottom-36 after:-left-36 after:size-[460px] after:rounded-full after:bg-teal-200/10 [font-family:'DM_Sans',sans-serif] [min-height:100vh] [background:linear-gradient(135deg,#f0fdfa_0%,#e6faf7_40%,#f0fdf9_70%,#ecfdf5_100%)] [position:relative] [overflow-x:hidden]">
      <div className="lb-inner [position:relative] [z-index:1] [max-width:1200px] [margin:0_auto] [padding:24px_16px_64px] min-[640px]:[padding:32px_24px_64px] min-[1024px]:[padding:40px_40px_72px]">

        {/* Header */}
        <div className="lb-header [display:flex] [flex-direction:column] [gap:16px] [margin-bottom:32px] min-[640px]:[flex-direction:row] min-[640px]:[align-items:flex-start] min-[640px]:[justify-content:space-between]">
          <div>
            <h1 className="lb-title [font-family:'Syne',sans-serif] [font-size:clamp(22px,4vw,30px)] [font-weight:800] [color:#115e59] [letter-spacing:-0.5px] [display:flex] [align-items:center] [gap:12px] [margin:0_0_5px]">
              <span className="lb-title-icon [width:42px] [height:42px] [background:linear-gradient(135deg,#33ab9f,#009788)] [border-radius:12px] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:18px] [box-shadow:0_4px_14px_rgba(13,148,136,0.3)]"><FiCalendar /></span>
              Leave Balance
            </h1>
            <p className="lb-subtitle [font-size:14px] [color:#64748b] [margin:0]">Manage your leave balances and track usage</p>
          </div>
          <button className="btn-refresh [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:10px_20px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_0.2s] [box-shadow:0_4px_14px_rgba(13,148,136,0.28)] [align-self:flex-start] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,0.38)]"><FiRefreshCw className="text-sm" /> Refresh</button>
        </div>

        {/* Summary */}
        <div className="summary-grid [display:grid] [grid-template-columns:1fr] [gap:12px] [margin-bottom:24px] min-[480px]:[grid-template-columns:repeat(3,1fr)] min-[480px]:[gap:16px]">
          {[
            { cls: 'sc-teal',    label: 'Total Available', value: '32 days', sub: 'Across all types',   icon: <FiTrendingUp /> },
            { cls: 'sc-emerald', label: 'Used This Year',  value: '16 days', sub: '50% of total',       icon: <FiClock /> },
            { cls: 'sc-cyan',    label: 'Pending Requests',value: '2',       sub: 'Awaiting approval',  icon: <FiAward /> },
          ].map((s, i) => (
            <div key={i} className={`relative overflow-hidden rounded-2xl bg-gradient-to-br p-5 text-white shadow-lg before:absolute before:-right-8 before:-top-8 before:size-24 before:rounded-full before:bg-white/10 ${i === 0 ? "from-teal-700 to-teal-900" : i === 1 ? "from-emerald-600 to-emerald-800" : "from-cyan-600 to-teal-800"}`}>
              <p className="sc-label [font-size:12px] [font-weight:500] [opacity:0.85] [margin:0_0_6px]">{s.label}</p>
              <p className="sc-value [font-family:'Syne',sans-serif] [font-size:clamp(24px,4vw,30px)] [font-weight:800] [line-height:1] [margin:0_0_3px]">{s.value}</p>
              <p className="sc-sub [font-size:11px] [opacity:0.8] [margin:0]">{s.sub}</p>
              <div className="sc-icon [position:absolute] [top:16px] [right:16px] [opacity:0.5] [font-size:20px]">{s.icon}</div>
            </div>
          ))}
        </div>

        {/* Leave Cards */}
        <div className="leave-cards-grid [display:grid] [grid-template-columns:1fr] [gap:14px] [margin-bottom:24px] min-[640px]:[grid-template-columns:repeat(2,1fr)] min-[1024px]:[grid-template-columns:repeat(3,1fr)]">
          {leaveConfig.map(cfg => {
            const d = leaveData[cfg.key];
            const pct = Math.round((d.used / d.total) * 100);
            return (
              <div key={cfg.key} className="before:content-[''] before:absolute before:-right-5 before:-top-5 before:size-20 before:rounded-full before:bg-teal-100/60 [background:#ffffff] [border-radius:20px] [padding:20px] [border:1px_solid_rgba(20,184,166,0.10)] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [border-left:4px_solid_#33ab9f] [transition:all_0.2s] [position:relative] [overflow:hidden] hover:[transform:translateY(-3px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,0.14),0_4px_12px_rgba(13,148,136,0.08)]">
                <div className="lc-top [display:flex] [align-items:flex-start] [justify-content:space-between] [margin-bottom:14px]">
                  <div className="flex items-center gap-[10px]">
                    <div className="lc-icon [width:38px] [height:38px] [border-radius:10px] [display:flex] [align-items:center] [justify-content:center] [font-size:16px] [flex-shrink:0] [background:rgba(20,184,166,0.08)] [color:#14b8a6]">{cfg.icon}</div>
                    <div>
                      <div className="lc-name [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:700] [color:#1e293b] [text-transform:capitalize] [margin-bottom:2px]">{cfg.label} Leave</div>
                      <div className="lc-bal-label [font-size:11px] [color:#64748b]">Balance remaining</div>
                    </div>
                  </div>
                  <div className="lc-right [text-align:right]">
                    <div className="lc-value [font-family:'Syne',sans-serif] [font-size:26px] [font-weight:800] [color:#009788] [line-height:1]">{d.remaining}</div>
                    <div className="lc-of [font-size:11px] [color:#94a3b8] [margin-top:2px]">of {d.total}</div>
                  </div>
                </div>
                <div className="lc-bar-section [margin-bottom:14px]">
                  <div className="lc-bar-meta [display:flex] [justify-content:space-between] [font-size:11px] [color:#64748b] [margin-bottom:6px] [font-weight:500]">
                    <span>Used: {d.used} days</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-[7px] w-full overflow-hidden rounded bg-slate-100">
                    <div className={`h-full rounded transition-all duration-300 ${getFillClass(pct)} ${pct <= 0 ? "w-0" : pct <= 10 ? "w-[10%]" : pct <= 20 ? "w-1/5" : pct <= 30 ? "w-[30%]" : pct <= 40 ? "w-2/5" : pct <= 50 ? "w-1/2" : pct <= 60 ? "w-3/5" : pct <= 70 ? "w-[70%]" : pct <= 80 ? "w-4/5" : pct <= 90 ? "w-[90%]" : "w-full"}`} />
                  </div>
                </div>
                <div className="lc-actions [display:flex] [gap:8px]">
                  <button className="flex-1 rounded-lg border border-teal-200 bg-teal-50 px-2 py-2.5 text-center text-xs font-semibold text-teal-700 transition-colors hover:bg-teal-100">View History</button>
                  <button className="flex-1 rounded-lg border border-teal-700 bg-gradient-to-br from-teal-600 to-teal-800 px-2 py-2.5 text-center text-xs font-semibold text-white shadow-sm transition-colors hover:from-teal-500 hover:to-teal-700">Apply Leave</button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Usage Stats */}
        <div className="stats-section [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [padding:24px]">
          <h3 className="stats-title [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0_0_18px]">
            <span className="stats-title-icon [width:28px] [height:28px] [border-radius:7px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:13px]"><FiActivity /></span>
            Leave Usage Statistics
          </h3>
          <div className="stats-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:10px] min-[640px]:[grid-template-columns:repeat(4,1fr)]">
            {[
              { value: '68%', label: 'Casual Leave Used',   classes: 'bg-teal-50 border-teal-200 text-teal-700', labelClass: 'text-teal-600'  },
              { value: '42%', label: 'Overall Efficiency',  classes: 'bg-green-50 border-green-200 text-green-600', labelClass: 'text-green-700'          },
              { value: '12',  label: 'Leaves This Quarter', classes: 'bg-orange-50 border-orange-200 text-orange-700', labelClass: 'text-orange-600'          },
              { value: '94%', label: 'Approval Rate',       classes: 'bg-purple-50 border-purple-200 text-purple-700', labelClass: 'text-purple-700'          },
            ].map((s, i) => (
              <div key={i} className={`stat-tile ${s.classes} [padding:16px] [border-radius:14px] [text-align:center] [border-width:1px] [transition:all_0.2s] hover:[transform:translateY(-2px)] hover:[box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)]`}>
                <div className="st-value [font-family:'Syne',sans-serif] [font-size:22px] [font-weight:800] [line-height:1] [margin-bottom:4px]" >{s.value}</div>
                <div className={`st-label text-[11px] font-medium ${s.labelClass}`}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default LeaveBalance;