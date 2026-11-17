import React, { useState } from 'react';
import {
  FiCalendar, FiClock, FiCheckCircle, FiXCircle,
  FiAlertCircle, FiSearch, FiDownload, FiEye, FiEdit, FiTrash2, FiActivity
} from 'react-icons/fi';

const style = `
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@600;700;800&display=swap");
:root {
    --teal-50:#f0fdfa;--teal-100:#ccfbf1;--teal-200:#99f6e4;--teal-300:#5eead4;
    --teal-400:#33ab9f;--teal-500:#14b8a6;--teal-600:#009788;--teal-700:#007a6e;--teal-800:#115e59;
    --slate-100:#f1f5f9;--slate-200:#e2e8f0;--slate-400:#94a3b8;--slate-500:#64748b;
    --slate-600:#475569;--slate-700:#334155;--slate-800:#1e293b;
    --surface:#ffffff;--surface-2:#f8fffe;
    --radius-sm:8px;--radius-md:14px;--radius-lg:20px;
    --shadow-md:0 4px 16px rgba(13,148,136,0.10),0 2px 6px rgba(13,148,136,0.06);
    --shadow-lg:0 10px 40px rgba(13,148,136,0.14),0 4px 12px rgba(13,148,136,0.08);
    --glow:0 0 0 3px rgba(20,184,166,0.15);
  }
*{box-sizing:border-box;}
.lh-root::before{content:"";position:fixed;top:-180px;right:-180px;width:540px;height:540px;
    background:radial-gradient(circle,rgba(20,184,166,0.09) 0%,transparent 70%);pointer-events:none;z-index:0;}
.lh-root::after{content:"";position:fixed;bottom:-140px;left:-140px;width:460px;height:460px;
    background:radial-gradient(circle,rgba(13,148,136,0.07) 0%,transparent 70%);pointer-events:none;z-index:0;}
.stat-card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;
    background:var(--bar,var(--teal-400));}
.search-input::placeholder{color:var(--slate-400);}
.table-wrap::-webkit-scrollbar{height:6px;}
.table-wrap::-webkit-scrollbar-track{background:var(--teal-50);}
.table-wrap::-webkit-scrollbar-thumb{background:var(--teal-300);border-radius:3px;}
table{width:100%;border-collapse:separate;border-spacing:0;font-size:14px;}
thead tr{background:linear-gradient(to right,var(--teal-50),var(--teal-100));}
thead th{padding:14px 18px;text-align:left;font-size:11px;font-weight:700;
    text-transform:uppercase;letter-spacing:0.06em;color:var(--teal-700);
    white-space:nowrap;border-bottom:2px solid var(--teal-200);}
tbody tr{transition:background 0.15s;border-bottom:1px solid var(--slate-100);}
tbody tr:last-child{border-bottom:none;}
tbody tr:hover{background:var(--teal-50);}
td{padding:14px 18px;vertical-align:middle;}
.empty-state svg{font-size:36px;margin-bottom:12px;opacity:0.35;}
.empty-state p{margin:0 0 5px;font-size:15px;font-weight:500;color:var(--slate-500);}
.empty-state span{font-size:13px;}
`;

const leaveHistory = [
  { id:'L-2024-001', type:'Casual Leave',    startDate:'2024-01-15', endDate:'2024-01-16', duration:2, status:'approved', appliedDate:'2024-01-10', approvedDate:'2024-01-11', reason:'Family function',      approver:'Priya Sharma', balanceAfter:10 },
  { id:'L-2024-002', type:'Sick Leave',      startDate:'2024-02-20', endDate:'2024-02-22', duration:3, status:'approved', appliedDate:'2024-02-19', approvedDate:'2024-02-19', reason:'Medical checkup',      approver:'Raj Kumar',    balanceAfter:7  },
  { id:'L-2024-003', type:'Earned Leave',    startDate:'2024-03-10', endDate:'2024-03-15', duration:6, status:'pending',  appliedDate:'2024-03-01', approvedDate:null,          reason:'Vacation with family', approver:'Pending',      balanceAfter:9  },
  { id:'L-2024-004', type:'Optional Holiday',startDate:'2024-03-25', endDate:'2024-03-25', duration:1, status:'rejected', appliedDate:'2024-03-20', approvedDate:'2024-03-21', reason:'Personal work',        approver:'Anjali Singh', balanceAfter:2  },
  { id:'L-2024-005', type:'Casual Leave',    startDate:'2024-04-05', endDate:'2024-04-05', duration:1, status:'approved', appliedDate:'2024-04-01', approvedDate:'2024-04-02', reason:'Doctor appointment',   approver:'Priya Sharma', balanceAfter:6  },
  { id:'L-2024-006', type:'Sick Leave',      startDate:'2024-04-12', endDate:'2024-04-13', duration:2, status:'approved', appliedDate:'2024-04-11', approvedDate:'2024-04-11', reason:'Fever and cold',       approver:'Raj Kumar',    balanceAfter:5  },
];

const typeBadgeStyle = t => ({
  'Casual Leave':    { bg:'#ccfbf1', color:'#007a6e' },
  'Sick Leave':      { bg:'#dcfce7', color:'#166534' },
  'Earned Leave':    { bg:'#f5f3ff', color:'#5b21b6' },
  'Optional Holiday':{ bg:'#fff7ed', color:'#9a3412' },
}[t] || { bg:'#f1f5f9', color:'#475569' });

const statusIcon = s => ({
  approved: <FiCheckCircle className="text-green-500" />,
  rejected: <FiXCircle className="text-red-500" />,
  pending:  <FiAlertCircle className="text-amber-500" />,
}[s] || <FiClock />);

const fmtDate = d => d ? new Date(d).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}) : '—';

const LeaveHistory = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = leaveHistory.filter(l => {
    const matchFilter = filter === 'all' || l.status === filter;
    const matchSearch = l.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        l.reason.toLowerCase().includes(searchTerm.toLowerCase());
    return matchFilter && matchSearch;
  });

  const stats = {
    total:    leaveHistory.length,
    approved: leaveHistory.filter(l => l.status === 'approved').length,
    pending:  leaveHistory.filter(l => l.status === 'pending').length,
    rejected: leaveHistory.filter(l => l.status === 'rejected').length,
  };

  const filterBtns = [
    { key: 'all',      label: 'All',      activeCls: 'filter-btn-all'      },
    { key: 'approved', label: 'Approved', activeCls: 'filter-btn-approved' },
    { key: 'pending',  label: 'Pending',  activeCls: 'filter-btn-pending'  },
    { key: 'rejected', label: 'Rejected', activeCls: 'filter-btn-rejected' },
  ];

  return (
    <div className="lh-root [font-family:'DM_Sans',sans-serif] [min-height:100vh] [background:linear-gradient(135deg,#f0fdfa_0%,#e6faf7_40%,#f0fdf9_70%,#ecfdf5_100%)] [position:relative] [overflow-x:hidden]">
      <style>{style}</style>
      <div className="lh-inner [position:relative] [z-index:1] [max-width:1280px] [margin:0_auto] [padding:24px_16px_64px] min-[640px]:[padding:32px_24px_64px] min-[1024px]:[padding:40px_40px_72px]">

        {/* Header */}
        <div className="lh-header [display:flex] [flex-direction:column] [gap:16px] [margin-bottom:32px] min-[640px]:[flex-direction:row] min-[640px]:[align-items:flex-start] min-[640px]:[justify-content:space-between]">
          <div>
            <h1 className="lh-title [font-family:'Syne',sans-serif] [font-size:clamp(22px,4vw,30px)] [font-weight:800] [color:#115e59] [letter-spacing:-0.5px] [display:flex] [align-items:center] [gap:12px] [margin:0_0_5px]">
              <span className="lh-title-icon [width:42px] [height:42px] [background:linear-gradient(135deg,#33ab9f,#009788)] [border-radius:12px] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:18px] [box-shadow:0_4px_14px_rgba(13,148,136,0.3)]"><FiCalendar /></span>
              Leave History
            </h1>
            <p className="lh-subtitle [font-size:14px] [color:#64748b] [margin:0]">Track all your leave applications and their status</p>
          </div>
          <button className="btn-export [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:10px_20px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_0.2s] [box-shadow:0_4px_14px_rgba(13,148,136,0.28)] [align-self:flex-start] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,0.38)]" onClick={() => alert('Exported!')}>
            <FiDownload className="text-sm" /> Export CSV
          </button>
        </div>

        {/* Stats */}
        <div className="stats-grid [display:grid] [grid-template-columns:repeat(2,1fr)] [gap:12px] [margin-bottom:20px] min-[640px]:[grid-template-columns:repeat(4,1fr)] min-[640px]:[gap:16px]">
          {[
            { label: 'Total Applications', value: stats.total,    color: 'var(--teal-700)',  bar: 'var(--teal-400)' },
            { label: 'Approved',           value: stats.approved, color: '#16a34a',           bar: '#22c55e'         },
            { label: 'Pending',            value: stats.pending,  color: '#b45309',           bar: '#f59e0b'         },
            { label: 'Rejected',           value: stats.rejected, color: '#dc2626',           bar: '#ef4444'         },
          ].map((s, i) => (
            <div key={i} className="stat-card [background:#ffffff] [border-radius:20px] [padding:16px] [text-align:center] [border:1px_solid_rgba(20,184,166,0.10)] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [position:relative] [overflow:hidden] [transition:all_0.2s] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,0.14),0_4px_12px_rgba(13,148,136,0.08)]" style={{ '--bar': s.bar }}>
              <div className="stat-value [font-family:'Syne',sans-serif] [font-size:clamp(20px,3vw,26px)] [font-weight:800] [line-height:1] [margin-bottom:4px]" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-label [font-size:11px] [font-weight:500] [color:#64748b]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="filter-bar [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [padding:18px_20px] [margin-bottom:16px] [display:flex] [flex-direction:column] [gap:12px] min-[768px]:[flex-direction:row] min-[768px]:[align-items:center] min-[768px]:[justify-content:space-between]">
          <div className="search-wrap [position:relative] [flex:1] [min-width:0]">
            <FiSearch className="search-icon [position:absolute] [left:14px] [top:50%] [transform:translateY(-50%)] [color:#33ab9f] [font-size:15px] [pointer-events:none]" />
            <input className="search-input [width:100%] [padding:10px_16px_10px_42px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:14px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_0.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.15)] focus:[background:#fff]" type="text"
              placeholder="Search by leave type or reason…"
              value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>
          <div className="filter-btns [display:flex] [flex-wrap:wrap] [gap:8px]">
            {filterBtns.map(b => (
              <button key={b.key} className={`filter-btn ${filter === b.key ? b.activeCls : 'filter-btn-inactive'}`}
                onClick={() => setFilter(b.key)}>
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="table-card [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [overflow:hidden] [margin-bottom:20px]">
          <div className="table-wrap [overflow-x:auto] [-webkit-overflow-scrolling:touch]">
            <table>
              <thead>
                <tr>
                  <th>Leave Details</th>
                  <th>Duration</th>
                  <th>Dates</th>
                  <th>Status</th>
                  <th>Approver</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(leave => {
                  const tb = typeBadgeStyle(leave.type);
                  return (
                    <tr key={leave.id}>
                      <td>
                        <div>
                          <span className="type-badge [display:inline-block] [padding:3px_10px] [border-radius:20px] [font-size:11px] [font-weight:700] [margin-bottom:4px]" style={{ background: tb.bg, color: tb.color }}>{leave.type}</span>
                          <span className="id-tag ml-[6px] [font-size:11px] [color:#94a3b8] [font-weight:500]">{leave.id}</span>
                          <div className="reason-text [font-size:12px] [color:#64748b] [margin:3px_0_0]">{leave.reason}</div>
                          <div className="applied-text [font-size:11px] [color:#94a3b8] [margin-top:3px]">Applied: {fmtDate(leave.appliedDate)}</div>
                        </div>
                      </td>
                      <td>
                        <div className="duration-value [font-family:'Syne',sans-serif] [font-size:20px] [font-weight:800] [color:#009788] [text-align:center] [line-height:1]">{leave.duration}</div>
                        <div className="duration-unit [font-size:11px] [color:#94a3b8] [text-align:center]">days</div>
                      </td>
                      <td>
                        <div className="date-main [font-size:13px] [font-weight:600] [color:#334155]">{fmtDate(leave.startDate)}</div>
                        <div className="date-sep [font-size:10px] [color:#94a3b8] [margin:1px_0]">to</div>
                        <div className="date-main [font-size:13px] [font-weight:600] [color:#334155]">{fmtDate(leave.endDate)}</div>
                      </td>
                      <td>
                        <div className={`status-badge status-${leave.status}`}>
                          {statusIcon(leave.status)}
                          <span className="capitalize">{leave.status}</span>
                        </div>
                        {leave.approvedDate && (
                          <div className="status-date [font-size:10px] [color:#94a3b8] [margin-top:3px]">{fmtDate(leave.approvedDate)}</div>
                        )}
                      </td>
                      <td>
                        <div className="approver-name [font-size:13px] [font-weight:600] [color:#334155]">{leave.approver}</div>
                        <div className="approver-bal [font-size:11px] [color:#94a3b8] [margin-top:2px]">Balance: {leave.balanceAfter}</div>
                      </td>
                      <td>
                        <div className="action-btns [display:flex] [gap:6px]">
                          <button className="btn-icon btn-icon-view [width:30px] [height:30px] [border:none] [border-radius:7px] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center] [font-size:13px] [transition:all_0.15s] [background:transparent] [color:#009788] hover:[background:#f0fdfa] hover:[color:#007a6e]" title="View"><FiEye /></button>
                          {leave.status === 'pending' && (
                            <>
                              <button className="btn-icon btn-icon-edit [width:30px] [height:30px] [border:none] [border-radius:7px] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center] [font-size:13px] [transition:all_0.15s] [background:transparent] [color:#16a34a] hover:[background:#f0fdf4]" title="Edit"><FiEdit /></button>
                              <button className="btn-icon btn-icon-del [width:30px] [height:30px] [border:none] [border-radius:7px] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center] [font-size:13px] [transition:all_0.15s] [background:transparent] [color:#dc2626] hover:[background:#fef2f2]" title="Cancel"><FiTrash2 /></button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="empty-state [text-align:center] [padding:56px_24px] [color:#94a3b8]">
                <div><FiCalendar /></div>
                <p>No leave applications found</p>
                <span>Try adjusting your filters or search terms</span>
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        <div className="summary-bottom [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [padding:24px]">
          <h3 className="summary-title [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0_0_18px]">
            <span className="summary-title-icon [width:28px] [height:28px] [border-radius:7px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:13px]"><FiActivity /></span>
            Leave Summary
          </h3>
          <div className="summary-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:10px] min-[640px]:[grid-template-columns:repeat(4,1fr)]">
            {[
              { value: '18', label: 'Total Leaves Taken',  bg: 'var(--teal-50)', border: 'var(--teal-200)', val: 'var(--teal-700)', lbl: 'var(--teal-600)' },
              { value: '14', label: 'Leaves Approved',     bg: '#f0fdf4',        border: '#bbf7d0',         val: '#16a34a',         lbl: '#15803d'         },
              { value: '2.1',label: 'Avg. Leave Duration', bg: '#fef9c3',        border: '#fde68a',         val: '#b45309',         lbl: '#92400e'         },
              { value: '78%',label: 'Approval Rate',       bg: '#faf5ff',        border: '#e9d5ff',         val: '#7c3aed',         lbl: '#6d28d9'         },
            ].map((s, i) => (
              <div key={i} className="sum-tile [padding:16px] [border-radius:14px] [text-align:center] [border:1px_solid_transparent] [transition:all_0.2s] hover:[transform:translateY(-2px)] hover:[box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)]" style={{ background: s.bg, borderColor: s.border }}>
                <div className="sum-value [font-family:'Syne',sans-serif] [font-size:22px] [font-weight:800] [line-height:1] [margin-bottom:4px]" style={{ color: s.val }}>{s.value}</div>
                <div className="sum-label [font-size:11px] [font-weight:500]" style={{ color: s.lbl }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default LeaveHistory;