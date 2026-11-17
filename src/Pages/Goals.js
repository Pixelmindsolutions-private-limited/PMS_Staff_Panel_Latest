import React, { useState } from 'react';
import {
  FiTarget, FiPlus, FiCheckCircle, FiClock,
  FiCalendar, FiTrendingUp, FiEdit, FiTrash2,
  FiAward, FiFlag, FiX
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
.g-root::before{content:"";position:fixed;top:-180px;right:-180px;width:540px;height:540px;
    background:radial-gradient(circle,rgba(20,184,166,.09) 0%,transparent 70%);pointer-events:none;z-index:0;}
.g-root::after{content:"";position:fixed;bottom:-140px;left:-140px;width:460px;height:460px;
    background:radial-gradient(circle,rgba(13,148,136,.07) 0%,transparent 70%);pointer-events:none;z-index:0;}
.goal-card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;
    background:var(--gbar,var(--t400));}
.form-input::placeholder{color:var(--s400);}
textarea.form-input{resize:none;}
`;

const goalsData = {
  total:8, completed:3, inProgress:4, notStarted:1,
  goals: [
    { id:1, title:'Complete Advanced React Course',      description:'Finish the advanced React patterns and performance optimization course', category:'learning',      status:'in-progress',  progress:65,  priority:'high',   startDate:'2024-01-15', targetDate:'2024-07-30', milestones:[{id:1,title:'Complete basics',completed:true},{id:2,title:'Advanced patterns',completed:true},{id:3,title:'Performance',completed:false},{id:4,title:'Final project',completed:false}]},
    { id:2, title:'Lead Team Project Successfully',      description:'Successfully deliver the Q3 product launch project on time and within budget', category:'professional', status:'in-progress',  progress:45,  priority:'high',   startDate:'2024-03-01', targetDate:'2024-09-30', milestones:[{id:1,title:'Planning',completed:true},{id:2,title:'Onboarding',completed:true},{id:3,title:'Development',completed:false},{id:4,title:'Launch',completed:false}]},
    { id:3, title:'Improve Public Speaking Skills',      description:'Participate in 5 team presentations and 2 external conferences', category:'personal',      status:'not-started',  progress:0,   priority:'medium', startDate:'2024-06-01', targetDate:'2024-12-31', milestones:[{id:1,title:'Join Toastmasters',completed:false},{id:2,title:'Team presentations',completed:false},{id:3,title:'Conference prep',completed:false}]},
    { id:4, title:'Mentor Junior Developers',            description:'Guide and mentor 2 junior developers in the team', category:'professional', status:'completed',    progress:100, priority:'medium', startDate:'2024-01-01', targetDate:'2024-06-30', milestones:[{id:1,title:'Identify mentees',completed:true},{id:2,title:'Weekly sessions',completed:true},{id:3,title:'Project guidance',completed:true},{id:4,title:'Progress review',completed:true}]},
    { id:5, title:'Learn Node.js Backend Development',   description:'Build 3 full-stack applications using React and Node.js', category:'learning',      status:'in-progress',  progress:30,  priority:'medium', startDate:'2024-04-01', targetDate:'2024-10-31', milestones:[{id:1,title:'Learn fundamentals',completed:true},{id:2,title:'Build first app',completed:false},{id:3,title:'Advanced features',completed:false}]},
    { id:6, title:'Achieve AWS Certification',           description:'Complete AWS Solutions Architect Associate certification', category:'certification', status:'in-progress',  progress:20,  priority:'high',   startDate:'2024-05-01', targetDate:'2024-11-30', milestones:[{id:1,title:'Study materials',completed:true},{id:2,title:'Practice exams',completed:false},{id:3,title:'Schedule exam',completed:false}]},
  ]
};

const statusBadge = s => ({
  'completed':  {cls:'badge',style:{background:'#dcfce7',color:'#166534'}, icon:<FiCheckCircle className="text-[9px]"/>},
  'in-progress':{cls:'badge',style:{background:'#cffafe',color:'#009788'}, icon:<FiClock      className="text-[9px]"/>},
  'not-started':{cls:'badge',style:{background:'var(--t50)',color:'var(--s600)'}, icon:<FiTarget className="text-[9px]"/>},
}[s]||{cls:'badge',style:{},icon:null});

const priorityStyle = p => ({
  high:  {background:'#fee2e2',color:'#991b1b'},
  medium:{background:'#fef9c3',color:'#854d0e'},
  low:   {background:'#dcfce7',color:'#166534'},
}[p]||{});

const categoryStyle = c => ({
  professional: {background:'#cffafe',color:'#009788'},
  learning:     {background:'#f5f3ff',color:'#5b21b6'},
  personal:     {background:'#dcfce7',color:'#166534'},
  certification:{background:'#fff7ed',color:'#9a3412'},
}[c]||{});

const progressColor = p => p>=80 ? 'var(--t500)' : p>=50 ? '#f59e0b' : '#06b6d4';
const barAccent = s => ({completed:'var(--t400)','in-progress':'#06b6d4','not-started':'var(--s300)'}[s]||'var(--t400)');
const fmtDate = d => new Date(d).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
const daysLeft = d => {
  const diff = Math.ceil((new Date(d)-new Date())/(1000*60*60*24));
  return diff > 0 ? `${diff} days left` : 'Due today';
};

const Goals = () => {
  const [filter, setFilter] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [newGoal, setNewGoal] = useState({title:'',description:'',category:'professional',targetDate:'',priority:'medium'});

  const filtered = goalsData.goals.filter(g => filter==='all' || g.status===filter);

  const filterBtns = [
    {key:'all',        label:'All Goals',   cls:'fbtn-all'       },
    {key:'completed',  label:'Completed',   cls:'fbtn-completed' },
    {key:'in-progress',label:'In Progress', cls:'fbtn-progress'  },
    {key:'not-started',label:'Not Started', cls:'fbtn-notstarted'},
  ];

  return (
    <div className="g-root [font-family:'DM_Sans',sans-serif] [min-height:100vh] [background:linear-gradient(135deg,#f0fdfa_0%,#e6faf7_40%,#f0fdf9_70%,#ecfdf5_100%)] [position:relative] [overflow-x:hidden]">
      <style>{style}</style>
      <div className="g-inner [position:relative] [z-index:1] [max-width:1280px] [margin:0_auto] [padding:20px_14px_64px] min-[480px]:[padding:24px_18px_64px] min-[640px]:[padding:32px_24px_72px] min-[1024px]:[padding:40px_40px_80px]">

        {/* Header */}
        <div className="g-hdr [display:flex] [flex-direction:column] [gap:14px] [margin-bottom:24px] min-[600px]:[flex-direction:row] min-[600px]:[align-items:flex-start] min-[600px]:[justify-content:space-between]">
          <div>
            <h1 className="g-title [font-family:'Syne',sans-serif] [font-size:clamp(20px,4vw,30px)] [font-weight:800] [color:#115e59] [letter-spacing:-.5px] [display:flex] [align-items:center] [gap:10px] [margin:0_0_4px]"><span className="g-ticon [width:38px] [height:38px] [background:linear-gradient(135deg,#33ab9f,#009788)] [border-radius:11px] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:17px] [box-shadow:0_4px_14px_rgba(13,148,136,.30)] [flex-shrink:0]"><FiTarget/></span>Goals & Objectives</h1>
            <p className="g-sub [font-size:13px] [color:#64748b] [margin:0]">Set, track, and achieve your personal and professional goals</p>
          </div>
          <button className="btn-new [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:10px_18px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_4px_14px_rgba(13,148,136,.28)] [white-space:nowrap] [align-self:flex-start] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,.38)]" onClick={()=>setShowAdd(true)}><FiPlus className="text-sm"/>Add New Goal</button>
        </div>

        {/* Stats */}
        <div className="stats-grid [display:grid] [grid-template-columns:repeat(2,1fr)] [gap:10px] [margin-bottom:18px] min-[640px]:[grid-template-columns:repeat(4,1fr)] min-[640px]:[gap:14px] min-[640px]:[margin-bottom:22px]">
          {[
            {label:'Total Goals',  val:goalsData.total,      color:'var(--t700)', bar:'var(--t400)'},
            {label:'Completed',    val:goalsData.completed,  color:'#16a34a',     bar:'#22c55e'    },
            {label:'In Progress',  val:goalsData.inProgress, color:'#009788',     bar:'#06b6d4'    },
            {label:'Not Started',  val:goalsData.notStarted, color:'var(--s600)', bar:'var(--s300)'},
          ].map((s,i)=>(
            <div key={i} className="stat-card [background:#ffffff] [border-radius:20px] [padding:16px] [text-align:center] [border:1px_solid_rgba(20,184,166,.10)] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [position:relative] [overflow:hidden] [transition:transform_.2s,box-shadow_.2s] [border-left:4px_solid_#33ab9f] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,.14),0_4px_12px_rgba(13,148,136,.08)]" style={{'--bar':s.bar}}>
              <div className="stat-val [font-family:'Syne',sans-serif] [font-size:clamp(20px,3.5vw,26px)] [font-weight:800] [line-height:1] [margin-bottom:4px]" style={{color:s.color}}>{s.val}</div>
              <div className="stat-label [font-size:11px] [font-weight:500] [color:#64748b]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="filters-bar [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:14px_16px] [display:flex] [flex-wrap:wrap] [gap:8px] [margin-bottom:18px]">
          {filterBtns.map(b=>(
            <button key={b.key} className={`fbtn ${filter===b.key?b.cls:'fbtn-inactive'}`}
              onClick={()=>setFilter(b.key)}>{b.label}</button>
          ))}
        </div>

        {/* Goals */}
        {filtered.length > 0 ? (
          <div className="goals-grid [display:grid] [grid-template-columns:1fr] [gap:14px] min-[640px]:[grid-template-columns:repeat(2,1fr)]">
            {filtered.map(goal=>{
              const sb = statusBadge(goal.status);
              const completedMs = goal.milestones.filter(m=>m.completed).length;
              return (
                <div key={goal.id} className="goal-card [background:#ffffff] [border-radius:20px] [padding:18px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [transition:all_.2s] [position:relative] [overflow:hidden] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,.14),0_4px_12px_rgba(13,148,136,.08)]" style={{'--gbar':barAccent(goal.status)}}>
                  <div className="goal-top [display:flex] [align-items:flex-start] [justify-content:space-between] [gap:6px] [flex-wrap:wrap] [margin-bottom:10px]">
                    <div className="badge-row [display:flex] [align-items:center] [gap:5px] [flex-wrap:wrap]">
                      <span className={sb.cls} style={sb.style}>{sb.icon}{goal.status.replace(/-/g,' ')}</span>
                    </div>
                    <div className="badge-row [display:flex] [align-items:center] [gap:5px] [flex-wrap:wrap]">
                      <span className="badge [display:inline-flex] [align-items:center] [gap:3px] [padding:3px_9px] [border-radius:20px] [font-size:10px] [font-weight:700] [text-transform:capitalize] [white-space:nowrap]" style={priorityStyle(goal.priority)}>{goal.priority}</span>
                      <span className="cat-badge [padding:3px_9px] [border-radius:20px] [font-size:10px] [font-weight:700] [white-space:nowrap]" style={categoryStyle(goal.category)}>{goal.category}</span>
                    </div>
                  </div>

                  <h3 className="goal-name [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:700] [color:#1e293b] [margin:0_0_4px]">{goal.title}</h3>
                  <p className="goal-desc [font-size:12px] [color:#64748b] [margin:0_0_12px] [line-height:1.45]">{goal.description}</p>

                  <div className="prog-meta [display:flex] [justify-content:space-between] [font-size:11px] [margin-bottom:5px]">
                    <span className="text-[11px] text-[#475569]">Progress</span>
                    <span className="text-[11px] font-bold text-[#334155]">{goal.progress}%</span>
                  </div>
                  <div className="prog-track [width:100%] [height:6px] [background:#f0fdfa] [border-radius:3px] [overflow:hidden] [border:1px_solid_#ccfbf1] [margin-bottom:12px]">
                    <div className="prog-fill [height:100%] [border-radius:3px] [transition:width_.5s_ease]" style={{width:`${goal.progress}%`,background:progressColor(goal.progress)}}/>
                  </div>

                  <div className="ms-meta [display:flex] [justify-content:space-between] [font-size:11px] [margin-bottom:5px]">
                    <span className="text-[11px] text-[#475569]">Milestones</span>
                    <span className="text-[11px] font-bold text-[#334155]">{completedMs}/{goal.milestones.length}</span>
                  </div>
                  <div className="ms-dots [display:flex] [gap:4px] [margin-bottom:12px]">
                    {goal.milestones.map(m=>(
                      <div key={m.id} className="ms-dot [flex:1] [height:5px] [border-radius:3px] [transition:background_.3s]"
                        style={{background:m.completed?'var(--t400)':'var(--t100)'}}
                        title={m.title}/>
                    ))}
                  </div>

                  <div className="dates-row [display:flex] [align-items:center] [justify-content:space-between] [font-size:11px] [color:#64748b] [margin-bottom:12px] [flex-wrap:wrap] [gap:6px]">
                    <div className="date-left [display:flex] [align-items:center] [gap:4px]">
                      <FiCalendar className="text-[11px] text-[#33ab9f]"/>
                      <span>Due: {fmtDate(goal.targetDate)}</span>
                    </div>
                    <span style={{fontWeight:600,color:goal.status==='completed'?'var(--t600)':'var(--s600)'}}>
                      {goal.status==='completed' ? '✓ Completed' : daysLeft(goal.targetDate)}
                    </span>
                  </div>

                  <div className="goal-actions [display:flex] [gap:6px] [align-items:center]">
                    <button className="btn-update [flex:1] [background:#f0fdfa] [color:#007a6e] [border:1.5px_solid_#99f6e4] [border-radius:8px] [padding:8px_10px] [font-family:'DM_Sans',sans-serif] [font-size:12px] [font-weight:600] [cursor:pointer] [transition:all_.15s] [text-align:center] hover:[background:#ccfbf1]">Update Progress</button>
                    <button className="btn-icon btn-edit [width:30px] [height:30px] [border:none] [border-radius:7px] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center] [font-size:13px] [transition:all_.15s] [background:transparent] [color:#009788] hover:[background:#f0fdfa]" title="Edit"><FiEdit/></button>
                    <button className="btn-icon btn-del [width:30px] [height:30px] [border:none] [border-radius:7px] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center] [font-size:13px] [transition:all_.15s] [background:transparent] [color:#dc2626] hover:[background:#fef2f2]" title="Delete"><FiTrash2/></button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.10)] [padding:48px_24px] [text-align:center]">
            <div className="empty-icon [font-size:36px] [color:#5eead4] [margin-bottom:12px]"><FiTarget/></div>
            <p className="empty-title [font-family:'Syne',sans-serif] [font-size:16px] [font-weight:700] [color:#115e59] [margin:0_0_6px]">No goals found</p>
            <p className="empty-sub [font-size:13px] [color:#64748b] [margin:0_0_20px]">Try adjusting your filters or create a new goal</p>
            <button className="btn-create [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:12px_20px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_4px_12px_rgba(13,148,136,.28)] hover:[transform:translateY(-1px)]" onClick={()=>setShowAdd(true)}>
              <FiPlus className="text-sm"/>Create Your First Goal
            </button>
          </div>
        )}

        {/* Modal */}
        {showAdd && (
          <div className="modal-overlay [position:fixed] [inset:0] [background:rgba(15,118,110,.25)] [backdrop-filter:blur(4px)] [display:flex] [align-items:center] [justify-content:center] [padding:16px] [z-index:50]">
            <div className="modal [background:#ffffff] [border-radius:20px] [box-shadow:0_10px_40px_rgba(13,148,136,.14),0_4px_12px_rgba(13,148,136,.08)] [max-width:480px] [width:100%] [border:1px_solid_#ccfbf1] [overflow:hidden] [max-height:90vh] [overflow-y:auto]">
              <div className="modal-hdr [background:linear-gradient(to_right,#f0fdfa,#ccfbf1)] [padding:16px_20px] [display:flex] [align-items:center] [justify-content:space-between] [border-bottom:1px_solid_#99f6e4] [position:sticky] [top:0] [z-index:1]">
                <h3 className="modal-title [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [margin:0]">Add New Goal</h3>
                <button className="modal-close [background:none] [border:none] [cursor:pointer] [color:#94a3b8] [font-size:17px] [padding:4px] [border-radius:6px] [display:flex] [align-items:center] hover:[background:#ccfbf1] hover:[color:#007a6e]" onClick={()=>setShowAdd(false)}><FiX/></button>
              </div>
              <form onSubmit={e=>{e.preventDefault();alert('Goal created!');setShowAdd(false);setNewGoal({title:'',description:'',category:'professional',targetDate:'',priority:'medium'});}}>
                <div className="modal-body [padding:20px]">
                  <div className="form-group [margin-bottom:16px]">
                    <label className="form-label [display:block] [font-size:11px] [font-weight:700] [color:#007a6e] [text-transform:uppercase] [letter-spacing:.05em] [margin-bottom:7px]">Goal Title *</label>
                    <input className="form-input [width:100%] [padding:10px_14px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)] focus:[background:#fff]" type="text" placeholder="Enter your goal…"
                      value={newGoal.title} onChange={e=>setNewGoal({...newGoal,title:e.target.value})} required/>
                  </div>
                  <div className="form-group [margin-bottom:16px]">
                    <label className="form-label [display:block] [font-size:11px] [font-weight:700] [color:#007a6e] [text-transform:uppercase] [letter-spacing:.05em] [margin-bottom:7px]">Description</label>
                    <textarea className="form-input [width:100%] [padding:10px_14px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)] focus:[background:#fff]" rows={3} placeholder="Describe your goal…"
                      value={newGoal.description} onChange={e=>setNewGoal({...newGoal,description:e.target.value})}/>
                  </div>
                  <div className="form-row form-group [margin-bottom:16px] [display:grid] [grid-template-columns:1fr_1fr] [gap:12px]">
                    <div>
                      <label className="form-label [display:block] [font-size:11px] [font-weight:700] [color:#007a6e] [text-transform:uppercase] [letter-spacing:.05em] [margin-bottom:7px]">Category</label>
                      <select className="form-input [width:100%] [padding:10px_14px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)] focus:[background:#fff]" value={newGoal.category} onChange={e=>setNewGoal({...newGoal,category:e.target.value})}>
                        <option value="professional">Professional</option>
                        <option value="learning">Learning</option>
                        <option value="personal">Personal</option>
                        <option value="certification">Certification</option>
                      </select>
                    </div>
                    <div>
                      <label className="form-label [display:block] [font-size:11px] [font-weight:700] [color:#007a6e] [text-transform:uppercase] [letter-spacing:.05em] [margin-bottom:7px]">Priority</label>
                      <select className="form-input [width:100%] [padding:10px_14px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)] focus:[background:#fff]" value={newGoal.priority} onChange={e=>setNewGoal({...newGoal,priority:e.target.value})}>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group [margin-bottom:16px]">
                    <label className="form-label [display:block] [font-size:11px] [font-weight:700] [color:#007a6e] [text-transform:uppercase] [letter-spacing:.05em] [margin-bottom:7px]">Target Date *</label>
                    <input className="form-input [width:100%] [padding:10px_14px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,.16)] focus:[background:#fff]" type="date"
                      value={newGoal.targetDate} onChange={e=>setNewGoal({...newGoal,targetDate:e.target.value})} required/>
                  </div>
                </div>
                <div className="modal-actions [display:flex] [gap:10px] [padding:0_20px_20px]">
                  <button type="button" className="btn-cancel [flex:1] [background:#f0fdfa] [color:#007a6e] [border:1.5px_solid_#99f6e4] [border-radius:8px] [padding:12px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] hover:[background:#ccfbf1]" onClick={()=>setShowAdd(false)}>Cancel</button>
                  <button type="submit" className="btn-submit [flex:1] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:12px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [display:flex] [align-items:center] [justify-content:center] [gap:6px] [box-shadow:0_3px_12px_rgba(13,148,136,.28)] hover:[background:linear-gradient(135deg,#33ab9f,#14b8a6)] hover:[transform:translateY(-1px)]"><FiPlus className="text-[13px]"/>Create Goal</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Goals;