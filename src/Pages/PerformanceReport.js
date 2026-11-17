import React, { useState } from 'react';
import {
  FiTrendingUp, FiBarChart2, FiTarget, FiAward,
  FiCalendar, FiDownload, FiEye, FiUsers,
  FiStar, FiActivity, FiZap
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
.pr-root::before{content:"";position:fixed;top:-180px;right:-180px;width:540px;height:540px;
    background:radial-gradient(circle,rgba(20,184,166,.09) 0%,transparent 70%);pointer-events:none;z-index:0;}
.pr-root::after{content:"";position:fixed;bottom:-140px;left:-140px;width:460px;height:460px;
    background:radial-gradient(circle,rgba(13,148,136,.07) 0%,transparent 70%);pointer-events:none;z-index:0;}
.panel::before{content:"";position:absolute;top:-35px;right:-35px;
    width:120px;height:120px;background:rgba(255,255,255,.07);border-radius:50%;}
`;

const performanceData = {
  overallScore: 87,
  metrics: { productivity:92, quality:88, efficiency:85, teamwork:90, innovation:82 },
  trend: [
    { month:'Jan', score:78 }, { month:'Feb', score:82 }, { month:'Mar', score:85 },
    { month:'Apr', score:87 }, { month:'May', score:90 }, { month:'Jun', score:87 }
  ],
  achievements: [
    { id:1, title:'Top Performer',    description:'Ranked #1 in team for Q2',         date:'2024-06-30', points:100 },
    { id:2, title:'Quality Champion', description:'Zero defects in deliverables',      date:'2024-06-15', points:75  },
    { id:3, title:'Team Player',      description:'Recognized for collaboration',      date:'2024-05-28', points:50  },
  ],
  comparison: { teamAverage:79, companyAverage:75, yourRank:2, totalEmployees:45 }
};

const metricColor = v => v >= 90 ? '#22c55e' : v >= 80 ? '#f59e0b' : '#ef4444';
const fmtDate = d => new Date(d).toLocaleDateString('en-GB',{day:'2-digit',month:'short'});

const PerformanceReport = () => {
  const [timeRange, setTimeRange] = useState('quarter');

  return (
    <div className="pr-root [font-family:'DM_Sans',sans-serif] [min-height:100vh] [background:linear-gradient(135deg,#f0fdfa_0%,#e6faf7_40%,#f0fdf9_70%,#ecfdf5_100%)] [position:relative] [overflow-x:hidden]">
      <style>{style}</style>
      <div className="pr-inner [position:relative] [z-index:1] [max-width:1280px] [margin:0_auto] [padding:20px_14px_64px] min-[480px]:[padding:24px_18px_64px] min-[640px]:[padding:32px_24px_72px] min-[1024px]:[padding:40px_40px_80px]">

        {/* Header */}
        <div className="pr-hdr [display:flex] [flex-direction:column] [gap:14px] [margin-bottom:28px] min-[600px]:[flex-direction:row] min-[600px]:[align-items:flex-start] min-[600px]:[justify-content:space-between]">
          <div>
            <h1 className="pr-title [font-family:'Syne',sans-serif] [font-size:clamp(20px,4vw,30px)] [font-weight:800] [color:#115e59] [letter-spacing:-.5px] [display:flex] [align-items:center] [gap:10px] [margin:0_0_4px]"><span className="pr-ticon [width:38px] [height:38px] [background:linear-gradient(135deg,#33ab9f,#009788)] [border-radius:11px] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:17px] [box-shadow:0_4px_14px_rgba(13,148,136,.30)] [flex-shrink:0]"><FiActivity /></span>Performance Report</h1>
            <p className="pr-sub [font-size:13px] [color:#64748b] [margin:0]">Comprehensive analysis of your work performance and achievements</p>
          </div>
          <div className="hdr-acts [display:flex] [gap:10px] [flex-wrap:wrap]">
            <select className="sel [padding:10px_32px_10px_14px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:500] [color:#475569] [background:#f8fffe] [outline:none] [cursor:pointer] [transition:all_.2s] [appearance:none] [-webkit-appearance:none] [background-image:url('data:image/svg+xml,%3Csvg_xmlns='http://www.w3.org/2000/svg'_width='12'_height='12'_viewBox='0_0_24_24'_fill='none'_stroke='%230d9488'_stroke-width='2'%3E%3Cpath_d='M6_9l6_6_6-6'/%3E%3C/svg%3E')] [background-repeat:no-repeat] [background-position:right_10px_center] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)]" value={timeRange} onChange={e=>setTimeRange(e.target.value)}>
              <option value="month">Last Month</option>
              <option value="quarter">Last Quarter</option>
              <option value="year">Last Year</option>
            </select>
            <button className="btn-exp [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:10px_18px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_4px_14px_rgba(13,148,136,.28)] [white-space:nowrap] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,.38)]" onClick={()=>alert('Exported!')}><FiDownload className="text-[13px]"/>Export PDF</button>
          </div>
        </div>

        <div className="main-grid [display:grid] [grid-template-columns:1fr] [gap:18px] min-[1024px]:[grid-template-columns:1fr_300px] min-[1024px]:[gap:22px] min-[1024px]:[align-items:start]">
          <div className="flex flex-col gap-[18px]">

            {/* Overall Score */}
            <div className="card cp [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:20px] min-[480px]:[padding:22px_24px]">
              <div className="score-top [display:flex] [align-items:flex-start] [justify-content:space-between] [flex-wrap:wrap] [gap:12px] [margin-bottom:18px]">
                <h2 className="card-title m-[0px] [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0_0_18px]"><span className="cticon [width:27px] [height:27px] [border-radius:7px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:12px]"><FiBarChart2/></span>Overall Performance Score</h2>
                <div className="text-right">
                  <div className="score-num [font-family:'Syne',sans-serif] [font-size:clamp(28px,5vw,36px)] [font-weight:800] [color:#007a6e] [line-height:1]">{performanceData.overallScore}<span className="text-[clamp(14px,2vw,18px)] text-[#94a3b8] font-semibold">/100</span></div>
                  <div className="score-sub [font-size:11px] [color:#64748b] [margin-top:3px]">Current Rating</div>
                </div>
              </div>
              <div className="metrics-grid [display:grid] [grid-template-columns:repeat(2,1fr)] [gap:10px] min-[480px]:[grid-template-columns:repeat(3,1fr)] min-[640px]:[grid-template-columns:repeat(5,1fr)]">
                {Object.entries(performanceData.metrics).map(([k,v])=>(
                  <div key={k} className="metric-tile [text-align:center] [padding:12px_8px] [border-radius:14px] [background:#f0fdfa] [border:1px_solid_#ccfbf1] [transition:all_.2s] hover:[transform:translateY(-2px)] hover:[box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)]">
                    <div className="metric-val [font-family:'Syne',sans-serif] [font-size:clamp(18px,3vw,22px)] [font-weight:800] [line-height:1] [margin-bottom:4px]" style={{color:metricColor(v)}}>{v}</div>
                    <div className="metric-key [font-size:11px] [color:#64748b] [font-weight:500] [text-transform:capitalize] [margin-bottom:6px]">{k}</div>
                    <div className="metric-bar [width:100%] [height:5px] [background:#ccfbf1] [border-radius:3px] [overflow:hidden]"><div className="metric-fill [height:100%] [border-radius:3px] [transition:width_.5s_ease]" style={{width:`${v}%`,background:metricColor(v)}}/></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trend Chart */}
            <div className="card cp [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:20px] min-[480px]:[padding:22px_24px]">
              <h2 className="card-title [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0_0_18px]"><span className="cticon [width:27px] [height:27px] [border-radius:7px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:12px]"><FiTrendingUp/></span>Performance Trend</h2>
              <div className="chart-wrap [display:flex] [align-items:flex-end] [justify-content:space-between] [gap:4px] [height:140px] [padding-bottom:24px] [margin-top:6px] min-[480px]:[gap:6px] min-[480px]:[height:160px]">
                {performanceData.trend.map((m,i)=>(
                  <div key={i} className="chart-col [display:flex] [flex-direction:column] [align-items:center] [flex:1] [height:100%] [justify-content:flex-end]">
                    <div className="chart-outer [width:100%] [background:#f0fdfa] [border-radius:5px_5px_0_0] [border:1px_solid_#ccfbf1] [display:flex] [flex-direction:column] [justify-content:flex-end] [height:110px] [overflow:hidden] min-[480px]:[height:130px]"><div className="chart-fill [background:linear-gradient(to_top,#009788,#33ab9f)] [border-radius:4px_4px_0_0] [transition:height_.6s_ease]" style={{height:`${m.score}%`}}/></div>
                    <div className="chart-score [font-size:10px] [font-weight:700] [color:#007a6e] [margin-top:4px] min-[480px]:[font-size:11px]">{m.score}</div>
                    <div className="chart-month [font-size:9px] [color:#94a3b8] [font-weight:500] [margin-top:1px] min-[480px]:[font-size:10px]">{m.month}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="card cp [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:20px] min-[480px]:[padding:22px_24px]">
              <h2 className="card-title [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0_0_18px]"><span className="cticon [width:27px] [height:27px] [border-radius:7px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:12px]"><FiAward/></span>Recent Achievements</h2>
              <div className="ach-list [display:flex] [flex-direction:column] [gap:10px]">
                {performanceData.achievements.map(a=>(
                  <div key={a.id} className="ach-item [display:flex] [flex-direction:column] [gap:10px] [padding:14px] [border-radius:14px] [background:linear-gradient(135deg,#fffbeb,#fef3c7)] [border:1px_solid_#fde68a] [transition:all_.2s] min-[440px]:[flex-direction:row] min-[440px]:[align-items:center] min-[440px]:[justify-content:space-between] hover:[transform:translateY(-1px)] hover:[box-shadow:0_4px_14px_rgba(245,158,11,.18)]">
                    <div className="ach-left [display:flex] [align-items:center] [gap:12px]">
                      <div className="ach-icon [width:36px] [height:36px] [border-radius:10px] [background:rgba(251,191,36,.15)] [display:flex] [align-items:center] [justify-content:center] [font-size:15px] [color:#d97706] [flex-shrink:0]"><FiStar/></div>
                      <div>
                        <div className="ach-name [font-size:13px] [font-weight:700] [color:#1e293b]">{a.title}</div>
                        <div className="ach-desc [font-size:11px] [color:#64748b] [margin-top:2px]">{a.description}</div>
                      </div>
                    </div>
                    <div className="ach-right [text-align:left] [flex-shrink:0] min-[440px]:[text-align:right]">
                      <div className="ach-pts [font-family:'Syne',sans-serif] [font-size:16px] [font-weight:800] [color:#d97706]">+{a.points} pts</div>
                      <div className="ach-date [font-size:11px] [color:#94a3b8] [margin-top:2px]">{fmtDate(a.date)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="sidebar [display:flex] [flex-direction:column] [gap:16px]">

            {/* Comparison */}
            <div className="card cp [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:20px] min-[480px]:[padding:22px_24px]">
              <h3 className="card-title [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0_0_18px]"><span className="cticon [width:27px] [height:27px] [border-radius:7px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:12px]"><FiUsers/></span>Performance Comparison</h3>
              {[
                {label:'Your Score',       val:performanceData.overallScore,             bg:'var(--t50)',  border:'var(--t200)', color:'var(--t700)'},
                {label:'Team Average',     val:performanceData.comparison.teamAverage,   bg:'var(--sur2)', border:'var(--t100)', color:'var(--s700)'},
                {label:'Company Average',  val:performanceData.comparison.companyAverage,bg:'var(--sur2)', border:'var(--t100)', color:'var(--s700)'},
              ].map((r,i)=>(
                <div key={i} className="cmp-row [display:flex] [align-items:center] [justify-content:space-between] [padding:10px_12px] [border-radius:8px] [margin-bottom:8px] last:[margin-bottom:0]" style={{background:r.bg,border:`1px solid ${r.border}`}}>
                  <span className="cmp-label [font-size:12px] [color:#475569] [font-weight:500]">{r.label}</span>
                  <span className="cmp-val [font-size:14px] [font-weight:800]" style={{color:r.color}}>{r.val}</span>
                </div>
              ))}
              <div className="cmp-divider [height:1px] [background:#ccfbf1] [margin:8px_0]"/>
              <div className="flex items-center justify-between p-[6px_0]">
                <span className="text-xs text-[#475569] font-medium">Your Rank</span>
                <span className="text-sm font-extrabold text-[#16a34a]">
                  #{performanceData.comparison.yourRank} of {performanceData.comparison.totalEmployees}
                </span>
              </div>
            </div>

            {/* Strengths */}
            <div className="panel panel-emerald [border-radius:20px] [padding:18px_16px] [color:#fff] [position:relative] [overflow:hidden] min-[480px]:[padding:20px] [background:linear-gradient(135deg,#059669,#007a6e)] [box-shadow:0_6px_24px_rgba(5,150,105,.25)]">
              <p className="panel-title [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:700] [margin:0_0_12px] [position:relative] [z-index:1]">Key Strengths</p>
              <div className="panel-list [display:flex] [flex-direction:column] [gap:9px] [position:relative] [z-index:1]">
                {[
                  {icon:<FiTrendingUp className="text-[#6ee7b7] text-[13px] shrink-0"/>, text:'Consistently exceeds productivity targets'},
                  {icon:<FiUsers className="text-[#6ee7b7] text-[13px] shrink-0"/>,      text:'Excellent team collaboration skills'},
                  {icon:<FiTarget className="text-[#a5f3fc] text-[13px] shrink-0"/>,     text:'Strong problem-solving abilities'},
                  {icon:<FiStar className="text-[#fde68a] text-[13px] shrink-0"/>,       text:'High quality of work delivery'},
                ].map((item,i)=>(
                  <div key={i} className="panel-item [display:flex] [align-items:flex-start] [gap:8px] [font-size:12px] [color:rgba(255,255,255,.9)] [line-height:1.45]">{item.icon}<span>{item.text}</span></div>
                ))}
              </div>
            </div>

            {/* Improvement */}
            <div className="panel panel-teal [border-radius:20px] [padding:18px_16px] [color:#fff] [position:relative] [overflow:hidden] min-[480px]:[padding:20px] [background:linear-gradient(135deg,#14b8a6,#007a6e)] [box-shadow:0_6px_24px_rgba(13,148,136,.30)]">
              <p className="panel-title [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:700] [margin:0_0_12px] [position:relative] [z-index:1]">Areas for Improvement</p>
              <div className="panel-list [display:flex] [flex-direction:column] [gap:9px] [position:relative] [z-index:1]">
                {['Documentation consistency','Cross-team communication','Innovation initiative'].map((t,i)=>(
                  <div key={i} className="panel-item [display:flex] [align-items:flex-start] [gap:8px] [font-size:12px] [color:rgba(255,255,255,.9)] [line-height:1.45]"><div className="panel-dot [width:6px] [height:6px] [border-radius:50%] [background:rgba(255,255,255,.6)] [margin-top:4px] [flex-shrink:0]"/><span>{t}</span></div>
                ))}
              </div>
            </div>

            {/* Manager Feedback */}
            <div className="card cp [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:20px] min-[480px]:[padding:22px_24px]">
              <h3 className="card-title [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0_0_18px]"><span className="cticon [width:27px] [height:27px] [border-radius:7px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:12px]"><FiStar/></span>Manager's Feedback</h3>
              <div className="feedback-box [background:linear-gradient(135deg,#fffbeb,#fef3c7)] [border:1.5px_solid_#fde68a] [border-radius:14px] [padding:14px]">
                <p className="feedback-text [font-size:12px] [color:#334155] [font-style:italic] [line-height:1.6] [margin:0_0_10px]">
                  "Excellent performance this quarter! Your productivity and quality metrics are outstanding.
                  Continue focusing on innovation and cross-team collaboration to reach the next level."
                </p>
                <div className="feedback-meta [display:flex] [align-items:center] [justify-content:space-between] [font-size:11px]">
                  <span className="feedback-name [color:#475569] [font-weight:600]">— Priya Sharma</span>
                  <span className="feedback-role [color:#94a3b8]">Reporting Manager</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceReport;