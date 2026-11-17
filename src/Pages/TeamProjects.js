import React, { useState } from 'react';
import {
  FiFolder, FiPlus, FiSearch, FiCalendar, FiUsers, FiBarChart2,
  FiMoreVertical, FiEdit, FiEye, FiDownload,
  FiClock, FiCheckCircle, FiAlertCircle, FiPause
} from 'react-icons/fi';

const style = `
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@600;700;800&display=swap");
:root {
    --t50:#f0fdfa;--t100:#ccfbf1;--t200:#99f6e4;--t300:#5eead4;--t400:#33ab9f;
    --t500:#14b8a6;--t600:#009788;--t700:#007a6e;--t800:#115e59;
    --s400:#94a3b8;--s500:#64748b;--s600:#475569;--s700:#334155;--s800:#1e293b;
    --sur:#fff;--sur2:#f8fffe;
    --rsm:8px;--rmd:14px;--rlg:20px;
    --shmd:0 4px 16px rgba(13,148,136,.10),0 2px 6px rgba(13,148,136,.06);
    --shlg:0 10px 40px rgba(13,148,136,.14),0 4px 12px rgba(13,148,136,.08);
    --glow:0 0 0 3px rgba(20,184,166,.16);
  }
*{box-sizing:border-box;}
.tp-root::before{content:"";position:fixed;top:-180px;right:-180px;width:540px;height:540px;
    background:radial-gradient(circle,rgba(20,184,166,.09) 0%,transparent 70%);pointer-events:none;z-index:0;}
.tp-root::after{content:"";position:fixed;bottom:-140px;left:-140px;width:460px;height:460px;
    background:radial-gradient(circle,rgba(13,148,136,.07) 0%,transparent 70%);pointer-events:none;z-index:0;}
.search-input::placeholder{color:var(--s400);}
.proj-card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;
    background:var(--pbar,var(--t400));}
`;

const projects = [
  { id:1, name:'E-commerce Platform Redesign',       description:'Complete redesign of the company e-commerce platform with modern UI/UX',        status:'in-progress', priority:'high',   startDate:'2024-01-15', endDate:'2024-06-30', progress:65,  teamMembers:8, budget:'$125K', tasks:{total:48,completed:31,pending:17}, technologies:['React','Node.js','MongoDB','AWS'],              manager:'Priya Sharma'  },
  { id:2, name:'Mobile App Development',             description:'Build a cross-platform mobile application for customer engagement',              status:'planning',    priority:'high',   startDate:'2024-03-01', endDate:'2024-09-15', progress:20,  teamMembers:6, budget:'$95K',  tasks:{total:36,completed:7, pending:29}, technologies:['React Native','Firebase','Redux'],              manager:'Rajesh Kumar'  },
  { id:3, name:'Data Analytics Dashboard',           description:'Develop an interactive dashboard for business intelligence and analytics',       status:'completed',   priority:'medium', startDate:'2023-11-10', endDate:'2024-02-28', progress:100, teamMembers:4, budget:'$75K',  tasks:{total:28,completed:28,pending:0},  technologies:['Python','D3.js','PostgreSQL','Tableau'],        manager:'Mike Johnson'  },
  { id:4, name:'CRM System Upgrade',                 description:'Upgrade and migrate the existing CRM system to latest version',                 status:'on-hold',     priority:'medium', startDate:'2024-02-01', endDate:'2024-07-15', progress:35,  teamMembers:5, budget:'$85K',  tasks:{total:42,completed:15,pending:27}, technologies:['Salesforce','Apex','Integration APIs'],         manager:'Amit Verma'    },
  { id:5, name:'AI Chatbot Implementation',          description:'Implement AI-powered chatbot for customer support automation',                  status:'in-progress', priority:'high',   startDate:'2024-03-20', endDate:'2024-08-10', progress:45,  teamMembers:7, budget:'$110K', tasks:{total:52,completed:23,pending:29}, technologies:['Python','TensorFlow','NLP','Dialogflow'],       manager:'Neha Gupta'    },
  { id:6, name:'Website Performance Optimization',   description:'Optimize website performance and improve core web vitals scores',              status:'in-progress', priority:'low',    startDate:'2024-04-01', endDate:'2024-05-30', progress:80,  teamMembers:3, budget:'$35K',  tasks:{total:18,completed:14,pending:4},  technologies:['Next.js','CDN','Lighthouse','Webpack'],         manager:'Anjali Singh'  },
];

const statusInfo = s => ({
  completed:   {cls:'st-completed', icon:<FiCheckCircle className="text-[10px] text-[#22c55e]"/>, bar:'var(--t400)'  },
  'in-progress':{cls:'st-progress', icon:<FiBarChart2   className="text-[10px] text-[#06b6d4]"/>, bar:'#06b6d4'      },
  planning:    {cls:'st-planning',  icon:<FiClock       className="text-[10px] text-[#f59e0b]"/>, bar:'#f59e0b'      },
  'on-hold':   {cls:'st-hold',      icon:<FiPause       className="text-[10px] text-[#f97316]"/>, bar:'#f97316'      },
}[s]||{cls:'st-progress',icon:null,bar:'var(--t400)'});

const priCls = p => ({high:'pri-high',medium:'pri-med',low:'pri-low'}[p]||'pri-med');
const progColor = p => p>=80?'var(--t500)':p>=50?'#f59e0b':'#ef4444';
const fmtDate = d => new Date(d).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});

const TeamProjects = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const filtered = projects.filter(p => {
    const s = searchTerm.toLowerCase();
    return (p.name.toLowerCase().includes(s) || p.description.toLowerCase().includes(s))
      && (statusFilter==='all' || p.status===statusFilter)
      && (priorityFilter==='all' || p.priority===priorityFilter);
  });

  return (
    <div className="tp-root [font-family:'DM_Sans',sans-serif] [min-height:100vh] [background:linear-gradient(135deg,#f0fdfa_0%,#e6faf7_40%,#f0fdf9_70%,#ecfdf5_100%)] [position:relative] [overflow-x:hidden]">
      <style>{style}</style>
      <div className="tp-inner [position:relative] [z-index:1] [max-width:1280px] [margin:0_auto] [padding:20px_14px_64px] min-[480px]:[padding:24px_18px_64px] min-[640px]:[padding:32px_24px_72px] min-[1024px]:[padding:40px_40px_80px]">

        {/* Header */}
        <div className="tp-hdr [display:flex] [flex-direction:column] [gap:14px] [margin-bottom:24px] min-[600px]:[flex-direction:row] min-[600px]:[align-items:flex-start] min-[600px]:[justify-content:space-between]">
          <div>
            <h1 className="tp-title [font-family:'Syne',sans-serif] [font-size:clamp(20px,4vw,30px)] [font-weight:800] [color:#115e59] [letter-spacing:-.5px] [display:flex] [align-items:center] [gap:10px] [margin:0_0_4px]"><span className="tp-ticon [width:38px] [height:38px] [background:linear-gradient(135deg,#33ab9f,#009788)] [border-radius:11px] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:17px] [box-shadow:0_4px_14px_rgba(13,148,136,.30)] [flex-shrink:0]"><FiFolder/></span>Team Projects</h1>
            <p className="tp-sub [font-size:13px] [color:#64748b] [margin:0]">Manage and track all team projects and their progress</p>
          </div>
          <div className="hdr-acts [display:flex] [gap:10px] [flex-wrap:wrap]">
            <button className="btn-new [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:10px_18px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_4px_14px_rgba(13,148,136,.28)] [white-space:nowrap] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,.38)]"><FiPlus className="text-sm"/>New Project</button>
            <button className="btn-exp [display:inline-flex] [align-items:center] [gap:7px] [background:#f0fdfa] [color:#007a6e] [border:1.5px_solid_#99f6e4] [border-radius:8px] [padding:9px_16px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] hover:[background:#ccfbf1]" onClick={()=>alert('Exported!')}><FiDownload className="text-[13px]"/>Export</button>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid [display:grid] [grid-template-columns:repeat(2,1fr)] [gap:10px] [margin-bottom:18px] min-[640px]:[grid-template-columns:repeat(4,1fr)] min-[640px]:[gap:14px] min-[640px]:[margin-bottom:22px]">
          {[
            {label:'Total Projects', val:projects.length,                                     color:'var(--t700)', bar:'var(--t400)'},
            {label:'In Progress',    val:projects.filter(p=>p.status==='in-progress').length, color:'#009788',     bar:'#06b6d4'    },
            {label:'Completed',      val:projects.filter(p=>p.status==='completed').length,   color:'#16a34a',     bar:'#22c55e'    },
            {label:'High Priority',  val:projects.filter(p=>p.priority==='high').length,      color:'#dc2626',     bar:'#ef4444'    },
          ].map((s,i)=>(
            <div key={i} className="stat-card [background:#fff] [border-radius:20px] [padding:16px] [text-align:center] [border:1px_solid_rgba(20,184,166,.10)] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border-left:4px_solid_#33ab9f] [transition:transform_.2s,box-shadow_.2s] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,.14),0_4px_12px_rgba(13,148,136,.08)]" style={{'--bar':s.bar}}>
              <div className="stat-val [font-family:'Syne',sans-serif] [font-size:clamp(20px,3.5vw,26px)] [font-weight:800] [line-height:1] [margin-bottom:4px]" style={{color:s.color}}>{s.val}</div>
              <div className="stat-label [font-size:11px] [font-weight:500] [color:#64748b]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="filter-bar [background:#fff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:14px_16px] [margin-bottom:18px] [display:flex] [flex-direction:column] [gap:12px] min-[768px]:[flex-direction:row] min-[768px]:[align-items:center] min-[768px]:[justify-content:space-between]">
          <div className="search-wrap [position:relative] [flex:1] [min-width:0]">
            <FiSearch className="search-icon [position:absolute] [left:13px] [top:50%] [transform:translateY(-50%)] [color:#33ab9f] [font-size:14px] [pointer-events:none]"/>
            <input className="search-input [width:100%] [padding:10px_14px_10px_40px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)] focus:[background:#fff]" type="text"
              placeholder="Search projects by name or description…"
              value={searchTerm} onChange={e=>setSearchTerm(e.target.value)}/>
          </div>
          <div className="filter-selects [display:flex] [flex-wrap:wrap] [gap:8px]">
            <select className="sel [padding:9px_30px_9px_13px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:12px] [font-weight:500] [color:#475569] [background:#f8fffe] [outline:none] [cursor:pointer] [transition:all_.2s] [appearance:none] [-webkit-appearance:none] [background-image:url('data:image/svg+xml,%3Csvg_xmlns='http://www.w3.org/2000/svg'_width='11'_height='11'_viewBox='0_0_24_24'_fill='none'_stroke='%230d9488'_stroke-width='2'%3E%3Cpath_d='M6_9l6_6_6-6'/%3E%3C/svg%3E')] [background-repeat:no-repeat] [background-position:right_9px_center] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)]" value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}>
              <option value="all">All Status</option>
              <option value="planning">Planning</option>
              <option value="in-progress">In Progress</option>
              <option value="on-hold">On Hold</option>
              <option value="completed">Completed</option>
            </select>
            <select className="sel [padding:9px_30px_9px_13px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:12px] [font-weight:500] [color:#475569] [background:#f8fffe] [outline:none] [cursor:pointer] [transition:all_.2s] [appearance:none] [-webkit-appearance:none] [background-image:url('data:image/svg+xml,%3Csvg_xmlns='http://www.w3.org/2000/svg'_width='11'_height='11'_viewBox='0_0_24_24'_fill='none'_stroke='%230d9488'_stroke-width='2'%3E%3Cpath_d='M6_9l6_6_6-6'/%3E%3C/svg%3E')] [background-repeat:no-repeat] [background-position:right_9px_center] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)]" value={priorityFilter} onChange={e=>setPriorityFilter(e.target.value)}>
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="projects-grid [display:grid] [grid-template-columns:1fr] [gap:14px] min-[640px]:[grid-template-columns:repeat(2,1fr)] min-[1100px]:[grid-template-columns:repeat(3,1fr)]">
            {filtered.map(p=>{
              const si = statusInfo(p.status);
              return (
                <div key={p.id} className="proj-card [background:#fff] [border-radius:20px] [padding:18px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [transition:all_.2s] [position:relative] [overflow:hidden] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,.14),0_4px_12px_rgba(13,148,136,.08)]" style={{'--pbar':si.bar}}>
                  <div className="proj-top [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:10px] [flex-wrap:wrap] [gap:6px]">
                    <div className="badge-left [display:flex] [align-items:center] [gap:5px]">
                      <span className={`status-badge ${si.cls}`}>{si.icon}{p.status.replace(/-/g,' ')}</span>
                    </div>
                    <div className="badge-right [display:flex] [align-items:center] [gap:5px]">
                      <span className={`pri-badge ${priCls(p.priority)}`}>{p.priority}</span>
                      <button className="more-btn [background:none] [border:none] [cursor:pointer] [color:#94a3b8] [font-size:15px] [padding:3px] [border-radius:5px] [display:flex] [align-items:center] hover:[background:#f0fdfa] hover:[color:#009788]"><FiMoreVertical/></button>
                    </div>
                  </div>

                  <h3 className="proj-name [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:700] [color:#1e293b] [margin:0_0_5px]">{p.name}</h3>
                  <p className="proj-desc [font-size:12px] [color:#64748b] [margin:0_0_12px] [line-height:1.45] [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] [overflow:hidden]">{p.description}</p>

                  <div className="prog-meta [display:flex] [justify-content:space-between] [font-size:11px] [margin-bottom:5px]">
                    <span className="text-[11px] text-[#475569]">Progress</span>
                    <span className="text-[11px] font-bold text-[#334155]">{p.progress}%</span>
                  </div>
                  <div className="prog-track [width:100%] [height:6px] [background:#f0fdfa] [border-radius:3px] [overflow:hidden] [border:1px_solid_#ccfbf1] [margin-bottom:12px]">
                    <div className="prog-fill [height:100%] [border-radius:3px] [transition:width_.5s_ease]" style={{width:`${p.progress}%`,background:progColor(p.progress)}}/>
                  </div>

                  <div className="proj-stats [display:grid] [grid-template-columns:repeat(3,1fr)] [gap:4px] [text-align:center] [margin-bottom:12px] [padding:10px_0] [border-top:1px_solid_#f0fdfa] [border-bottom:1px_solid_#f0fdfa]">
                    <div>
                      <div className="ps-val [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:800] [color:#1e293b] [line-height:1] [margin-bottom:2px]">{p.tasks.completed}/{p.tasks.total}</div>
                      <div className="ps-label [font-size:9px] [color:#94a3b8] [font-weight:500]">Tasks</div>
                    </div>
                    <div>
                      <div className="ps-val flex items-center justify-center gap-[3px] [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:800] [color:#1e293b] [line-height:1] [margin-bottom:2px]">
                        <FiUsers className="text-[10px] text-[#14b8a6]"/>{p.teamMembers}
                      </div>
                      <div className="ps-label [font-size:9px] [color:#94a3b8] [font-weight:500]">Team</div>
                    </div>
                    <div>
                      <div className="ps-val text-[#007a6e] [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:800] [color:#1e293b] [line-height:1] [margin-bottom:2px]" >{p.budget}</div>
                      <div className="ps-label [font-size:9px] [color:#94a3b8] [font-weight:500]">Budget</div>
                    </div>
                  </div>

                  <div className="tech-wrap [display:flex] [flex-wrap:wrap] [gap:4px] [margin-bottom:12px]">
                    {p.technologies.slice(0,3).map((t,i)=><span key={i} className="tech-tag [padding:2px_8px] [background:#f0fdfa] [color:#007a6e] [border:1px_solid_#99f6e4] [border-radius:20px] [font-size:10px] [font-weight:600]">{t}</span>)}
                    {p.technologies.length>3&&<span className="tech-more [padding:2px_8px] [background:#f8fffe] [color:#64748b] [border:1px_solid_] [border-radius:20px] [font-size:10px] [font-weight:600]">+{p.technologies.length-3}</span>}
                  </div>

                  <div className="proj-footer [display:flex] [align-items:center] [justify-content:space-between] [padding-top:10px] [border-top:1px_solid_#f0fdfa] [margin-bottom:10px] [flex-wrap:wrap] [gap:6px]">
                    <div className="footer-date [display:flex] [align-items:center] [gap:5px] [font-size:11px] [color:#64748b]">
                      <FiCalendar className="text-[11px] text-[#33ab9f]"/>
                      {fmtDate(p.endDate)}
                    </div>
                    <div>
                      <div className="footer-mgr-label [font-size:10px] [color:#94a3b8] [text-align:right]">Manager</div>
                      <div className="footer-mgr-name [font-size:12px] [font-weight:700] [color:#334155] [text-align:right]">{p.manager}</div>
                    </div>
                  </div>

                  <div className="card-actions [display:flex] [gap:6px]">
                    <button className="btn-view [flex:1] [display:flex] [align-items:center] [justify-content:center] [gap:5px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:8px] [font-family:'DM_Sans',sans-serif] [font-size:11px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_2px_8px_rgba(13,148,136,.22)] hover:[background:linear-gradient(135deg,#33ab9f,#14b8a6)]"><FiEye className="text-[11px]"/>View</button>
                    <button className="btn-edit-p [flex:1] [display:flex] [align-items:center] [justify-content:center] [gap:5px] [background:#f0fdfa] [color:#007a6e] [border:1.5px_solid_#99f6e4] [border-radius:8px] [padding:7px] [font-family:'DM_Sans',sans-serif] [font-size:11px] [font-weight:600] [cursor:pointer] [transition:all_.2s] hover:[background:#ccfbf1]"><FiEdit className="text-[11px]"/>Edit</button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty [background:#fff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:48px_24px] [text-align:center]">
            <div className="empty-icon [font-size:36px] [color:#5eead4] [margin-bottom:12px]"><FiFolder/></div>
            <p className="empty-title [font-family:'Syne',sans-serif] [font-size:16px] [font-weight:700] [color:#115e59] [margin:0_0_6px]">No projects found</p>
            <p className="empty-sub [font-size:13px] [color:#64748b] [margin:0_0_20px]">Try adjusting your search or filters</p>
            <button className="btn-new m-[0_auto] [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:10px_18px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_4px_14px_rgba(13,148,136,.28)] [white-space:nowrap] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,.38)]" >
              <FiPlus className="text-sm"/>Create New Project
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamProjects;