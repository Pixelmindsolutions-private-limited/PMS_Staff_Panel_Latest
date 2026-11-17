import React, { useState, useEffect } from 'react';
import {
  FiUser, FiMail, FiPhone, FiMapPin, FiCalendar,
  FiBriefcase, FiDollarSign, FiAward, FiEdit3,
  FiSave, FiX, FiShield, FiStar, FiActivity, FiLoader
} from 'react-icons/fi';


const API_BASE = 'https://pmsbackend.pixelmindsolutions.com/api';

const StaffMyProfile = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    personal: {
      name: '',
      employeeId: '',
      email: '',
      mobile: '',
      address: '',
      joiningDate: '',
      bloodGroup: '',
    },
    professional: {
      role: '',
      department: '',
      manager: 'N/A',
      joinDate: '',
      workLocation: '',
    },
    employment: {
      salary: 'N/A',
      bankAccount: 'N/A',
      pfNumber: 'N/A',
      uanNumber: 'N/A',
      insuranceNumber: 'N/A',
    },
    skills: [],
    isActive: true
  });

  // Get token from sessionStorage
  const getToken = () => {
    const staffDetails = JSON.parse(sessionStorage.getItem('staffDetails'));
    return staffDetails?.token;
  };

  // Fetch staff profile from backend
  const fetchStaffProfile = async () => {
    const token = getToken();
    
    if (!token) {
      setError('Authentication required. Please login again.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/staff/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (data.success) {
        const staff = data.data;
        
        // Format address from address object
        const formattedAddress = staff.address ? 
          `${staff.address.street || ''}${staff.address.street ? ', ' : ''}${staff.address.city || ''}${staff.address.city ? ', ' : ''}${staff.address.state || ''}${staff.address.pincode ? ' - ' + staff.address.pincode : ''}` : 'Not provided';
        
        setProfileData({
          personal: {
            name: staff.employeeName || '',
            employeeId: staff.employeeId || '',
            email: staff.email || '',
            mobile: staff.mobile || '',
            address: formattedAddress || 'Not provided',
            joiningDate: staff.joiningDate ? new Date(staff.joiningDate).toLocaleDateString() : 'N/A',
            bloodGroup: staff.bloodGroup || 'Not specified',
          },
          professional: {
            role: staff.role || '',
            department: getDepartmentFromRole(staff.role),
            manager: 'Not Assigned',
            joinDate: staff.joiningDate ? new Date(staff.joiningDate).toLocaleDateString() : 'N/A',
            workLocation: 'Office',
          },
          employment: {
            salary: 'To be updated',
            bankAccount: 'To be updated',
            pfNumber: 'To be updated',
            uanNumber: 'To be updated',
            insuranceNumber: 'To be updated',
          },
          skills: getSkillsFromRole(staff.role),
          isActive: staff.isActive
        });
      } else {
        setError(data.message || 'Failed to load profile');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get department based on role
  const getDepartmentFromRole = (role) => {
    const roleDeptMap = {
      'Admin': 'Administration',
      'Manager': 'Management',
      'HR': 'Human Resources',
      'Full Stack Developer': 'Development',
      'Frontend Developer': 'Development',
      'Backend Developer': 'Development',
      'Designer': 'Design',
      'QA Engineer': 'Quality Assurance',
      'DevOps Engineer': 'Infrastructure',
      'Project Manager': 'Project Management',
      'Teacher': 'Education',
      'Accountant': 'Finance',
      'Librarian': 'Library',
      'Staff': 'General'
    };
    return roleDeptMap[role] || 'General';
  };

  // Helper function to get skills based on role
  const getSkillsFromRole = (role) => {
    const skillMap = {
      'Full Stack Developer': ['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript', 'REST APIs'],
      'Frontend Developer': ['React', 'HTML/CSS', 'JavaScript', 'Tailwind CSS', 'UI/UX Design'],
      'Backend Developer': ['Node.js', 'Python', 'SQL', 'MongoDB', 'API Development'],
      'DevOps Engineer': ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Linux'],
      'Project Manager': ['Agile', 'Scrum', 'Team Leadership', 'Risk Management', 'Client Communication'],
      'Designer': ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Prototyping'],
      'QA Engineer': ['Testing', 'Automation', 'Selenium', 'JIRA', 'Bug Tracking'],
      'HR': ['Recruitment', 'Employee Relations', 'Performance Management', 'HR Policies'],
      'Manager': ['Leadership', 'Strategic Planning', 'Team Management', 'Decision Making']
    };
    return skillMap[role] || ['Team Work', 'Communication', 'Problem Solving'];
  };

  useEffect(() => {
    fetchStaffProfile();
  }, []);

  const handleSave = async () => {
    setLoading(true);
    const token = getToken();
    
    try {
      // You can implement update profile API here
      alert('Profile update feature coming soon!');
      setIsEditing(false);
    } catch (err) {
      console.error('Update error:', err);
      alert('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => setIsEditing(false);
  
  const handleChange = (section, field, value) =>
    setProfileData(p => ({ ...p, [section]: { ...p[section], [field]: value } }));

  const initials = profileData.personal.name ? profileData.personal.name.split(' ').map(n => n[0]).join('') : 'S';

  // Field component
  const Field = ({ label, value, section, fieldKey, type = 'text', icon, readOnly = false }) => (
    <div className="field-wrap">
      <label className="field-label [display:block] [font-size:10px] [font-weight:700] [color:#14b8a6] [text-transform:uppercase] [letter-spacing:.06em] [margin-bottom:6px]">{label}</label>
      {isEditing && section && !readOnly ? (
        <div className="edit-input-wrap [position:relative]">
          {icon && <span className="edit-input-icon [position:absolute] [left:12px] [top:50%] [transform:translateY(-50%)] [color:#33ab9f] [font-size:13px] [pointer-events:none]">{icon}</span>}
          {type === 'textarea' ? (
            <textarea rows={3}
              className={`edit-input${icon ? ' edit-input-has-icon' : ''}`}
              value={value}
              onChange={e => handleChange(section, fieldKey, e.target.value)}/>
          ) : (
            <input type={type}
              className={`edit-input${icon ? ' edit-input-has-icon' : ''}`}
              value={value}
              onChange={e => handleChange(section, fieldKey, e.target.value)}/>
          )}
        </div>
      ) : (
        <div className="field-val [display:flex] [align-items:center] [gap:7px]">
          {icon && <span className="field-icon [color:#5eead4] [font-size:13px] [flex-shrink:0]">{icon}</span>}
          <span className="field-text [font-size:13px] [font-weight:700] [color:#115e59]">{value || 'Not provided'}</span>
        </div>
      )}
    </div>
  );

  // Read-only field component
  const ReadField = ({ label, value, icon }) => (
    <div className="field-wrap">
      <label className="field-label [display:block] [font-size:10px] [font-weight:700] [color:#14b8a6] [text-transform:uppercase] [letter-spacing:.06em] [margin-bottom:6px]">{label}</label>
      <div className="field-val [display:flex] [align-items:center] [gap:7px]">
        {icon && <span className="field-icon [color:#5eead4] [font-size:13px] [flex-shrink:0]">{icon}</span>}
        <span className="field-text [font-size:13px] [font-weight:700] [color:#115e59]">{value || 'Not provided'}</span>
      </div>
    </div>
  );

  // Section component
  const Section = ({ icon, title, badge, children, className = '' }) => (
    <div className={`card ${className}`}>
      <div className="section-hdr [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:18px]">
        <h3 className="section-title [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0]">
          <span className="section-icon [width:28px] [height:28px] [border-radius:8px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:12px]">{icon}</span>
          {title}
        </h3>
        {badge}
      </div>
      {children}
    </div>
  );

  if (loading) {
    return (
      <div className="loading-container [display:flex] [justify-content:center] [align-items:center] [min-height:100vh]">
        <div className="text-center">
          <FiLoader className="animate-spin text-[#009788]" size={40}  />
          <p className="mt-3 text-gray-500">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [min-height:100vh] [text-align:center] [padding:20px]">
        <div className="bg-red-50 p-8 rounded-2xl max-w-md">
          <h2 className="text-xl font-bold text-red-700 mb-2">Error Loading Profile</h2>
          <p className="text-gray-600">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-teal-600 text-white rounded-lg"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="prof-root before:content-[''] before:fixed before:-top-[180px] before:-right-[180px] before:w-[540px] before:h-[540px] before:bg-[radial-gradient(circle,rgba(20,184,166,0.09)_0%,transparent_70%)] before:pointer-events-none before:z-0 after:content-[''] after:fixed after:-bottom-[140px] after:-left-[140px] after:w-[460px] after:h-[460px] after:bg-[radial-gradient(circle,rgba(13,148,136,0.07)_0%,transparent_70%)] after:pointer-events-none after:z-0 [font-family:'DM_Sans',sans-serif] [min-height:100vh] [background:linear-gradient(135deg,#f0fdfa_0%,#e6faf7_40%,#f0fdf9_70%,#ecfdf5_100%)] [position:relative] [overflow-x:hidden] [padding:20px_14px_64px] min-[480px]:[padding:24px_18px_64px] min-[640px]:[padding:32px_24px_72px] min-[1024px]:[padding:40px_40px_80px]">
      <div className="prof-inner [position:relative] [z-index:1] [max-width:1100px] [margin:0_auto]">

        {/* Page header */}
        <div className="page-hdr [display:flex] [flex-direction:column] [gap:14px] [margin-bottom:28px] min-[600px]:[flex-direction:row] min-[600px]:[align-items:flex-start] min-[600px]:[justify-content:space-between]">
          <div>
            <h1 className="page-title [font-family:'Syne',sans-serif] [font-size:clamp(20px,4vw,28px)] [font-weight:800] [color:#115e59] [letter-spacing:-.5px] [margin:0_0_3px]">My Profile</h1>
            <p className="page-sub [font-size:13px] [color:#64748b] [margin:0]">Manage your personal and professional information</p>
          </div>
          <div className="hdr-btns [display:flex] [gap:9px] [flex-wrap:wrap] [align-items:flex-start]">
            {!isEditing ? (
              <button className="btn-edit [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:14px] [padding:10px_18px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_4px_14px_rgba(13,148,136,.28)] [white-space:nowrap] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_20px_rgba(13,148,136,.38)]" onClick={() => setIsEditing(true)}>
                <FiEdit3 className="text-sm"/>Edit Profile
              </button>
            ) : (
              <>
                <button className="btn-save [display:inline-flex] [align-items:center] [gap:7px] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:14px] [padding:10px_18px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [box-shadow:0_4px_14px_rgba(13,148,136,.28)] [white-space:nowrap] hover:[transform:translateY(-1px)]" onClick={handleSave}>
                  <FiSave className="text-sm"/>Save Changes
                </button>
                <button className="btn-cancel [display:inline-flex] [align-items:center] [gap:7px] [background:#ffffff] [color:#007a6e] [border:1.5px_solid_#99f6e4] [border-radius:14px] [padding:9px_16px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_.2s] [white-space:nowrap] hover:[background:#f0fdfa]" onClick={handleCancel}>
                  <FiX className="text-sm"/>Cancel
                </button>
              </>
            )}
          </div>
        </div>

        <div className="layout-grid [display:grid] [grid-template-columns:1fr] [gap:18px] min-[1024px]:[grid-template-columns:280px_1fr] min-[1024px]:[gap:22px] min-[1024px]:[align-items:start]">

          {/* Profile sidebar */}
          <div>
            <div className="card profile-card [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)] [border:1px_solid_rgba(20,184,166,.12)] [padding:20px] min-[480px]:[padding:22px_24px] [position:sticky] [top:24px]">
              <div className="avatar-section [display:flex] [flex-direction:column] [align-items:center] [text-align:center] [padding-bottom:18px] [margin-bottom:18px] [border-bottom:1px_solid_#ccfbf1]">
                <div className="avatar [width:80px] [height:80px] [border-radius:20px] [background:linear-gradient(135deg,#33ab9f,#007a6e)] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-family:'Syne',sans-serif] [font-size:26px] [font-weight:800] [margin-bottom:12px] [box-shadow:0_6px_20px_rgba(13,148,136,.30)] min-[480px]:[width:92px] min-[480px]:[height:92px] min-[480px]:[font-size:30px]">{initials}</div>
                <p className="profile-name [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:800] [color:#115e59] [margin:0_0_3px]">{profileData.personal.name}</p>
                <p className="profile-role [font-size:12px] [color:#64748b] [margin:0_0_8px]">{profileData.professional.role}</p>
                <span className="dept-chip [display:inline-block] [background:#f0fdfa] [color:#007a6e] [border:1px_solid_#99f6e4] [border-radius:20px] [font-size:10px] [font-weight:700] [padding:3px_11px]">{profileData.professional.department}</span>
              </div>

              {/* Quick stats */}
              <div className="quick-stats [display:grid] [grid-template-columns:1fr_1fr] [gap:10px] [margin-bottom:14px]">
                <div className="qs-tile [display:flex] [flex-direction:column] [align-items:center] [padding:11px_8px] [background:#f0fdfa] [border:1px_solid_#ccfbf1] [border-radius:14px] [transition:all_.2s] hover:[transform:translateY(-2px)] hover:[box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)]">
                  <FiAward className="qs-icon [font-size:15px] [color:#14b8a6] [margin-bottom:4px]"/>
                  <span className="qs-label [font-size:9px] [color:#94a3b8] [font-weight:600] [text-transform:uppercase] [letter-spacing:.04em] [margin-bottom:2px]">Performance</span>
                  <span className="qs-val [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:800] [color:#115e59]">92%</span>
                </div>
                <div className="qs-tile [display:flex] [flex-direction:column] [align-items:center] [padding:11px_8px] [background:#f0fdfa] [border:1px_solid_#ccfbf1] [border-radius:14px] [transition:all_.2s] hover:[transform:translateY(-2px)] hover:[box-shadow:0_4px_16px_rgba(13,148,136,.10),0_2px_6px_rgba(13,148,136,.06)]">
                  <FiActivity className="qs-icon [font-size:15px] [color:#14b8a6] [margin-bottom:4px]"/>
                  <span className="qs-label [font-size:9px] [color:#94a3b8] [font-weight:600] [text-transform:uppercase] [letter-spacing:.04em] [margin-bottom:2px]">Attendance</span>
                  <span className="qs-val [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:800] [color:#115e59]">95%</span>
                </div>
              </div>

              {/* Employee ID */}
              <div className="emp-id-chip [background:#f0fdfa] [border:1px_solid_#ccfbf1] [border-radius:14px] [padding:10px] [text-align:center] [margin-bottom:14px]">
                <div className="emp-id-label [font-size:9px] [color:#94a3b8] [font-weight:700] [text-transform:uppercase] [letter-spacing:.06em] [margin-bottom:2px]">Employee ID</div>
                <div className="emp-id-val [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:800] [color:#007a6e]">{profileData.personal.employeeId}</div>
              </div>

              {/* Contact info */}
              <div className="contact-list [display:flex] [flex-direction:column] [gap:9px]">
                <div className="contact-item [display:flex] [align-items:center] [gap:9px] [font-size:11px] [color:#007a6e]">
                  <div className="contact-icon-wrap [width:26px] [height:26px] [border-radius:7px] [background:#f0fdfa] [border:1px_solid_#ccfbf1] [display:flex] [align-items:center] [justify-content:center] [color:#14b8a6] [font-size:11px] [flex-shrink:0]"><FiMail /></div>
                  <span className="contact-text [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap] [font-weight:500]">{profileData.personal.email}</span>
                </div>
                <div className="contact-item [display:flex] [align-items:center] [gap:9px] [font-size:11px] [color:#007a6e]">
                  <div className="contact-icon-wrap [width:26px] [height:26px] [border-radius:7px] [background:#f0fdfa] [border:1px_solid_#ccfbf1] [display:flex] [align-items:center] [justify-content:center] [color:#14b8a6] [font-size:11px] [flex-shrink:0]"><FiPhone /></div>
                  <span className="contact-text [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap] [font-weight:500]">{profileData.personal.mobile}</span>
                </div>
                <div className="contact-item [display:flex] [align-items:center] [gap:9px] [font-size:11px] [color:#007a6e]">
                  <div className="contact-icon-wrap [width:26px] [height:26px] [border-radius:7px] [background:#f0fdfa] [border:1px_solid_#ccfbf1] [display:flex] [align-items:center] [justify-content:center] [color:#14b8a6] [font-size:11px] [flex-shrink:0]"><FiMapPin /></div>
                  <span className="contact-text [overflow:hidden] [text-overflow:ellipsis] [white-space:nowrap] [font-weight:500]">{profileData.professional.workLocation}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Detail sections */}
          <div className="detail-stack [display:flex] [flex-direction:column] [gap:16px]">

            {/* Personal Information */}
            <Section
              icon={<FiUser className="text-[12px]"/>}
              title="Personal Information"
              badge={
                <div className="active-badge [display:inline-flex] [align-items:center] [gap:5px] [font-size:10px] [font-weight:700] [color:#059669] [background:#ecfdf5] [border:1px_solid_#a7f3d0] [border-radius:20px] [padding:3px_10px]">
                  <div className="pulse-dot [width:6px] [height:6px] [border-radius:50%] [background:#34d399] [animation:pulse_1.5s_ease-in-out_infinite]"/>{profileData.isActive ? 'Active' : 'Inactive'}
                </div>
              }
            >
              <div className="fields-grid [display:grid] [grid-template-columns:1fr] [gap:14px] min-[480px]:[grid-template-columns:1fr_1fr] min-[480px]:[gap:16px]">
                <Field label="Full Name" value={profileData.personal.name} section="personal" fieldKey="name" readOnly />
                <Field label="Email" value={profileData.personal.email} section="personal" fieldKey="email" type="email" icon={<FiMail />} readOnly />
                <Field label="Mobile" value={profileData.personal.mobile} section="personal" fieldKey="mobile" type="tel" icon={<FiPhone />} readOnly />
                <Field label="Joining Date" value={profileData.personal.joiningDate} section="personal" fieldKey="joiningDate" type="date" readOnly />
                <ReadField label="Blood Group" value={profileData.personal.bloodGroup} icon={<FiShield />} />
                <div className="col-span-2 [grid-column:1/-1]">
                  <Field label="Address" value={profileData.personal.address} section="personal" fieldKey="address" type="textarea" icon={<FiMapPin />} readOnly />
                </div>
              </div>
            </Section>

            {/* Professional Information */}
            <Section icon={<FiBriefcase className="text-[12px]"/>} title="Professional Information">
              <div className="fields-grid [display:grid] [grid-template-columns:1fr] [gap:14px] min-[480px]:[grid-template-columns:1fr_1fr] min-[480px]:[gap:16px]">
                <ReadField label="Role" value={profileData.professional.role} />
                <ReadField label="Department" value={profileData.professional.department} />
                <ReadField label="Reporting Manager" value={profileData.professional.manager} icon={<FiUser />} />
                <ReadField label="Join Date" value={profileData.professional.joinDate} icon={<FiCalendar />} />
                <ReadField label="Work Location" value={profileData.professional.workLocation} icon={<FiMapPin />} />
              </div>
            </Section>

            {/* Skills + Employment */}
            <div className="bottom-row [display:grid] [grid-template-columns:1fr] [gap:16px] min-[640px]:[grid-template-columns:1fr_1fr]">

              <Section icon={<FiStar className="text-[12px]"/>} title="Skills & Expertise">
                <div className="skills-wrap [display:flex] [flex-wrap:wrap] [gap:7px]">
                  {profileData.skills.map((s, i) => (
                    <span key={i} className="skill-tag [padding:5px_12px] [background:#f0fdfa] [color:#007a6e] [border:1px_solid_#99f6e4] [border-radius:20px] [font-size:11px] [font-weight:700] [transition:all_.15s] [cursor:default] hover:[background:#ccfbf1]">{s}</span>
                  ))}
                </div>
              </Section>

              <Section icon={<FiDollarSign className="text-[12px]"/>} title="Employment Details">
                <div className="emp-row [display:flex] [align-items:center] [justify-content:space-between] [padding:9px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none]">
                  <span className="emp-key [font-size:11px] [color:#64748b] [font-weight:500]">Salary</span>
                  <span className="emp-val [font-size:12px] [font-weight:800] [color:#007a6e]">{profileData.employment.salary}</span>
                </div>
                <div className="emp-row [display:flex] [align-items:center] [justify-content:space-between] [padding:9px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none]">
                  <span className="emp-key [font-size:11px] [color:#64748b] [font-weight:500]">Bank Account</span>
                  <span className="emp-val [font-size:12px] [font-weight:800] [color:#007a6e]">{profileData.employment.bankAccount}</span>
                </div>
                <div className="emp-row [display:flex] [align-items:center] [justify-content:space-between] [padding:9px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none]">
                  <span className="emp-key [font-size:11px] [color:#64748b] [font-weight:500]">PF Number</span>
                  <span className="emp-val [font-size:12px] [font-weight:800] [color:#007a6e]">{profileData.employment.pfNumber}</span>
                </div>
                <div className="emp-row [display:flex] [align-items:center] [justify-content:space-between] [padding:9px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none]">
                  <span className="emp-key [font-size:11px] [color:#64748b] [font-weight:500]">UAN Number</span>
                  <span className="emp-val [font-size:12px] [font-weight:800] [color:#007a6e]">{profileData.employment.uanNumber}</span>
                </div>
                <div className="emp-row [display:flex] [align-items:center] [justify-content:space-between] [padding:9px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none]">
                  <span className="emp-key [font-size:11px] [color:#64748b] [font-weight:500]">Insurance No.</span>
                  <span className="emp-val [font-size:12px] [font-weight:800] [color:#007a6e]">{profileData.employment.insuranceNumber}</span>
                </div>
              </Section>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffMyProfile;