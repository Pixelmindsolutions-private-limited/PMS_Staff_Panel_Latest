import React, { useCallback, useEffect, useState } from "react";
import {
  FiUser, FiMail, FiPhone, FiMapPin, FiCalendar, FiBriefcase,
  FiDollarSign, FiEdit3, FiSave, FiX, FiShield, FiStar,
  FiLoader, FiAlertCircle, FiRefreshCw, FiCheckCircle,
  FiHash, FiClock, FiCreditCard, FiLayers,
} from "react-icons/fi";

const API_BASE = "https://pmsbackend.pixelmindsolutions.com/api";

const roleDepartments = {
  Admin: "Administration", Manager: "Management", HR: "Human Resources",
  "Full Stack Developer": "Development", "Full-Stack Developer": "Development",
  "Frontend Developer": "Development", "React Developer": "Development",
  "Backend Developer": "Development", "Node.js Developer": "Development",
  "Flutter Developer": "Development", Designer: "Design",
  "UI/UX Designer": "Design", "Graphic Designer": "Design",
  "QA Engineer": "Quality Assurance", Tester: "Quality Assurance",
  Testing: "Quality Assurance", "DevOps Engineer": "Infrastructure",
  "Project Manager": "Project Management", Teacher: "Education",
  Accountant: "Finance", Librarian: "Library", Staff: "General",
};

const roleSkills = {
  "Full Stack Developer": ["React", "Node.js", "MongoDB", "Express", "JavaScript", "REST APIs"],
  "Full-Stack Developer": ["React", "Node.js", "MongoDB", "Express", "JavaScript", "REST APIs"],
  "Frontend Developer": ["React", "HTML/CSS", "JavaScript", "Tailwind CSS", "UI/UX Design"],
  "React Developer": ["React", "JavaScript", "HTML/CSS", "Tailwind CSS"],
  "Backend Developer": ["Node.js", "Python", "SQL", "MongoDB", "API Development"],
  "Node.js Developer": ["Node.js", "Express", "MongoDB", "REST APIs"],
  "Flutter Developer": ["Flutter", "Dart", "Mobile Development"],
  "DevOps Engineer": ["Docker", "Kubernetes", "AWS", "CI/CD", "Linux"],
  "Project Manager": ["Agile", "Scrum", "Team Leadership", "Risk Management", "Client Communication"],
  Designer: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "Prototyping"],
  "UI/UX Designer": ["Figma", "Prototyping", "UI/UX Design"],
  "Graphic Designer": ["Photoshop", "Illustrator", "Visual Design"],
  "QA Engineer": ["Testing", "Automation", "Selenium", "JIRA", "Bug Tracking"],
  Tester: ["Testing", "Bug Tracking", "Quality Assurance"],
  Testing: ["Testing", "Bug Tracking", "Quality Assurance"],
  HR: ["Recruitment", "Employee Relations", "Performance Management", "HR Policies"],
  Manager: ["Leadership", "Strategic Planning", "Team Management", "Decision Making"],
};

const emptyProfile = {
  personal: { name: "", employeeId: "", email: "", mobile: "", address: "", joiningDate: "", bloodGroup: "" },
  professional: { role: "", department: "", manager: "Not Assigned", joinDate: "", workLocation: "Office" },
  employment: { salary: "To be updated", bankAccount: "To be updated", pfNumber: "To be updated", uanNumber: "To be updated", insuranceNumber: "To be updated" },
  skills: [], isActive: true,
};

const prettyDate = (value) => {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

const formatAddress = (address) => {
  if (typeof address === "string") return address.trim() || "Not provided";
  if (!address || typeof address !== "object") return "Not provided";
  return [address.street, address.city, address.state, address.pincode].filter(Boolean).join(", ") || "Not provided";
};

const Section = ({ title, description, icon: Icon, children, right }) => (
  <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700"><Icon size={19} /></span>
        <div>
          <h2 className="text-sm font-bold text-slate-900 sm:text-base">{title}</h2>
          {description && <p className="mt-0.5 text-xs text-slate-500">{description}</p>}
        </div>
      </div>
      {right}
    </div>
    <div className="p-5 sm:p-6">{children}</div>
  </section>
);

const InfoField = ({ label, value, icon: Icon, full = false, editable = false, onChange, multiline = false }) => (
  <div className={full ? "min-w-0 sm:col-span-2" : "min-w-0"}>
    <label className="mb-2 block text-xs font-semibold text-slate-500">{label}</label>
    {editable ? (
      multiline ? (
        <textarea rows={3} value={value ?? ""} onChange={(e) => onChange(e.target.value)}
          className="w-full resize-y rounded-xl border border-teal-200 bg-teal-50/40 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100" />
      ) : (
        <input value={value ?? ""} onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-teal-200 bg-teal-50/40 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100" />
      )
    ) : (
      <div className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-sm font-medium text-slate-800">
        {Icon && <Icon className="shrink-0 text-teal-600" size={16} />}
        <span className="min-w-0 break-words">{value === 0 ? "0" : value || "Not provided"}</span>
      </div>
    )}
  </div>
);

const StaffMyProfile = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState(emptyProfile);
  const [originalProfile, setOriginalProfile] = useState(emptyProfile);

  const getToken = () => {
    try { return JSON.parse(sessionStorage.getItem("staffDetails") || "null")?.token; }
    catch { return null; }
  };

  const fetchStaffProfile = useCallback(async () => {
    const token = getToken();
    if (!token) { setError("Authentication required. Please login again."); setLoading(false); return; }
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/staff/profile`, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      });
      const data = await response.json();
      if (!response.ok || !data.success || !data.data) throw new Error(data.message || "Failed to load profile");
      const staff = data.data;
      const mapped = {
        personal: {
          name: staff.employeeName || "", employeeId: staff.employeeId || "",
          email: staff.email || "", mobile: staff.mobile || "",
          address: formatAddress(staff.address), joiningDate: prettyDate(staff.joiningDate),
          bloodGroup: staff.bloodGroup || "Not specified",
        },
        professional: {
          role: staff.role || "", department: roleDepartments[staff.role] || "General",
          manager: "Not Assigned", joinDate: prettyDate(staff.joiningDate), workLocation: "Office",
        },
        employment: {
          salary: "To be updated", bankAccount: "To be updated", pfNumber: "To be updated",
          uanNumber: "To be updated", insuranceNumber: "To be updated",
        },
        skills: roleSkills[staff.role] || ["Team Work", "Communication", "Problem Solving"],
        isActive: Boolean(staff.isActive),
      };
      setProfileData(mapped);
      setOriginalProfile(mapped);
      setIsEditing(false);
    } catch (err) {
      console.error("Fetch profile error:", err);
      setError(err.message || "Network error. Please try again.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchStaffProfile(); }, [fetchStaffProfile]);

  const handleChange = (section, field, value) =>
    setProfileData((prev) => ({ ...prev, [section]: { ...prev[section], [field]: value } }));

  const handleSave = () => {
    // No update endpoint was provided in the original component.
    window.alert("Profile update feature coming soon!");
    setProfileData(originalProfile);
    setIsEditing(false);
  };

  const handleCancel = () => { setProfileData(originalProfile); setIsEditing(false); };
  const p = profileData.personal;
  const pro = profileData.professional;
  const initials = (p.name || "S").trim().split(/\s+/).slice(0, 2).map((s) => s[0]).join("").toUpperCase();

  if (loading) return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center gap-4 bg-slate-50">
      <FiLoader className="animate-spin text-teal-600" size={36} />
      <p className="text-sm font-medium text-slate-500">Loading your profile...</p>
    </div>
  );

  if (error) return (
    <div className="flex min-h-[75vh] items-center justify-center bg-slate-50 p-5">
      <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
        <FiAlertCircle size={34} className="mx-auto mb-4 text-red-500" />
        <h2 className="text-lg font-bold text-slate-900">Unable to load profile</h2>
        <p className="mt-2 text-sm text-slate-500">{error}</p>
        <button onClick={fetchStaffProfile} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"><FiRefreshCw /> Retry</button>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-teal-700"><FiUser /> Staff Workspace / Profile</div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">My Profile</h1>
            <p className="mt-1.5 text-sm text-slate-500">Your personal and professional information, all in one place.</p>
          </div>
          {/* <div className="flex flex-wrap gap-2">
            {isEditing ? (
              <>
                <button onClick={handleCancel} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"><FiX /> Cancel</button>
                <button onClick={handleSave} className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"><FiSave /> Save Changes</button>
              </>
            ) : (
              <button onClick={() => setIsEditing(true)} className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"><FiEdit3 /> Edit Profile</button>
            )}
          </div> */}
        </header>

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-6">
          <aside className="space-y-5 lg:sticky lg:top-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="h-24 bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-600" />
              <div className="relative px-5 pb-5 text-center">
                <div className="mx-auto -mt-11 flex h-[88px] w-[88px] items-center justify-center rounded-2xl border-4 border-white bg-gradient-to-br from-teal-500 to-teal-700 text-2xl font-bold text-white shadow-md">{initials}</div>
                <h2 className="mt-3 break-words text-lg font-bold text-slate-900">{p.name || "Staff Member"}</h2>
                <p className="mt-1 text-sm text-slate-500">{pro.role || "Staff"}</p>
                <span className="mt-3 inline-flex rounded-full border border-teal-100 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">{pro.department}</span>
                <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-left">
                  <div><p className="text-[11px] font-medium text-slate-500">Employee ID</p><p className="mt-1 break-all text-sm font-bold text-slate-800">{p.employeeId || "N/A"}</p></div>
                  <FiHash className="shrink-0 text-teal-600" size={20} />
                </div>
                <div className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${profileData.isActive ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
                  <span className={`h-2 w-2 rounded-full ${profileData.isActive ? "bg-emerald-500" : "bg-red-500"}`} />
                  {profileData.isActive ? "Active Employee" : "Inactive Employee"}
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-sm font-bold text-slate-900">Contact Details</h3>
              <div className="space-y-4">
                <div className="flex min-w-0 items-start gap-3"><span className="rounded-lg bg-teal-50 p-2 text-teal-700"><FiMail /></span><div className="min-w-0"><p className="text-[11px] text-slate-500">Email</p><p className="break-all text-xs font-semibold text-slate-800">{p.email || "Not provided"}</p></div></div>
                <div className="flex min-w-0 items-start gap-3"><span className="rounded-lg bg-teal-50 p-2 text-teal-700"><FiPhone /></span><div><p className="text-[11px] text-slate-500">Mobile</p><p className="text-xs font-semibold text-slate-800">{p.mobile || "Not provided"}</p></div></div>
                <div className="flex min-w-0 items-start gap-3"><span className="rounded-lg bg-teal-50 p-2 text-teal-700"><FiMapPin /></span><div><p className="text-[11px] text-slate-500">Work Location</p><p className="text-xs font-semibold text-slate-800">{pro.workLocation}</p></div></div>
              </div>
            </div>
          </aside>

          <div className="min-w-0 space-y-5">
            <Section title="Personal Information" description="Your basic employee details" icon={FiUser} right={<span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700"><FiCheckCircle /> Staff Record</span>}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoField label="Full Name" value={p.name} icon={FiUser} />
                <InfoField label="Email Address" value={p.email} icon={FiMail} />
                <InfoField label="Mobile Number" value={p.mobile} icon={FiPhone} />
                <InfoField label="Joining Date" value={p.joiningDate} icon={FiCalendar} />
                <InfoField label="Blood Group" value={p.bloodGroup} icon={FiShield} />
                <InfoField label="Employee ID" value={p.employeeId} icon={FiHash} />
                <InfoField label="Residential Address" value={p.address} icon={FiMapPin} full />
              </div>
            </Section>

            <Section title="Professional Information" description="Your role and reporting details" icon={FiBriefcase}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoField label="Job Role" value={pro.role} icon={FiBriefcase} />
                <InfoField label="Department" value={pro.department} icon={FiLayers} />
                <InfoField label="Reporting Manager" value={pro.manager} icon={FiUser} />
                <InfoField label="Date of Joining" value={pro.joinDate} icon={FiCalendar} />
                <InfoField label="Work Location" value={pro.workLocation} icon={FiMapPin} />
                <InfoField label="Employment Status" value={profileData.isActive ? "Active" : "Inactive"} icon={FiClock} />
              </div>
            </Section>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              <Section title="Skills & Expertise" description="Suggested from your job role" icon={FiStar}>
                <div className="flex flex-wrap gap-2">
                  {profileData.skills.map((skill, index) => (
                    <span key={`${skill}-${index}`} className="rounded-lg border border-teal-100 bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800">{skill}</span>
                  ))}
                </div>
              </Section>
              <Section title="Employment Details" description="Payroll and statutory information" icon={FiDollarSign}>
                <div className="divide-y divide-slate-100">
                  {[
                    ["Salary", profileData.employment.salary, FiDollarSign],
                    ["Bank Account", profileData.employment.bankAccount, FiCreditCard],
                    ["PF Number", profileData.employment.pfNumber, FiHash],
                    ["UAN Number", profileData.employment.uanNumber, FiHash],
                    ["Insurance No.", profileData.employment.insuranceNumber, FiShield],
                  ].map(([label, value, Icon]) => (
                    <div key={label} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                      <span className="flex items-center gap-2 text-xs text-slate-500"><Icon className="text-teal-600" /> {label}</span>
                      <span className="max-w-[55%] break-all text-right text-xs font-semibold text-slate-800">{value}</span>
                    </div>
                  ))}
                </div>
              </Section>
            </div>
            {isEditing && <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">Profile editing is not connected to an update API yet. Saving will not modify your server profile.</p>}
          </div>
        </div>
      </div>
    </main>
  );
};

export default StaffMyProfile;
