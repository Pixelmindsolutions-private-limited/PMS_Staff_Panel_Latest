import React, { useState } from 'react';
import {
  FiUsers, FiSearch, FiMail, FiMapPin, FiStar,
  FiMoreVertical, FiUserPlus, FiDownload, FiEdit, FiMessageSquare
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
.tm-root::before{content:"";position:fixed;top:-180px;right:-180px;width:540px;height:540px;
    background:radial-gradient(circle,rgba(20,184,166,.09) 0%,transparent 70%);pointer-events:none;z-index:0;}
.tm-root::after{content:"";position:fixed;bottom:-140px;left:-140px;width:460px;height:460px;
    background:radial-gradient(circle,rgba(13,148,136,.07) 0%,transparent 70%);pointer-events:none;z-index:0;}
.search-input::placeholder{color:var(--s400);}
.member-card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;
    background:linear-gradient(90deg,var(--t400),var(--t600));}
`;

const teamMembers = [
  { id:1, name:'Priya Sharma',   role:'Project Manager',    department:'Management', email:'priya.sharma@company.com',   location:'Bangalore', avatar:'PS', status:'active',   skills:['Leadership','Agile','Stakeholder Mgmt'],  projects:12, performance:95, availability:'available' },
  { id:2, name:'Rajesh Kumar',   role:'Senior Developer',   department:'Technology', email:'rajesh.kumar@company.com',   location:'Hyderabad', avatar:'RK', status:'active',   skills:['React','Node.js','AWS','MongoDB'],          projects:8,  performance:88, availability:'busy'      },
  { id:3, name:'Anjali Singh',   role:'UI/UX Designer',     department:'Design',     email:'anjali.singh@company.com',   location:'Mumbai',    avatar:'AS', status:'active',   skills:['Figma','Adobe XD','Prototyping','Research'],projects:6,  performance:92, availability:'available' },
  { id:4, name:'Mike Johnson',   role:'DevOps Engineer',    department:'Technology', email:'mike.johnson@company.com',   location:'Remote',    avatar:'MJ', status:'active',   skills:['Docker','Kubernetes','CI/CD','AWS'],        projects:10, performance:90, availability:'available' },
  { id:5, name:'Sneha Patel',    role:'QA Engineer',        department:'Quality',    email:'sneha.patel@company.com',    location:'Delhi',     avatar:'SP', status:'active',   skills:['Automation','Selenium','Jest','Cypress'],   projects:7,  performance:85, availability:'away'      },
  { id:6, name:'Amit Verma',     role:'Product Manager',    department:'Product',    email:'amit.verma@company.com',     location:'Bangalore', avatar:'AV', status:'active',   skills:['Product Strategy','Roadmapping','Analytics'],projects:9, performance:94, availability:'available' },
  { id:7, name:'Neha Gupta',     role:'Frontend Developer', department:'Technology', email:'neha.gupta@company.com',     location:'Pune',      avatar:'NG', status:'active',   skills:['React','TypeScript','Next.js','Tailwind'],  projects:5,  performance:87, availability:'busy'      },
  { id:8, name:'Rohit Mehta',    role:'Backend Developer',  department:'Technology', email:'rohit.mehta@company.com',    location:'Chennai',   avatar:'RM', status:'on-leave', skills:['Java','Spring Boot','MySQL','Microservices'],projects:6, performance:82, availability:'offline'   },
];

const departments = ['all','Technology','Design','Management','Quality','Product'];
const roles = ['all','Developer','Designer','Manager','Engineer'];

const availColor = a => ({available:'#22c55e',busy:'#f59e0b',away:'#f97316',offline:'#94a3b8'}[a]||'#94a3b8');
const perfColor = p => p>=90?'#16a34a':p>=80?'#d97706':'#dc2626';
const statusCls = s => ({active:'st-active','on-leave':'st-leave',inactive:'st-inactive'}[s]||'st-active');
const avatarGradients = [
  'linear-gradient(135deg,#33ab9f,#007a6e)',
  'linear-gradient(135deg,#06b6d4,#009788)',
  'linear-gradient(135deg,#8b5cf6,#6d28d9)',
  'linear-gradient(135deg,#f59e0b,#d97706)',
  'linear-gradient(135deg,#ec4899,#be185d)',
  'linear-gradient(135deg,#14b8a6,#009788)',
  'linear-gradient(135deg,#6366f1,#4338ca)',
  'linear-gradient(135deg,#22c55e,#15803d)',
];

const TeamMembers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');

  const filtered = teamMembers.filter(m => {
    const s = searchTerm.toLowerCase();
    const matchSearch = m.name.toLowerCase().includes(s) || m.role.toLowerCase().includes(s) || m.department.toLowerCase().includes(s);
    const matchDept = deptFilter==='all' || m.department===deptFilter;
    const matchRole = roleFilter==='all' || m.role.toLowerCase().includes(roleFilter.toLowerCase());
    return matchSearch && matchDept && matchRole;
  });

  return (
    <div className="tm-root [font-family:'DM_Sans',sans-serif] [min-height:100vh] [background:linear-gradient(135deg,#f0fdfa_0%,#e6faf7_40%,#f0fdf9_70%,#ecfdf5_100%)] [position:relative] [overflow-x:hidden]">
      <style>{style}</style>
      <div className="tm-inner [position:relative] [z-index:1] [max-width:1280px] [margin:0_auto] [padding:20px_14px_64px] min-[480px]:[padding:24px_18px_64px] min-[640px]:[padding:32px_24px_72px] min-[1024px]:[padding:40px_40px_80px]">

        {/* Header */}
        <div className="tm-hdr [display:flex] [flex-direction:column] [gap:14px] [margin-bottom:24px] min-[600px]:[flex-direction:row] min-[600px]:[align-items:flex-start] min-[600px]:[justify-content:space-between]">
          <div>
            <h1 className="tm-title [font-family:'Syne',sans-serif] [font-size:clamp(20px,4vw,30px)] [font-weight:800] [color:#115e59] [letter-spacing:-.5px] [display:flex] [align-items:center] [gap:10px] [margin:0_0_4px]"><span className="tm-ticon [width:38px] [height:38px] [background:linear-gradient(135deg,#33ab9f,#009788)] [border-radius:11px] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:17px] [box-shadow:0_4px_14px_rgba(13,148,136,.30)] [flex-shrink:0]"><FiUsers/></span>Team Members</h1>
            <p className="tm-sub [font-size:13px] [color:#64748b] [margin:0]">Manage and connect with your team members</p>
          </div>
          <div className="hdr-acts [display:flex] [gap:10px] [flex-wrap:wrap]">
            <button className="btn-add [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:10px_18px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_4px_14px_rgba(13,148,136,.28)] [white-space:nowrap] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,.38)]"><FiUserPlus className="text-sm"/>Add Member</button>
            <button className="btn-exp [display:inline-flex] [align-items:center] [gap:7px] [background:#f0fdfa] [color:#007a6e] [border:1.5px_solid_#99f6e4] [border-radius:8px] [padding:9px_16px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [white-space:nowrap] hover:[background:#ccfbf1]" onClick={()=>alert('Exported!')}><FiDownload className="text-[13px]"/>Export</button>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid [display:grid] [grid-template-columns:repeat(2,1fr)] [gap:10px] [margin-bottom:18px] min-[640px]:[grid-template-columns:repeat(4,1fr)] min-[640px]:[gap:14px] min-[640px]:[margin-bottom:22px]">
          {[
            {label:'Total Members', val:teamMembers.length,                                       color:'var(--t700)', bar:'var(--t400)'},
            {label:'Active',        val:teamMembers.filter(m=>m.status==='active').length,         color:'#16a34a',     bar:'#22c55e'    },
            {label:'Tech Team',     val:teamMembers.filter(m=>m.department==='Technology').length, color:'#009788',     bar:'#06b6d4'    },
            {label:'Total Projects',val:teamMembers.reduce((a,m)=>a+m.projects,0),                color:'#7c3aed',     bar:'#8b5cf6'    },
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
              placeholder="Search by name, role, or department…"
              value={searchTerm} onChange={e=>setSearchTerm(e.target.value)}/>
          </div>
          <div className="filter-selects [display:flex] [flex-wrap:wrap] [gap:8px]">
            <select className="sel [padding:9px_30px_9px_13px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:12px] [font-weight:500] [color:#475569] [background:#f8fffe] [outline:none] [cursor:pointer] [transition:all_.2s] [appearance:none] [-webkit-appearance:none] [background-image:url('data:image/svg+xml,%3Csvg_xmlns='http://www.w3.org/2000/svg'_width='11'_height='11'_viewBox='0_0_24_24'_fill='none'_stroke='%230d9488'_stroke-width='2'%3E%3Cpath_d='M6_9l6_6_6-6'/%3E%3C/svg%3E')] [background-repeat:no-repeat] [background-position:right_9px_center] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)]" value={deptFilter} onChange={e=>setDeptFilter(e.target.value)}>
              {departments.map(d=><option key={d} value={d}>{d==='all'?'All Departments':d}</option>)}
            </select>
            <select className="sel [padding:9px_30px_9px_13px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:12px] [font-weight:500] [color:#475569] [background:#f8fffe] [outline:none] [cursor:pointer] [transition:all_.2s] [appearance:none] [-webkit-appearance:none] [background-image:url('data:image/svg+xml,%3Csvg_xmlns='http://www.w3.org/2000/svg'_width='11'_height='11'_viewBox='0_0_24_24'_fill='none'_stroke='%230d9488'_stroke-width='2'%3E%3Cpath_d='M6_9l6_6_6-6'/%3E%3C/svg%3E')] [background-repeat:no-repeat] [background-position:right_9px_center] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)]" value={roleFilter} onChange={e=>setRoleFilter(e.target.value)}>
              {roles.map(r=><option key={r} value={r}>{r==='all'?'All Roles':r}</option>)}
            </select>
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="members-grid [display:grid] [grid-template-columns:1fr] [gap:14px] min-[480px]:[grid-template-columns:repeat(2,1fr)] min-[900px]:[grid-template-columns:repeat(3,1fr)] min-[1200px]:[grid-template-columns:repeat(4,1fr)]">
            {filtered.map((m,idx)=>(
              <div key={m.id} className="member-card [background:#fff] [border-radius:20px] [padding:18px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [transition:all_.2s] [position:relative] [overflow:hidden] hover:[transform:translateY(-3px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,.14),0_4px_12px_rgba(13,148,136,.08)]">
                <div className="card-top [display:flex] [align-items:flex-start] [justify-content:space-between] [margin-bottom:12px]">
                  <div className="card-top-left [display:flex] [align-items:center] [gap:10px] [flex:1] [min-width:0]">
                    <div className="avatar-wrap [position:relative] [flex-shrink:0]">
                      <div className="avatar [width:44px] [height:44px] [border-radius:50%] [background:linear-gradient(135deg,#33ab9f,#007a6e)] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:800]" style={{background:avatarGradients[idx%avatarGradients.length]}}>{m.avatar}</div>
                      <div className="avail-dot [position:absolute] [bottom:-1px] [right:-1px] [width:13px] [height:13px] [border-radius:50%] [border:2px_solid_#fff]" style={{background:availColor(m.availability)}}/>
                    </div>
                    <div className="min-w-0">
                      <div className="member-name [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:700] [color:#1e293b] [white-space:nowrap] [overflow:hidden] [text-overflow:ellipsis]">{m.name}</div>
                      <div className="member-role [font-size:11px] [color:#64748b] [margin-top:1px]">{m.role}</div>
                    </div>
                  </div>
                  <button className="more-btn [background:none] [border:none] [cursor:pointer] [color:#94a3b8] [font-size:15px] [padding:3px] [border-radius:5px] [flex-shrink:0] [display:flex] [align-items:center] hover:[background:#f0fdfa] hover:[color:#009788]"><FiMoreVertical/></button>
                </div>

                <div className="dept-row [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:10px]">
                  <span className="dept-tag [font-size:11px] [font-weight:600] [color:#007a6e] [background:#f0fdfa] [border:1px_solid_#99f6e4] [padding:3px_9px] [border-radius:20px]">{m.department}</span>
                  <span className={`status-badge ${statusCls(m.status)}`}>{m.status.replace('-',' ')}</span>
                </div>

                <div className="mb-[10px]">
                  <div className="contact-item [display:flex] [align-items:center] [gap:7px] [font-size:11px] [color:#475569] [margin-bottom:5px] last:[margin-bottom:0]">
                    <FiMail className="contact-icon [color:#33ab9f] [font-size:12px] [flex-shrink:0]"/><span className="contact-text [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap]">{m.email}</span>
                  </div>
                  <div className="contact-item [display:flex] [align-items:center] [gap:7px] [font-size:11px] [color:#475569] [margin-bottom:5px] last:[margin-bottom:0]">
                    <FiMapPin className="contact-icon [color:#33ab9f] [font-size:12px] [flex-shrink:0]"/><span className="contact-text [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap]">{m.location}</span>
                  </div>
                </div>

                <div className="skills-wrap [display:flex] [flex-wrap:wrap] [gap:4px] [margin:10px_0]">
                  {m.skills.slice(0,3).map((s,i)=><span key={i} className="skill-tag [padding:2px_8px] [background:#f0fdfa] [color:#007a6e] [border:1px_solid_#99f6e4] [border-radius:20px] [font-size:10px] [font-weight:600]">{s}</span>)}
                  {m.skills.length>3&&<span className="skill-more [padding:2px_8px] [background:#f8fffe] [color:#64748b] [border:1px_solid_] [border-radius:20px] [font-size:10px] [font-weight:600]">+{m.skills.length-3}</span>}
                </div>

                <div className="stats-row [display:grid] [grid-template-columns:repeat(3,1fr)] [gap:4px] [text-align:center] [margin:10px_0] [padding:10px_0] [border-top:1px_solid_#f0fdfa] [border-bottom:1px_solid_#f0fdfa]">
                  <div>
                    <div className="stat-item-val text-[#007a6e] [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:800] [line-height:1] [margin-bottom:2px]" >{m.projects}</div>
                    <div className="stat-item-label [font-size:9px] [color:#94a3b8] [font-weight:500]">Projects</div>
                  </div>
                  <div>
                    <div className="stat-item-val [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:800] [line-height:1] [margin-bottom:2px]" style={{color:perfColor(m.performance)}}>{m.performance}%</div>
                    <div className="stat-item-label [font-size:9px] [color:#94a3b8] [font-weight:500]">Perf.</div>
                  </div>
                  <div>
                    <div className="stat-item-val flex items-center justify-center gap-[2px] [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:800] [line-height:1] [margin-bottom:2px]">
                      <FiStar className="text-[#f59e0b] text-[11px]"/>
                      <span className="text-[#1e293b]">4.8</span>
                    </div>
                    <div className="stat-item-label [font-size:9px] [color:#94a3b8] [font-weight:500]">Rating</div>
                  </div>
                </div>

                <div className="card-actions [display:flex] [gap:6px] [margin-top:10px]">
                  <button className="btn-msg [flex:1] [display:flex] [align-items:center] [justify-content:center] [gap:5px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:8px] [font-family:'DM_Sans',sans-serif] [font-size:11px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_2px_8px_rgba(13,148,136,.22)] hover:[background:linear-gradient(135deg,#33ab9f,#14b8a6)]"><FiMessageSquare className="text-[11px]"/>Message</button>
                  <button className="btn-edit-c [flex:1] [display:flex] [align-items:center] [justify-content:center] [gap:5px] [background:#f0fdfa] [color:#007a6e] [border:1.5px_solid_#99f6e4] [border-radius:8px] [padding:7px] [font-family:'DM_Sans',sans-serif] [font-size:11px] [font-weight:600] [cursor:pointer] [transition:all_.2s] hover:[background:#ccfbf1]"><FiEdit className="text-[11px]"/>Edit</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty [background:#fff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:48px_24px] [text-align:center]">
            <div className="empty-icon [font-size:36px] [color:#5eead4] [margin-bottom:12px]"><FiUsers/></div>
            <p className="empty-title [font-family:'Syne',sans-serif] [font-size:16px] [font-weight:700] [color:#115e59] [margin:0_0_6px]">No team members found</p>
            <p className="empty-sub [font-size:13px] [color:#64748b] [margin:0_0_20px]">Try adjusting your search or filters</p>
            <button className="btn-add m-[0_auto] [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:10px_18px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_4px_14px_rgba(13,148,136,.28)] [white-space:nowrap] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,.38)]" >
              <FiUserPlus className="text-sm"/>Add New Member
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamMembers;