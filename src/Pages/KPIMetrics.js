import React, { useState } from 'react';
import {
  FiTarget, FiTrendingUp, FiTrendingDown, FiBarChart2,
  FiDownload, FiArrowUp, FiArrowDown,
  FiCheckCircle, FiAlertCircle, FiClock, FiGrid, FiList
} from 'react-icons/fi';

const style = `
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@600;700;800&display=swap");
:root {
    --t50:#f0fdfa;--t100:#ccfbf1;--t200:#99f6e4;--t300:#5eead4;--t400:#33ab9f;
    --t500:#14b8a6;--t600:#009788;--t700:#007a6e;--t800:#115e59;
    --s400:#94a3b8;--s500:#64748b;--s600:#475569;--s700:#334155;--s800:#1e293b;
    --sur:#ffffff;--sur2:#f8fffe;
    --rsm:8px;--rmd:14px;--rlg:20px;
    --shmd:0 4px 16px rgba(13,148,136,.10),0 2px 6px rgba(13,148,136,.06);
    --shlg:0 10px 40px rgba(13,148,136,.14),0 4px 12px rgba(13,148,136,.08);
    --glow:0 0 0 3px rgba(20,184,166,.16);
  }
*{box-sizing:border-box;}
.kpi-root::before{content:"";position:fixed;top:-180px;right:-180px;width:540px;height:540px;
    background:radial-gradient(circle,rgba(20,184,166,.09) 0%,transparent 70%);pointer-events:none;z-index:0;}
.kpi-root::after{content:"";position:fixed;bottom:-140px;left:-140px;width:460px;height:460px;
    background:radial-gradient(circle,rgba(13,148,136,.07) 0%,transparent 70%);pointer-events:none;z-index:0;}
.kpi-card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;
    background:var(--kbar,var(--t400));}
`;

const kpiData = {
  overview: { totalKPIs:12, onTrack:8, atRisk:3, offTrack:1 },
  metrics: [
    { id:1, name:'Productivity Rate',    current:92, target:90, trend:'up',   change:5.2,  status:'on-track',  category:'Efficiency',   description:'Tasks completed vs planned' },
    { id:2, name:'Quality Score',        current:88, target:85, trend:'up',   change:3.1,  status:'on-track',  category:'Quality',      description:'Error-free deliverables' },
    { id:3, name:'Project Completion',   current:78, target:80, trend:'down', change:-2.4, status:'at-risk',   category:'Delivery',     description:'On-time project delivery' },
    { id:4, name:'Customer Satisfaction',current:94, target:90, trend:'up',   change:4.7,  status:'on-track',  category:'Satisfaction', description:'Client feedback score' },
    { id:5, name:'Team Collaboration',   current:85, target:88, trend:'down', change:-1.2, status:'at-risk',   category:'Teamwork',     description:'Peer feedback rating' },
    { id:6, name:'Innovation Index',     current:72, target:75, trend:'down', change:-3.8, status:'off-track', category:'Innovation',   description:'New ideas implemented' },
    { id:7, name:'Training Completion',  current:95, target:90, trend:'up',   change:8.2,  status:'on-track',  category:'Development',  description:'Learning hours completed' },
    { id:8, name:'Process Adherence',    current:89, target:85, trend:'up',   change:2.1,  status:'on-track',  category:'Compliance',   description:'Process compliance rate' },
  ]
};

const statusCls = s => ({
  'on-track':'st-on','at-risk':'st-at','off-track':'st-off'
}[s]||'st-on');

const statusIcon = s => ({
  'on-track':<FiCheckCircle className="text-[#22c55e] text-[11px]"/>,
  'at-risk': <FiAlertCircle className="text-[#f59e0b] text-[11px]"/>,
  'off-track':<FiClock      className="text-[#ef4444] text-[11px]"/>,
}[s]);

const progColor = (c,t) => {
  const p = (c/t)*100;
  return p >= 100 ? '#22c55e' : p >= 90 ? '#f59e0b' : '#ef4444';
};

const barColor = s => ({
  'on-track':'var(--t400)','at-risk':'#f59e0b','off-track':'#ef4444'
}[s]||'var(--t400)');

const KPIMetrics = () => {
  const [timeRange, setTimeRange] = useState('month');
  const [viewType, setViewType] = useState('grid');

  return (
    <div className="kpi-root [font-family:'DM_Sans',sans-serif] [min-height:100vh] [background:linear-gradient(135deg,#f0fdfa_0%,#e6faf7_40%,#f0fdf9_70%,#ecfdf5_100%)] [position:relative] [overflow-x:hidden]">
      <style>{style}</style>
      <div className="kpi-inner [position:relative] [z-index:1] [max-width:1280px] [margin:0_auto] [padding:20px_14px_64px] min-[480px]:[padding:24px_18px_64px] min-[640px]:[padding:32px_24px_72px] min-[1024px]:[padding:40px_40px_80px]">

        {/* Header */}
        <div className="kpi-hdr [display:flex] [flex-direction:column] [gap:14px] [margin-bottom:24px] min-[600px]:[flex-direction:row] min-[600px]:[align-items:flex-start] min-[600px]:[justify-content:space-between]">
          <div>
            <h1 className="kpi-title [font-family:'Syne',sans-serif] [font-size:clamp(20px,4vw,30px)] [font-weight:800] [color:#115e59] [letter-spacing:-.5px] [display:flex] [align-items:center] [gap:10px] [margin:0_0_4px]"><span className="kpi-ticon [width:38px] [height:38px] [background:linear-gradient(135deg,#33ab9f,#009788)] [border-radius:11px] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:17px] [box-shadow:0_4px_14px_rgba(13,148,136,.30)] [flex-shrink:0]"><FiTarget/></span>KPI Metrics Dashboard</h1>
            <p className="kpi-sub [font-size:13px] [color:#64748b] [margin:0]">Track and monitor your key performance indicators</p>
          </div>
          <div className="hdr-acts [display:flex] [gap:10px] [flex-wrap:wrap]">
            <select className="sel [padding:10px_32px_10px_14px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:500] [color:#475569] [background:#f8fffe] [outline:none] [cursor:pointer] [transition:all_.2s] [appearance:none] [-webkit-appearance:none] [background-image:url('data:image/svg+xml,%3Csvg_xmlns='http://www.w3.org/2000/svg'_width='12'_height='12'_viewBox='0_0_24_24'_fill='none'_stroke='%230d9488'_stroke-width='2'%3E%3Cpath_d='M6_9l6_6_6-6'/%3E%3C/svg%3E')] [background-repeat:no-repeat] [background-position:right_10px_center] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)]" value={timeRange} onChange={e=>setTimeRange(e.target.value)}>
              <option value="week">Last Week</option>
              <option value="month">Last Month</option>
              <option value="quarter">Last Quarter</option>
            </select>
            <button className="btn-exp [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:10px_18px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_4px_14px_rgba(13,148,136,.28)] [white-space:nowrap] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,.38)]" onClick={()=>alert('Exported!')}><FiDownload className="text-[13px]"/>Export Data</button>
          </div>
        </div>

        {/* Overview */}
        <div className="ov-grid [display:grid] [grid-template-columns:repeat(2,1fr)] [gap:10px] [margin-bottom:18px] min-[640px]:[grid-template-columns:repeat(4,1fr)] min-[640px]:[gap:14px] min-[640px]:[margin-bottom:22px]">
          {[
            {label:'Total KPIs',  val:kpiData.overview.totalKPIs, color:'var(--t700)', bar:'var(--t400)'},
            {label:'On Track',    val:kpiData.overview.onTrack,   color:'#16a34a',     bar:'#22c55e'    },
            {label:'At Risk',     val:kpiData.overview.atRisk,    color:'#b45309',     bar:'#f59e0b'    },
            {label:'Off Track',   val:kpiData.overview.offTrack,  color:'#dc2626',     bar:'#ef4444'    },
          ].map((s,i)=>(
            <div key={i} className="ov-card [background:#ffffff] [border-radius:20px] [padding:16px] [text-align:center] [border:1px_solid_rgba(20,184,166,.10)] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [position:relative] [overflow:hidden] [transition:transform_.2s,box-shadow_.2s] [border-left:4px_solid_#33ab9f] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,.14),0_4px_12px_rgba(13,148,136,.08)]" style={{'--bar':s.bar}}>
              <div className="ov-val [font-family:'Syne',sans-serif] [font-size:clamp(20px,3.5vw,26px)] [font-weight:800] [line-height:1] [margin-bottom:4px]" style={{color:s.color}}>{s.val}</div>
              <div className="ov-label [font-size:11px] [font-weight:500] [color:#64748b]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="toolbar [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:14px_16px] [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:18px] [gap:12px] [flex-wrap:wrap]">
          <div className="view-btns [display:flex] [gap:6px]">
            <button className={`vbtn ${viewType==='grid'?'vbtn-active':'vbtn-inactive'}`} onClick={()=>setViewType('grid')}>
              <FiGrid className="text-[12px]"/>Grid View
            </button>
            <button className={`vbtn ${viewType==='list'?'vbtn-active':'vbtn-inactive'}`} onClick={()=>setViewType('list')}>
              <FiList className="text-[12px]"/>List View
            </button>
          </div>
          <span className="toolbar-count [font-size:12px] [color:#64748b]">Showing {kpiData.metrics.length} metrics</span>
        </div>

        {/* KPI Cards */}
        <div className={viewType==='grid' ? 'kpi-grid' : ''} style={viewType==='list'?{display:'flex',flexDirection:'column',gap:12}:{}}>
          {kpiData.metrics.map(m=>(
            <div key={m.id} className="kpi-card [background:#ffffff] [border-radius:20px] [padding:18px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [transition:all_.2s] [position:relative] [overflow:hidden] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,.14),0_4px_12px_rgba(13,148,136,.08)]" style={{'--kbar':barColor(m.status)}}>
              <div className="kpi-card-top [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:10px] [gap:6px] [flex-wrap:wrap]">
                <span className={`status-badge ${statusCls(m.status)}`}>
                  {statusIcon(m.status)}{m.status.replace('-',' ')}
                </span>
                <span className="cat-tag [font-size:10px] [font-weight:600] [background:#f0fdfa] [color:#007a6e] [border:1px_solid_#99f6e4] [padding:3px_9px] [border-radius:20px] [white-space:nowrap]">{m.category}</span>
              </div>
              <p className="kpi-name [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:700] [color:#1e293b] [margin:0_0_3px]">{m.name}</p>
              <p className="kpi-desc [font-size:11px] [color:#64748b] [margin:0_0_12px] [line-height:1.4]">{m.description}</p>
              <div className="prog-meta [display:flex] [justify-content:space-between] [font-size:11px] [margin-bottom:5px]">
                <span className="prog-label [color:#475569]">Progress</span>
                <span className="prog-nums [font-weight:700] [color:#334155]">{m.current} / {m.target}</span>
              </div>
              <div className="prog-track [width:100%] [height:6px] [background:#f0fdfa] [border-radius:3px] [overflow:hidden] [border:1px_solid_#ccfbf1] [margin-bottom:14px]">
                <div className="prog-fill [height:100%] [border-radius:3px] [transition:width_.5s_ease]" style={{
                  width:`${Math.min((m.current/m.target)*100,100)}%`,
                  background:progColor(m.current,m.target)
                }}/>
              </div>
              <div className="kpi-stats [display:flex] [align-items:center] [justify-content:space-between]">
                <div>
                  <div className="stat-curr [font-family:'Syne',sans-serif] [font-size:clamp(18px,3vw,22px)] [font-weight:800] [color:#1e293b] [line-height:1]">{m.current}%</div>
                  <div className="stat-curr-label [font-size:10px] [color:#94a3b8] [margin-top:2px]">Current</div>
                </div>
                <div>
                  <div className="stat-tgt [font-size:14px] [font-weight:700] [color:#475569] [text-align:center] [line-height:1]">{m.target}%</div>
                  <div className="stat-tgt-label [font-size:10px] [color:#94a3b8] [margin-top:2px] [text-align:center]">Target</div>
                </div>
                <div className="text-right">
                  <div className="stat-chg [display:flex] [align-items:center] [gap:3px] [font-size:12px] [font-weight:700]" style={{color:m.trend==='up'?'#16a34a':'#dc2626',justifyContent:'flex-end'}}>
                    {m.trend==='up'
                      ? <FiArrowUp className="text-[12px]"/>
                      : <FiArrowDown className="text-[12px]"/>}
                    {m.change}%
                  </div>
                  <div className="stat-chg-label [font-size:10px] [color:#94a3b8] [text-align:right] [margin-top:2px]">Change</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="sum-card [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:20px] [margin-top:18px]">
          <h2 className="sum-title [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0_0_16px]"><span className="sum-ticon [width:27px] [height:27px] [border-radius:7px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:12px]"><FiBarChart2/></span>Performance Summary</h2>
          <div className="sum-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:10px] min-[640px]:[grid-template-columns:repeat(4,1fr)] min-[640px]:[gap:14px]">
            {[
              {val:'67%', label:'KPIs Exceeding Target',       bg:'var(--t50)',  border:'var(--t200)', vc:'var(--t700)',  lc:'var(--t600)'},
              {val:'92%', label:'Overall Achievement Rate',    bg:'#ecfeff',     border:'#a5f3fc',     vc:'#009788',     lc:'#0891b2'    },
              {val:'15%', label:'Quarter-over-Quarter Growth', bg:'#faf5ff',     border:'#e9d5ff',     vc:'#7c3aed',     lc:'#6d28d9'    },
              {val:'8.2', label:'Average Performance Score',   bg:'#fff7ed',     border:'#fed7aa',     vc:'#c2410c',     lc:'#ea580c'    },
            ].map((s,i)=>(
              <div key={i} className="sum-tile [padding:14px_12px] [border-radius:14px] [text-align:center] [border:1px_solid_transparent] [transition:all_.2s] hover:[transform:translateY(-2px)] hover:[box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)]" style={{background:s.bg,borderColor:s.border}}>
                <div className="sum-val [font-family:'Syne',sans-serif] [font-size:clamp(18px,3vw,22px)] [font-weight:800] [line-height:1] [margin-bottom:4px]" style={{color:s.vc}}>{s.val}</div>
                <div className="sum-label [font-size:11px] [font-weight:500]" style={{color:s.lc}}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default KPIMetrics;