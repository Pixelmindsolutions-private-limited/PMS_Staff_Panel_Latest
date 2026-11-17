import React, { useState, useEffect, useCallback } from 'react';
import {
  FiCheckCircle,
  FiClock,
  FiAlertCircle,
  FiPlus,
  FiSearch,
  FiEdit,
  FiTrash2,
  FiCalendar,
  FiFlag,
  FiUser,
  FiBarChart2,
  FiDownload,
  FiRefreshCw,
  FiTrendingUp,
  FiAward,
  FiTarget,
  FiPieChart,
  FiZap,
  FiActivity,
  FiFolder,
  FiChevronDown,
  FiChevronUp,
  FiSave,
  FiX
} from 'react-icons/fi';
import axios from 'axios';

const API_BASE_URL = 'https://pmsbackend.pixelmindsolutions.com/api';
// const API_BASE_URL = 'https://pmsbackend.pixelmindsolutions.com/api';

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
    --shadow-md: 0 4px 16px rgba(13,148,136,0.1), 0 2px 6px rgba(13,148,136,0.06);
    --shadow-lg: 0 10px 40px rgba(13,148,136,0.14), 0 4px 12px rgba(13,148,136,0.08);
    --shadow-glow: 0 0 0 3px rgba(20,184,166,0.15);
  }
* { box-sizing: border-box; }
.mytasks-root::before {
    content: "";
    position: fixed;
    top: -200px;
    right: -200px;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(20,184,166,0.08) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }
.mytasks-root::after {
    content: "";
    position: fixed;
    bottom: -150px;
    left: -150px;
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(13,148,136,0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }
.stat-card::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: var(--bar-color, var(--teal-400));
  }
.form-input::placeholder { color: var(--slate-400); }
table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font-size: 14px;
  }
thead tr {
    background: linear-gradient(to right, var(--teal-50), var(--teal-100));
  }
thead th {
    padding: 14px 18px;
    text-align: left;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--teal-700);
    white-space: nowrap;
    border-bottom: 2px solid var(--teal-200);
  }
tbody tr {
    transition: background 0.15s ease;
    border-bottom: 1px solid var(--slate-100);
  }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: var(--teal-50); }
td { padding: 16px 18px; vertical-align: middle; }
.time-cell .est { font-size: 12px; color: var(--slate-500); }
.time-cell .actual { font-size: 13px; font-weight: 600; }
.empty-state svg { font-size: 40px; margin-bottom: 12px; opacity: 0.4; }
.empty-state p { margin: 0 0 6px; font-size: 15px; font-weight: 500; color: var(--slate-500); }
.empty-state span { font-size: 13px; }
.completion-meta span { display: flex; align-items: center; gap: 4px; }
.action-btn svg { font-size: 18px; color: var(--teal-600); }
@keyframes spin { to { transform: rotate(360deg); } }
.table-wrap::-webkit-scrollbar { height: 6px; }
.table-wrap::-webkit-scrollbar-track { background: var(--teal-50); border-radius: 3px; }
.table-wrap::-webkit-scrollbar-thumb { background: var(--teal-300); border-radius: 3px; }
`;

// Task History Component
const TaskHistory = ({ tasks }) => {
  const [timeRange, setTimeRange] = useState('month');

  const completedTasks = tasks.filter(t => t.status === 'completed');
  const totalTasks = tasks.length;
  const completedCount = completedTasks.length;
  const completionRate = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  const avgCompletionTime = completedTasks.length > 0
    ? Math.round(completedTasks.reduce((acc, t) => {
        const days = (new Date(t.completedDate) - new Date(t.assignedDate)) / 86400000;
        return acc + days;
      }, 0) / completedTasks.length * 10) / 10
    : 0;

  const productivityScore = completedTasks.length > 0
    ? Math.round(completedTasks.reduce((acc, t) => {
        const eff = t.actualHours && t.estimatedHours ? (t.estimatedHours / t.actualHours) * 100 : 100;
        return acc + Math.min(eff, 150);
      }, 0) / completedTasks.length)
    : 0;

  const recentCompletions = [...completedTasks]
    .sort((a, b) => new Date(b.completedDate) - new Date(a.completedDate))
    .slice(0, 8);

  const getEffInfo = (est, act) => {
    if (!act || !est) return { text: 'N/A', cls: 'bg-slate-100 text-slate-600' };
    const e = (est / act) * 100;
    if (e >= 120) return { text: 'Excellent', cls: 'bg-emerald-100 text-teal-700' };
    if (e >= 80) return { text: 'On Track', cls: 'bg-teal-100 text-teal-700' };
    return { text: 'Over Budget', cls: 'bg-amber-100 text-amber-700' };
  };

  const getEffColor = (est, act) => {
    if (!act || !est) return 'var(--slate-500)';
    return (est / act) * 100 >= 80 ? 'var(--teal-600)' : '#f59e0b';
  };

  return (
    <div className="card card-padded mt-[24px] [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.1),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.1)] [overflow:hidden] [padding:24px] min-[640px]:[padding:28px_32px]">
      <div className="history-header [display:flex] [flex-direction:column] [gap:12px] [margin-bottom:24px] min-[640px]:[flex-direction:row] min-[640px]:[align-items:flex-start] min-[640px]:[justify-content:space-between]">
        <div>
          <div className="section-title mb-[4px] [font-family:'Syne',_sans-serif] [font-size:16px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0_0_20px_0]">
            <div className="section-icon [width:30px] [height:30px] [background:linear-gradient(135deg,_#ccfbf1,_#99f6e4)] [border-radius:8px] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:14px] [flex-shrink:0]"><FiTrendingUp /></div>
            Task Completion History
          </div>
          <p className="m-[0px] text-[13px] text-[var(--slate-500)]">
            Track productivity and completion patterns
          </p>
        </div>
        <select
          className="select-filter [padding:10px_14px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',_sans-serif] [font-size:13px] [font-weight:500] [color:#475569] [background:#f8fffe] [outline:none] [cursor:pointer] [transition:all_0.2s_ease] [appearance:none] [-webkit-appearance:none] [background-image:url('data:image/svg+xml,%3Csvg_xmlns='http://www.w3.org/2000/svg'_width='12'_height='12'_viewBox='0_0_24_24'_fill='none'_stroke='%230d9488'_stroke-width='2'%3E%3Cpath_d='M6_9l6_6_6-6'/%3E%3C/svg%3E')] [background-repeat:no-repeat] [background-position:right_10px_center] [padding-right:30px] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.15)]"
          value={timeRange}
          onChange={e => setTimeRange(e.target.value)}
        >
          <option value="week">Last 7 Days</option>
          <option value="month">Last 30 Days</option>
          <option value="quarter">Last 3 Months</option>
          <option value="year">Last Year</option>
          <option value="all">All Time</option>
        </select>
      </div>

      <div className="history-stats-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:12px] [margin-bottom:24px] min-[768px]:[grid-template-columns:repeat(4,_1fr)] min-[768px]:[gap:16px]">
        {[
          {
            label: 'Completion Rate', value: `${completionRate}%`, sub: `${completedCount} of ${totalTasks} tasks`,
            bg: '#f0fdfa', border: 'var(--teal-200)', labelColor: 'var(--teal-600)', valueColor: 'var(--teal-800)', subColor: 'var(--teal-500)',
            icon: <FiTarget />, bar: true, barPct: completionRate, barColor: 'var(--teal-500)', barTrack: 'var(--teal-200)'
          },
          {
            label: 'Tasks Completed', value: completedCount, sub: `Total: ${totalTasks}`,
            bg: '#f0fdff', border: '#a5f3fc', labelColor: '#009788', valueColor: '#164e63', subColor: '#009788',
            icon: <FiCheckCircle />, bar: false
          },
          {
            label: 'Avg. Completion', value: `${avgCompletionTime}d`, sub: 'days per task',
            bg: '#fdf4ff', border: '#e9d5ff', labelColor: '#7c3aed', valueColor: '#4c1d95', subColor: '#7c3aed',
            icon: <FiClock />, bar: false
          },
          {
            label: 'Productivity Score', value: productivityScore, sub: 'efficiency rating',
            bg: '#fff7ed', border: '#fed7aa', labelColor: '#c2410c', valueColor: '#7c2d12', subColor: '#c2410c',
            icon: <FiAward />, bar: false
          },
        ].map((s, i) => (
          <div key={i} className="hist-stat [border-radius:14px] [padding:18px] [border:1px_solid_transparent] [position:relative] [overflow:hidden] [transition:transform_0.2s_ease,_box-shadow_0.2s_ease] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,0.14),_0_4px_12px_rgba(13,148,136,0.08)]" style={{ background: s.bg, borderColor: s.border }}>
            <div className="hist-stat-label [font-size:12px] [font-weight:600] [margin-bottom:4px]" style={{ color: s.labelColor }}>{s.label}</div>
            <div className="hist-stat-value [font-family:'Syne',_sans-serif] [font-size:26px] [font-weight:800] [line-height:1] [margin-bottom:2px]" style={{ color: s.valueColor }}>{s.value}</div>
            <div className="hist-stat-sub [font-size:11px] [margin-top:2px]" style={{ color: s.subColor }}>{s.sub}</div>
            <div className="hist-stat-icon [position:absolute] [top:14px] [right:14px] [opacity:0.5] [font-size:18px]" style={{ color: s.labelColor }}>{s.icon}</div>
            {s.bar && (
              <div className="progress-bar-track [width:100%] [height:6px] [border-radius:3px] [margin-top:10px] [overflow:hidden]" style={{ background: s.barTrack }}>
                <div className="progress-bar-fill [height:100%] [border-radius:3px] [transition:width_0.6s_ease]" style={{ width: `${s.barPct}%`, background: s.barColor }} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="divider [height:1px] [background:#ccfbf1] [margin:24px_0]" />

      <div className="sub-section-title [font-size:14px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:6px] [margin:0_0_16px_0]">
        <FiCheckCircle className="text-[var(--teal-500)]" />
        Recently Completed
      </div>

      {recentCompletions.length === 0 ? (
        <div className="empty-state [text-align:center] [padding:56px_24px] [color:#94a3b8]">
          <div><FiCheckCircle /></div>
          <p>No completed tasks yet</p>
          <span>Complete tasks to see history here</span>
        </div>
      ) : (
        <div className="flex flex-col gap-[10px]">
          {recentCompletions.map(task => {
            const eff = getEffInfo(task.estimatedHours, task.actualHours);
            return (
              <div key={task.id} className="completion-item [padding:14px_16px] [border-radius:14px] [background:#f0fdfa] [border:1px_solid_#ccfbf1] [display:flex] [flex-direction:column] [gap:8px] [transition:background_0.15s_ease] hover:[background:#ccfbf1] min-[640px]:[flex-direction:row] min-[640px]:[align-items:center] min-[640px]:[justify-content:space-between]">
                <div className="flex items-start gap-[10px] flex-1 min-w-0">
                  <FiCheckCircle className="text-[var(--teal-500)] shrink-0 mt-[2px] text-[15px]" />
                  <div className="min-w-0">
                    <div style={{ fontWeight: 600, color: 'var(--slate-800)', fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{task.title}</div>
                    <div className="text-xs text-[var(--slate-500)] mt-[2px]">{task.category}</div>
                  </div>
                </div>
                <div className="completion-meta [display:flex] [flex-wrap:wrap] [gap:12px] [align-items:center] [font-size:12px] [color:#64748b]">
                  <span><FiCalendar />{new Date(task.completedDate).toLocaleDateString()}</span>
                  <span><FiClock style={{ color: getEffColor(task.estimatedHours, task.actualHours) }} />
                    {task.actualHours}h / {task.estimatedHours}h
                  </span>
                </div>
                <span className={`efficiency-badge ${eff.cls}`}>{eff.text}</span>
              </div>
            );
          })}
        </div>
      )}

      <div className="divider [height:1px] [background:#ccfbf1] [margin:24px_0]" />

      <div className="sub-section-title [font-size:14px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:6px] [margin:0_0_16px_0]">
        <FiPieChart className="text-[var(--teal-500)]" />
        Completion Trends
      </div>

      <div className="trends-grid [display:grid] [grid-template-columns:1fr] [gap:16px] [margin-top:24px] min-[768px]:[grid-template-columns:1fr_1fr]">
        <div className="trend-panel [background:#f0fdfa] [border-radius:14px] [padding:18px] [border:1px_solid_#ccfbf1]">
          <p className="trend-panel-title [font-size:13px] [font-weight:700] [color:#115e59] [margin:0_0_16px_0]">By Priority</p>
          {['high', 'medium', 'low'].map(p => {
            const all = tasks.filter(t => t.priority === p);
            const done = all.filter(t => t.status === 'completed').length;
            const rate = all.length > 0 ? Math.round((done / all.length) * 100) : 0;
            const colors = { high: '#ef4444', medium: '#f59e0b', low: 'var(--teal-500)' };
            return (
              <div key={p} className="priority-row [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:10px] last:[margin-bottom:0]">
                <span className="priority-label [font-size:12px] [font-weight:500] [color:#475569] [text-transform:capitalize]">{p}</span>
                <div className="priority-bar-wrap [display:flex] [align-items:center] [gap:8px]">
                  <div className="priority-track [width:80px] [height:6px] [background:#e2e8f0] [border-radius:3px] [overflow:hidden] min-[480px]:[width:110px]">
                    <div className="priority-fill [height:100%] [border-radius:3px] [transition:width_0.5s_ease]" style={{ width: `${rate}%`, background: colors[p] }} />
                  </div>
                  <span className="priority-pct [font-size:12px] [font-weight:700] [color:#007a6e] [width:32px] [text-align:right]">{rate}%</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="trend-panel [background:#f0fdfa] [border-radius:14px] [padding:18px] [border:1px_solid_#ccfbf1]">
          <p className="trend-panel-title [font-size:13px] [font-weight:700] [color:#115e59] [margin:0_0_16px_0]">Monthly Progress</p>
          <div className="week-bars [display:flex] [align-items:flex-end] [justify-content:space-around] [height:80px] [gap:8px]">
            {[1, 2, 3, 4].map(week => {
              const h = [45, 72, 60, 88][week - 1];
              return (
                <div key={week} className="week-bar-wrap [display:flex] [flex-direction:column] [align-items:center] [gap:6px] [flex:1]">
                  <div className="week-bar-outer [width:100%] [background:#99f6e4] [border-radius:4px_4px_0_0] [display:flex] [flex-direction:column] [justify-content:flex-end] [height:60px] [overflow:hidden]">
                    <div className="week-bar-inner [background:linear-gradient(to_top,_#009788,_#33ab9f)] [border-radius:4px_4px_0_0] [transition:height_0.5s_ease]" style={{ height: `${h}%` }} />
                  </div>
                  <span className="week-label [font-size:11px] [font-weight:500] [color:#64748b]">W{week}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main MyTasks Component
const MyTasks = () => {
  const [worksheet, setWorksheet] = useState(null);
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [employeeId, setEmployeeId] = useState(null);
  const [employeeName, setEmployeeName] = useState(null);
  const [expandedProjects, setExpandedProjects] = useState({});
  const [updatingTask, setUpdatingTask] = useState(null);
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'medium', dueDate: '', projectName: '' });
  const [showAddForm, setShowAddForm] = useState(false);

  // Get employee data from session storage
  const getUserDataFromStorage = () => {
    try {
      const staffDetails = sessionStorage.getItem('staffDetails');
      if (staffDetails) {
        const parsed = JSON.parse(staffDetails);
        return {
          employeeId: parsed.user?.employeeId,
          employeeName: parsed.user?.employeeName,
          token: parsed.token
        };
      }
      
      const empId = sessionStorage.getItem('employeeId');
      const token = sessionStorage.getItem('token');
      const empName = sessionStorage.getItem('employeeName');
      
      return {
        employeeId: empId,
        employeeName: empName,
        token: token
      };
    } catch (err) {
      console.error('Error parsing user data:', err);
      return { employeeId: null, employeeName: null, token: null };
    }
  };

  // Fetch worksheet data
  const fetchWorksheet = useCallback(async () => {
    const { employeeId: empId, employeeName: empName, token } = getUserDataFromStorage();
    
    if (!empId) {
      setError('Employee ID not found. Please login again.');
      setLoading(false);
      return;
    }

    setEmployeeId(empId);
    setEmployeeName(empName);
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.get(
        `${API_BASE_URL}/worksheets/employee/${empId}`,
        { headers: { Authorization: token ? `Bearer ${token}` : '' } }
      );
      
      if (response.data.success && response.data.data && response.data.data.length > 0) {
        const worksheetData = response.data.data[0];
        setWorksheet(worksheetData);
        setProjects(worksheetData.projects || []);
        setFilteredProjects(worksheetData.projects || []);
        
        // Extract all tasks from projects
        const tasks = [];
        (worksheetData.projects || []).forEach((project, pIndex) => {
          if (project.tasks && project.tasks.length > 0) {
            project.tasks.forEach((task, tIndex) => {
              tasks.push({
                id: task._id,
                taskId: task._id,
                title: task.title,
                description: task.description || '',
                category: task.category || 'work',
                status: task.status || 'pending',
                priority: task.priority || 'medium',
                dueDate: task.dueDate,
                assignedDate: task.assignedDate || new Date(),
                completedDate: task.completedDate,
                estimatedHours: task.estimatedHours || 0,
                actualHours: task.actualHours || 0,
                assigner: task.assignedBy?.employeeName || worksheetData.employName,
                projectName: project.projectName,
                worksheetId: worksheetData._id
              });
            });
          }
        });
        setAllTasks(tasks);
        
        // Initialize expanded state
        const expandedState = {};
        (worksheetData.projects || []).forEach((_, index) => {
          expandedState[index] = false;
        });
        setExpandedProjects(expandedState);
      } else {
        setProjects([]);
        setFilteredProjects([]);
        setAllTasks([]);
      }
    } catch (err) {
      console.error('Error fetching worksheet:', err);
      if (err.response?.status !== 404) {
        setError(err.response?.data?.message || 'Failed to load projects');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWorksheet();
  }, [fetchWorksheet]);

  // Filter projects based on search
  useEffect(() => {
    if (searchTerm) {
      const filtered = projects.filter(project =>
        project.projectName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.comment?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProjects(filtered);
    } else {
      setFilteredProjects(projects);
    }
  }, [searchTerm, projects]);

  // Toggle project expansion
  const toggleProject = (index) => {
    setExpandedProjects(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  // Update task status via API
  const updateTaskStatus = async (taskId, projectName, newStatus, actualHours = null) => {
    const { token, employeeId: empId } = getUserDataFromStorage();
    
    if (!worksheet) {
      setError('Worksheet not found');
      return;
    }

    setUpdatingTask(taskId);
    
    try {
      const payload = { status: newStatus };
      if (actualHours !== null) payload.actualHours = actualHours;
      
      const response = await axios.put(
        `${API_BASE_URL}/worksheets/${worksheet._id}/project/${projectName}/task/${taskId}/status`,
        payload,
        { headers: { Authorization: token ? `Bearer ${token}` : '' } }
      );
      
      if (response.data.success) {
        // Update local state
        setAllTasks(prev => prev.map(task =>
          task.id === taskId
            ? { 
                ...task, 
                status: newStatus, 
                completedDate: newStatus === 'completed' ? new Date().toISOString().split('T')[0] : task.completedDate 
              }
            : task
        ));
        setError(null);
      } else {
        setError(response.data.message || 'Failed to update task status');
      }
    } catch (err) {
      console.error('Error updating task status:', err);
      setError(err.response?.data?.message || 'Failed to update task status');
    } finally {
      setUpdatingTask(null);
    }
  };

  // Handle status change from dropdown
  const handleTaskStatusChange = (taskId, projectName, newStatus) => {
    updateTaskStatus(taskId, projectName, newStatus);
  };

  // Handle delete task via API
  const handleDeleteTask = async (taskId, projectName) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    
    const { token } = getUserDataFromStorage();
    
    if (!worksheet) {
      setError('Worksheet not found');
      return;
    }

    setUpdatingTask(taskId);
    
    try {
      const response = await axios.delete(
        `${API_BASE_URL}/worksheets/${worksheet._id}/project/${projectName}/task/${taskId}`,
        { headers: { Authorization: token ? `Bearer ${token}` : '' } }
      );
      
      if (response.data.success) {
        setAllTasks(prev => prev.filter(task => task.id !== taskId));
        setError(null);
      } else {
        setError(response.data.message || 'Failed to delete task');
      }
    } catch (err) {
      console.error('Error deleting task:', err);
      setError(err.response?.data?.message || 'Failed to delete task');
    } finally {
      setUpdatingTask(null);
    }
  };

  // Handle add task via API
  const handleAddTask = async () => {
    if (!newTask.title.trim() || !newTask.projectName) {
      setError('Task title and project are required');
      return;
    }
    
    const { token } = getUserDataFromStorage();
    
    if (!worksheet) {
      setError('Worksheet not found');
      return;
    }

    setUpdatingTask('new');
    
    try {
      const response = await axios.post(
        `${API_BASE_URL}/worksheets/${worksheet._id}/project/${newTask.projectName}/tasks`,
        {
          title: newTask.title,
          description: newTask.description || '',
          priority: newTask.priority,
          dueDate: newTask.dueDate,
          estimatedHours: 4,
          category: 'work',
          assignedBy: {
            empId: employeeId,
            employeeName: employeeName
          }
        },
        { headers: { Authorization: token ? `Bearer ${token}` : '' } }
      );
      
      if (response.data.success) {
        await fetchWorksheet(); // Refresh all data
        setNewTask({ title: '', description: '', priority: 'medium', dueDate: '', projectName: '' });
        setShowAddForm(false);
        setError(null);
      } else {
        setError(response.data.message || 'Failed to add task');
      }
    } catch (err) {
      console.error('Error adding task:', err);
      setError(err.response?.data?.message || 'Failed to add task');
    } finally {
      setUpdatingTask(null);
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  // Get shift badge style
  const getShiftStyle = (shift) => {
    const styles = {
      morning: 'bg-orange-100 text-orange-700 border-orange-200',
      afternoon: 'bg-purple-100 text-purple-700 border-purple-200',
      fullday: 'bg-teal-100 text-teal-700 border-teal-200'
    };
    return styles[shift] || 'bg-gray-100 text-gray-600 border-gray-200';
  };

  // Calculate project status
  const getProjectStatus = (endDate) => {
    if (!endDate) return 'active';
    return new Date(endDate) >= new Date() ? 'active' : 'completed';
  };

  // Get tasks for a specific project
  const getProjectTasks = (projectName) => {
    return allTasks.filter(task => task.projectName === projectName);
  };

  const isOverdue = (dueDate) => dueDate && new Date(dueDate) < new Date() && new Date(dueDate).toDateString() !== new Date().toDateString();

  const statusStyle = (status) => ({
    completed: 'background:#dcfce7;color:#166534;',
    'in-progress': 'background:#cffafe;color:#009788;',
    pending: 'background:#fef9c3;color:#854d0e;',
    overdue: 'background:#fee2e2;color:#991b1b;',
  }[status] || 'background:#f1f5f9;color:#475569;');

  const priorityStyle = (priority) => ({
    high: { bg: '#fee2e2', color: '#991b1b', dot: '#ef4444' },
    medium: { bg: '#fff7ed', color: '#9a3412', dot: '#f97316' },
    low: { bg: '#f0fdf4', color: '#166534', dot: '#22c55e' },
  }[priority] || { bg: '#f1f5f9', color: '#475569', dot: '#94a3b8' });

  const stats = {
    total: allTasks.length,
    completed: allTasks.filter(t => t.status === 'completed').length,
    inProgress: allTasks.filter(t => t.status === 'in-progress').length,
    pending: allTasks.filter(t => t.status === 'pending').length,
    overdue: allTasks.filter(t => t.status === 'overdue' || (t.status !== 'completed' && isOverdue(t.dueDate))).length,
  };

  const statCards = [
    { label: 'Total Tasks', value: stats.total, color: 'var(--teal-600)', bar: 'var(--teal-500)' },
    { label: 'Completed', value: stats.completed, color: '#16a34a', bar: '#22c55e' },
    { label: 'In Progress', value: stats.inProgress, color: '#009788', bar: '#06b6d4' },
    { label: 'Pending', value: stats.pending, color: '#b45309', bar: '#f59e0b' },
    { label: 'Overdue', value: stats.overdue, color: '#dc2626', bar: '#ef4444' },
  ];

  const getInitials = (name) => name ? name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'NA';

  if (loading) return (
    <div className="mytasks-root [font-family:'DM_Sans',_sans-serif] [min-height:100vh] [background:linear-gradient(135deg,_#f0fdfa_0%,_#e6faf7_40%,_#f0fdf9_70%,_#ecfdf5_100%)] [padding:0] [position:relative] [overflow-x:hidden]">
      <style>{style}</style>
      <div className="loading-screen [min-height:100vh] [display:flex] [align-items:center] [justify-content:center] [background:linear-gradient(135deg,_#f0fdfa,_#e6faf7)] [font-family:'DM_Sans',_sans-serif] [flex-direction:column] [gap:16px]">
        <div className="spinner [width:44px] [height:44px] [border:3px_solid_#ccfbf1] [border-top-color:#14b8a6] [border-radius:50%] [animation:spin_0.8s_linear_infinite]" />
        <span className="loading-text [font-size:14px] [color:#007a6e] [font-weight:500]">Loading your workspace…</span>
      </div>
    </div>
  );

  return (
    <div className="mytasks-root [font-family:'DM_Sans',_sans-serif] [min-height:100vh] [background:linear-gradient(135deg,_#f0fdfa_0%,_#e6faf7_40%,_#f0fdf9_70%,_#ecfdf5_100%)] [padding:0] [position:relative] [overflow-x:hidden]">
      <style>{style}</style>
      <div className="page-inner [position:relative] [z-index:1] [max-width:1280px] [margin:0_auto] [padding:24px_16px_48px] min-[640px]:[padding:32px_24px_56px] min-[1024px]:[padding:40px_40px_64px]">

        {/* Header */}
        <div className="page-header [display:flex] [flex-direction:column] [gap:16px] [margin-bottom:32px] min-[640px]:[flex-direction:row] min-[640px]:[align-items:center] min-[640px]:[justify-content:space-between]">
          <div>
            <h1 className="header-title [font-family:'Syne',_sans-serif] [font-size:clamp(22px,_4vw,_32px)] [font-weight:800] [color:#115e59] [letter-spacing:-0.5px] [line-height:1.1] [margin:0_0_4px_0]">My Tasks</h1>
            <p className="header-subtitle [font-size:14px] [color:#64748b] [margin:0] [font-weight:400]">Manage and track your assigned work</p>
            {employeeName && <p className="text-xs text-teal-600 mt-1">Welcome, {employeeName}</p>}
          </div>
          <button className="btn-primary [display:inline-flex] [align-items:center] [gap:8px] [background:linear-gradient(135deg,_#14b8a6_0%,_#0d9488_100%)] [color:#fff] [border:none] [border-radius:14px] [padding:11px_22px] [font-family:'DM_Sans',_sans-serif] [font-size:14px] [font-weight:600] [cursor:pointer] [transition:all_0.2s_ease] [box-shadow:0_4px_14px_rgba(13,148,136,0.3)] [white-space:nowrap] [align-self:flex-start] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,0.4)] hover:[background:linear-gradient(135deg,_#2dd4bf_0%,_#14b8a6_100%)] active:[transform:translateY(0)]" onClick={() => setShowAddForm(!showAddForm)}>
            <FiPlus className="text-base" /> New Task
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.1),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.1)] [overflow:hidden] [padding:24px] min-[640px]:[padding:28px_32px] [margin-bottom:20px] [background:#fee2e2] [border-color:#fecaca]">
            <div className="flex items-center gap-2 text-red-600">
              <FiAlertCircle />
              <span>{error}</span>
              <button onClick={() => setError(null)} className="ml-auto">✕</button>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="stats-grid [display:grid] [grid-template-columns:repeat(2,_1fr)] [gap:12px] [margin-bottom:24px] min-[480px]:[grid-template-columns:repeat(3,_1fr)] min-[768px]:[grid-template-columns:repeat(5,_1fr)] min-[1024px]:[gap:16px]">
          {statCards.map((s, i) => (
            <div key={i} className="stat-card [background:#ffffff] [border-radius:14px] [padding:16px] [text-align:center] [border:1px_solid_rgba(20,184,166,0.1)] [box-shadow:0_1px_3px_rgba(13,148,136,0.08),_0_1px_2px_rgba(13,148,136,0.04)] [transition:all_0.2s_ease] [position:relative] [overflow:hidden] hover:[transform:translateY(-2px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,0.14),_0_4px_12px_rgba(13,148,136,0.08)]" style={{ '--bar-color': s.bar }}>
              <div className="stat-value [font-family:'Syne',_sans-serif] [font-size:clamp(22px,_3.5vw,_28px)] [font-weight:800] [line-height:1] [margin-bottom:4px]" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-label [font-size:12px] [color:#64748b] [font-weight:500]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Add Task Form */}
        {showAddForm && (
          <div className="card card-padded mb-[20px] [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.1),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.1)] [overflow:hidden] [padding:24px] min-[640px]:[padding:28px_32px]">
            <div className="section-title [font-family:'Syne',_sans-serif] [font-size:16px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0_0_20px_0]">
              <div className="section-icon [width:30px] [height:30px] [background:linear-gradient(135deg,_#ccfbf1,_#99f6e4)] [border-radius:8px] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:14px] [flex-shrink:0]"><FiZap /></div>
              Add New Task
            </div>
            <div className="quick-add-grid [display:grid] [grid-template-columns:1fr] [gap:12px] min-[640px]:[grid-template-columns:1fr_1fr] min-[1024px]:[grid-template-columns:2fr_2fr_1fr_1.5fr]">
              <input
                className="form-input [width:100%] [padding:11px_16px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',_sans-serif] [font-size:14px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_0.2s_ease] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.15)] focus:[background:#fff]"
                type="text"
                placeholder="Task title…"
                value={newTask.title}
                onChange={e => setNewTask({ ...newTask, title: e.target.value })}
              />
              <input
                className="form-input [width:100%] [padding:11px_16px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',_sans-serif] [font-size:14px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_0.2s_ease] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.15)] focus:[background:#fff]"
                type="text"
                placeholder="Short description…"
                value={newTask.description}
                onChange={e => setNewTask({ ...newTask, description: e.target.value })}
              />
              <select
                className="form-input [width:100%] [padding:11px_16px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',_sans-serif] [font-size:14px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_0.2s_ease] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.15)] focus:[background:#fff]"
                value={newTask.projectName}
                onChange={e => setNewTask({ ...newTask, projectName: e.target.value })}
              >
                <option value="">Select Project</option>
                {projects.map(project => (
                  <option key={project._id} value={project.projectName}>{project.projectName}</option>
                ))}
              </select>
              <select
                className="form-input [width:100%] [padding:11px_16px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',_sans-serif] [font-size:14px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_0.2s_ease] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.15)] focus:[background:#fff]"
                value={newTask.priority}
                onChange={e => setNewTask({ ...newTask, priority: e.target.value })}
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
              <div className="add-row [display:flex] [gap:10px]">
                <input
                  className="form-input [width:100%] [padding:11px_16px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',_sans-serif] [font-size:14px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_0.2s_ease] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.15)] focus:[background:#fff]"
                  type="date"
                  value={newTask.dueDate}
                  onChange={e => setNewTask({ ...newTask, dueDate: e.target.value })}
                  style={{ flex: 1 }}
                />
                <button className="btn-add [display:inline-flex] [align-items:center] [gap:6px] [background:linear-gradient(135deg,_#14b8a6,_#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:11px_18px] [font-family:'DM_Sans',_sans-serif] [font-size:14px] [font-weight:600] [cursor:pointer] [transition:all_0.2s_ease] [white-space:nowrap] [box-shadow:0_4px_12px_rgba(13,148,136,0.25)] hover:[background:linear-gradient(135deg,_#33ab9f,_#14b8a6)] hover:[transform:translateY(-1px)]" onClick={handleAddTask} disabled={updatingTask === 'new'}>
                  {updatingTask === 'new' ? <FiRefreshCw className="animate-spin" /> : <FiPlus />} Add Task
                </button>
                <button className="btn-add [display:inline-flex] [align-items:center] [gap:6px] [background:linear-gradient(135deg,_#14b8a6,_#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:11px_18px] [font-family:'DM_Sans',_sans-serif] [font-size:14px] [font-weight:600] [cursor:pointer] [transition:all_0.2s_ease] [white-space:nowrap] [box-shadow:0_4px_12px_rgba(13,148,136,0.25)] hover:[background:linear-gradient(135deg,_#33ab9f,_#14b8a6)] hover:[transform:translateY(-1px)]" onClick={() => setShowAddForm(false)} style={{ background: '#94a3b8' }}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="card card-padded mb-[20px] [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.1),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.1)] [overflow:hidden] [padding:24px] min-[640px]:[padding:28px_32px]">
          <div className="filter-bar [display:flex] [flex-direction:column] [gap:12px] min-[768px]:[flex-direction:row] min-[768px]:[align-items:center] min-[768px]:[justify-content:space-between]">
            <div className="search-wrap [position:relative] [flex:1] [min-width:0]">
              <FiSearch className="search-icon [position:absolute] [left:14px] [top:50%] [transform:translateY(-50%)] [color:#33ab9f] [font-size:15px] [pointer-events:none]" />
              <input
                className="search-input [width:100%] [padding:11px_16px_11px_42px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',_sans-serif] [font-size:14px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_0.2s_ease] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.15)] focus:[background:#fff]"
                type="text"
                placeholder="Search tasks, projects, categories…"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="filter-controls [display:flex] [flex-wrap:wrap] [gap:10px]">
              <button className="btn-export [display:inline-flex] [align-items:center] [gap:6px] [background:#f0fdfa] [color:#007a6e] [border:1.5px_solid_#99f6e4] [border-radius:8px] [padding:10px_16px] [font-family:'DM_Sans',_sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_0.2s_ease] hover:[background:#ccfbf1] hover:[border-color:#5eead4]" onClick={fetchWorksheet}>
                <FiRefreshCw className="text-sm" /> Refresh
              </button>
            </div>
          </div>
        </div>

        {/* Projects and Tasks Table */}
        <div className="card mb-[20px] [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.1),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.1)] [overflow:hidden]">
          <div className="table-wrap [overflow-x:auto] [-webkit-overflow-scrolling:touch]">
            <table>
              <thead>
                <tr>
                  <th>Project / Task Details</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Due Date</th>
                  <th>Assigned By</th>
                  <th>Time</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((project, projectIdx) => {
                    const isExpanded = expandedProjects[projectIdx];
                    const projectTasks = getProjectTasks(project.projectName);
                    const status = getProjectStatus(project.endDate);
                    const isActive = status === 'active';
                    
                    return (
                      <React.Fragment key={projectIdx}>
                        {/* Project Row */}
                        <tr className="project-row" style={{ background: 'linear-gradient(135deg, #f0fdfa, #e6faf7)' }}>
                          <td colSpan="7" className="p-[0px]">
                            <div 
                              className="flex items-center justify-between p-4 cursor-pointer hover:bg-teal-100 transition"
                              onClick={() => toggleProject(projectIdx)}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${isActive ? 'from-teal-500 to-teal-600' : 'from-gray-500 to-gray-600'} flex items-center justify-center text-white text-lg`}>
                                  <FiFolder size={18} />
                                </div>
                                <div>
                                  <div className="flex items-center gap-3">
                                    <h3 className="font-bold text-gray-800">{project.projectName}</h3>
                                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${getShiftStyle(project.shift)}`}>
                                      {project.shift}
                                    </span>
                                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${isActive ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                                      {isActive ? 'Active' : 'Completed'}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                                    <span><FiCalendar className="inline mr-1" size={12} /> {formatDate(project.startDate)} → {formatDate(project.endDate)}</span>
                                    <span><FiClock className="inline mr-1" size={12} /> {project.hours} hours/day</span>
                                  </div>
                                  {project.comment && <p className="text-xs text-gray-400 mt-1">{project.comment}</p>}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="text-right">
                                  <div className="text-sm font-semibold text-teal-600">{projectTasks.length} tasks</div>
                                  <div className="text-xs text-gray-400">{projectTasks.filter(t => t.status === 'completed').length} completed</div>
                                </div>
                                {isExpanded ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
                              </div>
                            </div>
                          </td>
                        </tr>
                        
                        {/* Tasks Rows (expanded) */}
                        {isExpanded && (
                          projectTasks.length > 0 ? (
                            projectTasks.map(task => {
                              const ps = priorityStyle(task.priority);
                              const over = isOverdue(task.dueDate) && task.status !== 'completed';
                              const isUpdating = updatingTask === task.id;
                              
                              return (
                                <tr key={task.id} className="[background:#fff]">
                                  <td className="pl-[48px]">
                                    <div className="task-title [font-weight:600] [color:#1e293b] [margin-bottom:3px] [font-size:14px]">{task.title}</div>
                                    <div className="task-desc [font-size:12px] [color:#64748b] [line-height:1.4] [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] [overflow:hidden] [max-width:260px]">{task.description}</div>
                                    <span className="task-category [display:inline-block] [margin-top:6px] [background:#f0fdfa] [color:#007a6e] [border:1px_solid_#99f6e4] [border-radius:6px] [padding:2px_8px] [font-size:11px] [font-weight:600] [letter-spacing:0.03em]">{task.category}</span>
                                  </td>
                                  <td>
                                    <select
                                      className="status-select [border:none] [border-radius:20px] [padding:5px_12px] [font-family:'DM_Sans',_sans-serif] [font-size:12px] [font-weight:600] [cursor:pointer] [outline:none] [appearance:none] [-webkit-appearance:none] [transition:all_0.2s]"
                                      value={task.status === 'overdue' ? 'pending' : task.status}
                                      onChange={e => handleTaskStatusChange(task.id, task.projectName, e.target.value)}
                                      style={{ cssText: statusStyle(task.status) }}
                                      disabled={isUpdating}
                                    >
                                      <option value="pending">Pending</option>
                                      <option value="in-progress">In Progress</option>
                                      <option value="completed">Completed</option>
                                    </select>
                                    {isUpdating && <span className="ml-2 text-xs text-teal-500">Updating...</span>}
                                  </td>
                                  <td>
                                    <span className="badge [display:inline-flex] [align-items:center] [gap:5px] [border-radius:20px] [padding:5px_12px] [font-size:12px] [font-weight:600]" style={{ background: ps.bg, color: ps.color }}>
                                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: ps.dot, display: 'inline-block', marginRight: 6 }} />
                                      {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                                    </span>
                                  </td>
                                  <td>
                                    <div className="date-cell [display:flex] [align-items:center] [gap:6px] [font-size:13px] [white-space:nowrap]">
                                      <FiCalendar style={{ color: over ? '#dc2626' : 'var(--teal-400)' }} />
                                      <span className={over ? 'overdue-date' : 'normal-date'}>
                                        {task.dueDate ? formatDate(task.dueDate) : 'No date'}
                                      </span>
                                      {over && <FiAlertCircle className="text-[#dc2626]" />}
                                    </div>
                                  </td>
                                  <td>
                                    <div className="assigner-cell [display:flex] [align-items:center] [gap:6px] [font-size:13px] [color:#475569]">
                                      <div className="assigner-avatar [width:26px] [height:26px] [border-radius:50%] [background:linear-gradient(135deg,_#99f6e4,_#5eead4)] [display:flex] [align-items:center] [justify-content:center] [font-size:11px] [font-weight:700] [color:#007a6e] [flex-shrink:0]">{getInitials(task.assigner)}</div>
                                      <span>{task.assigner}</span>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="time-cell">
                                      <div className="est">Est: {task.estimatedHours}h</div>
                                      <div className="actual" style={{ color: task.actualHours > task.estimatedHours ? '#dc2626' : 'var(--teal-600)' }}>
                                        Act: {task.actualHours}h
                                      </div>
                                    </div>
                                  </td>
                                  <td>
                                    <div className="action-btns [display:flex] [gap:6px]">
                                      <button 
                                        className="btn-icon btn-icon-del [width:32px] [height:32px] [border:none] [border-radius:8px] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center] [font-size:14px] [transition:all_0.15s_ease] [background:transparent] [color:#ef4444] hover:[background:#fef2f2]" 
                                        onClick={() => handleDeleteTask(task.id, task.projectName)} 
                                        title="Delete"
                                        disabled={isUpdating}
                                      >
                                        {isUpdating ? <FiRefreshCw className="animate-spin" /> : <FiTrash2 />}
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })
                          ) : (
                            <tr className="[background:#fafafa]">
                              <td colSpan="7" className="text-center p-[32px] text-[#94a3b8]">
                                <FiFolder size={24} className="mx-auto mb-2 opacity-40" />
                                <p>No tasks assigned to this project</p>
                                <button 
                                  className="btn-add mt-2 p-[6px_12px] text-[12px] [display:inline-flex] [align-items:center] [gap:6px] [background:linear-gradient(135deg,_#14b8a6,_#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:11px_18px] [font-family:'DM_Sans',_sans-serif] [font-size:14px] [font-weight:600] [cursor:pointer] [transition:all_0.2s_ease] [white-space:nowrap] [box-shadow:0_4px_12px_rgba(13,148,136,0.25)] hover:[background:linear-gradient(135deg,_#33ab9f,_#14b8a6)] hover:[transform:translateY(-1px)]" 
                                  
                                  onClick={() => {
                                    setNewTask({ ...newTask, projectName: project.projectName });
                                    setShowAddForm(true);
                                  }}
                                >
                                  <FiPlus size={12} /> Add Task
                                </button>
                              </td>
                            </tr>
                          )
                        )}
                      </React.Fragment>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="7" className="empty-state [text-align:center] [padding:56px_24px] [color:#94a3b8]">
                      <div><FiActivity className="text-[36px]" /></div>
                      <p>No projects assigned</p>
                      <span>Contact your admin to get assigned to projects</span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Task History */}
        <TaskHistory tasks={allTasks} />

        {/* Quick Actions */}
        <div className="card card-padded mt-[24px] [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.1),_0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.1)] [overflow:hidden] [padding:24px] min-[640px]:[padding:28px_32px]">
          <div className="section-title mb-[16px] [font-family:'Syne',_sans-serif] [font-size:16px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0_0_20px_0]">
            <div className="section-icon [width:30px] [height:30px] [background:linear-gradient(135deg,_#ccfbf1,_#99f6e4)] [border-radius:8px] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:14px] [flex-shrink:0]"><FiZap /></div>
            Quick Actions
          </div>
          <div className="actions-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:12px] min-[480px]:[grid-template-columns:repeat(4,_1fr)]">
            {[
              { icon: <FiBarChart2 />, label: 'Task Analytics' },
              { icon: <FiDownload />, label: 'Export Report' },
              { icon: <FiCalendar />, label: 'Calendar View' },
              { icon: <FiFlag />, label: 'Set Priority' },
            ].map((a, i) => (
              <button key={i} className="action-btn [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [gap:8px] [padding:18px_12px] [border-radius:14px] [border:1.5px_solid_transparent] [cursor:pointer] [font-family:'DM_Sans',_sans-serif] [font-size:13px] [font-weight:600] [transition:all_0.2s_ease] [background:#f0fdfa] [color:#007a6e] [border-color:#ccfbf1] hover:[background:#ccfbf1] hover:[border-color:#5eead4] hover:[transform:translateY(-2px)] hover:[box-shadow:0_4px_16px_rgba(13,148,136,0.1),_0_2px_6px_rgba(13,148,136,0.06)]">
                {a.icon}
                {a.label}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default MyTasks;