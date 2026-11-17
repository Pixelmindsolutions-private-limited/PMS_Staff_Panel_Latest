import React, { useState } from 'react';
import {
  FiCalendar, FiClock, FiUser, FiFileText,
  FiSend, FiX, FiCheck, FiAlertCircle
} from 'react-icons/fi';

const leaveTypes = [
  { value: 'casual',   label: 'Casual Leave',      balance: 7 },
  { value: 'sick',     label: 'Sick Leave',         balance: 8 },
  { value: 'earned',   label: 'Earned Leave',       balance: 7 },
  { value: 'optional', label: 'Optional Holiday',   balance: 2 },
];

const ApplyLeave = () => {
  const [formData, setFormData] = useState({
    leaveType: '', startDate: '', endDate: '',
    duration: '', reason: '', contact: '', handoverTo: ''
  });
  const [showPreview, setShowPreview] = useState(false);

  const handleChange = e => setFormData(p => ({ ...p, [e.target.name]: e.target.value }));

  const calcDuration = () => {
    if (formData.startDate && formData.endDate) {
      const diff = Math.ceil(Math.abs(new Date(formData.endDate) - new Date(formData.startDate)) / 86400000) + 1;
      setFormData(p => ({ ...p, duration: diff }));
    }
  };

  const getBalance = t => (leaveTypes.find(l => l.value === t) || {}).balance || 0;

  const confirmApplication = () => {
    alert('Leave application submitted successfully!');
    setShowPreview(false);
    setFormData({ leaveType: '', startDate: '', endDate: '', duration: '', reason: '', contact: '', handoverTo: '' });
  };

  const selectedLeave = leaveTypes.find(l => l.value === formData.leaveType);

  return (
    <div className="al-root before:content-[''] before:fixed before:-top-[180px] before:-right-[180px] before:w-[540px] before:h-[540px] before:bg-[radial-gradient(circle,rgba(20,184,166,0.09)_0%,transparent_70%)] before:pointer-events-none before:z-0 after:content-[''] after:fixed after:-bottom-[140px] after:-left-[140px] after:w-[460px] after:h-[460px] after:bg-[radial-gradient(circle,rgba(13,148,136,0.07)_0%,transparent_70%)] after:pointer-events-none after:z-0 [font-family:'DM_Sans',sans-serif] [min-height:100vh] [background:linear-gradient(135deg,#f0fdfa_0%,#e6faf7_40%,#f0fdf9_70%,#ecfdf5_100%)] [position:relative] [overflow-x:hidden]">
      <div className="al-inner [position:relative] [z-index:1] [max-width:960px] [margin:0_auto] [padding:24px_16px_64px] min-[640px]:[padding:32px_24px_64px] min-[1024px]:[padding:40px_40px_72px]">

        {/* Header */}
        <div className="al-header [text-align:center] [margin-bottom:36px]">
          <h1 className="al-title [font-family:'Syne',sans-serif] [font-size:clamp(22px,4vw,30px)] [font-weight:800] [color:#115e59] [letter-spacing:-0.5px] [display:inline-flex] [align-items:center] [gap:12px] [margin:0_0_6px]">
            <span className="al-title-icon [width:42px] [height:42px] [background:linear-gradient(135deg,#33ab9f,#009788)] [border-radius:12px] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:18px] [box-shadow:0_4px_14px_rgba(13,148,136,0.3)]"><FiCalendar /></span>
            Apply for Leave
          </h1>
          <p className="al-subtitle [font-size:14px] [color:#64748b] [margin:0]">Fill out the form below to submit your leave application</p>
        </div>

        <div className="al-grid [display:grid] [grid-template-columns:1fr] [gap:20px] min-[1024px]:[grid-template-columns:1fr_300px] min-[1024px]:[gap:24px] min-[1024px]:[align-items:start]">
          {/* Main Form */}
          <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [padding:24px] min-[640px]:[padding:28px_30px]">
            <form onSubmit={e => { e.preventDefault(); setShowPreview(true); }}>

              {/* Leave Type */}
              <div className="form-group [margin-bottom:22px]">
                <label className="form-label [display:block] [font-size:12px] [font-weight:700] [color:#007a6e] [text-transform:uppercase] [letter-spacing:0.05em] [margin-bottom:8px]">Leave Type *</label>
                <div className="leave-type-grid [display:grid] [grid-template-columns:1fr_1fr] [gap:10px]">
                  {leaveTypes.map(t => (
                    <div
                      key={t.value}
                      className={`leave-type-card border-2 rounded-xl p-3 cursor-pointer transition-all ${formData.leaveType === t.value ? "border-teal-500 bg-teal-50 ring-[3px] ring-teal-500/10" : "border-teal-100 bg-white hover:border-teal-300"}`}
                      onClick={() => setFormData(p => ({ ...p, leaveType: t.value }))}
                    >
                      <div className="lt-top [display:flex] [align-items:flex-start] [justify-content:space-between]">
                        <div>
                          <div className="lt-name [font-size:13px] [font-weight:700] [color:#1e293b]">{t.label}</div>
                          <div className="lt-bal [font-size:11px] [color:#009788] [margin-top:2px] [font-weight:500]">{t.balance} days remaining</div>
                        </div>
                        {formData.leaveType === t.value && (
                          <div className="lt-check [width:20px] [height:20px] [border-radius:50%] [background:linear-gradient(135deg,#33ab9f,#009788)] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:11px] [flex-shrink:0]"><FiCheck /></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dates */}
              <div className="date-grid form-group [margin-bottom:22px] [display:grid] [grid-template-columns:1fr] [gap:16px] min-[480px]:[grid-template-columns:1fr_1fr]">
                <div>
                  <label className="form-label [display:block] [font-size:12px] [font-weight:700] [color:#007a6e] [text-transform:uppercase] [letter-spacing:0.05em] [margin-bottom:8px]">Start Date *</label>
                  <div className="input-wrap [position:relative]">
                    <FiCalendar className="input-icon [position:absolute] [left:14px] [top:50%] [transform:translateY(-50%)] [color:#33ab9f] [font-size:14px] [pointer-events:none]" />
                    <input type="date" name="startDate" value={formData.startDate}
                      onChange={handleChange} onBlur={calcDuration}
                      className="form-input form-input-icon [width:100%] [padding:11px_16px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] pl-[42px] font-sans placeholder:text-slate-400 [font-size:14px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_0.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.18)] focus:[background:#fff]" required />
                  </div>
                </div>
                <div>
                  <label className="form-label [display:block] [font-size:12px] [font-weight:700] [color:#007a6e] [text-transform:uppercase] [letter-spacing:0.05em] [margin-bottom:8px]">End Date *</label>
                  <div className="input-wrap [position:relative]">
                    <FiCalendar className="input-icon [position:absolute] [left:14px] [top:50%] [transform:translateY(-50%)] [color:#33ab9f] [font-size:14px] [pointer-events:none]" />
                    <input type="date" name="endDate" value={formData.endDate}
                      onChange={handleChange} onBlur={calcDuration}
                      className="form-input form-input-icon [width:100%] [padding:11px_16px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] pl-[42px] font-sans placeholder:text-slate-400 [font-size:14px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_0.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.18)] focus:[background:#fff]" required />
                  </div>
                </div>
              </div>

              {/* Duration */}
              <div className="form-group [margin-bottom:22px]">
                <label className="form-label [display:block] [font-size:12px] [font-weight:700] [color:#007a6e] [text-transform:uppercase] [letter-spacing:0.05em] [margin-bottom:8px]">Duration</label>
                <div className="duration-box [background:#f0fdfa] [border:1.5px_solid_#ccfbf1] [border-radius:14px] [padding:16px] [display:flex] [align-items:center] [justify-content:space-between]">
                  <span className="duration-label [font-size:13px] [font-weight:500] [color:#475569]">Total Leave Days</span>
                  <div>
                    <span className="duration-value [font-family:'Syne',sans-serif] [font-size:24px] [font-weight:800] [color:#007a6e]">{formData.duration || 0}</span>
                    <span className="duration-unit [font-size:13px] [color:#14b8a6] [font-weight:500] [margin-left:4px]">days</span>
                  </div>
                </div>
                {formData.leaveType && formData.duration > getBalance(formData.leaveType) && (
                  <div className="alert-row [display:flex] [align-items:center] [gap:6px] [margin-top:10px] [font-size:12px] [color:#dc2626] [background:#fef2f2] [border:1px_solid_#fecaca] [border-radius:8px] [padding:8px_12px]">
                    <FiAlertCircle className="shrink-0" />
                    Insufficient balance! Only {getBalance(formData.leaveType)} days available.
                  </div>
                )}
              </div>

              {/* Reason */}
              <div className="form-group [margin-bottom:22px]">
                <label className="form-label [display:block] [font-size:12px] [font-weight:700] [color:#007a6e] [text-transform:uppercase] [letter-spacing:0.05em] [margin-bottom:8px]">Reason for Leave *</label>
                <div className="input-wrap [position:relative]">
                  <FiFileText className="input-icon-top [position:absolute] [left:14px] [top:14px] [color:#33ab9f] [font-size:14px] [pointer-events:none]" />
                  <textarea name="reason" value={formData.reason} onChange={handleChange}
                    rows={4} className="form-input form-input-icon [width:100%] [padding:11px_16px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] pl-[42px] font-sans placeholder:text-slate-400 [font-size:14px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_0.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.18)] focus:[background:#fff]"
                    placeholder="Provide a detailed reason for your leave…" required />
                </div>
              </div>

              {/* Contact + Handover */}
              <div className="contact-grid form-group [margin-bottom:22px] [display:grid] [grid-template-columns:1fr] [gap:16px] min-[480px]:[grid-template-columns:1fr_1fr]">
                <div>
                  <label className="form-label [display:block] [font-size:12px] [font-weight:700] [color:#007a6e] [text-transform:uppercase] [letter-spacing:0.05em] [margin-bottom:8px]">Emergency Contact</label>
                  <div className="input-wrap [position:relative]">
                    <FiUser className="input-icon [position:absolute] [left:14px] [top:50%] [transform:translateY(-50%)] [color:#33ab9f] [font-size:14px] [pointer-events:none]" />
                    <input type="text" name="contact" value={formData.contact}
                      onChange={handleChange} className="form-input form-input-icon [width:100%] [padding:11px_16px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] pl-[42px] font-sans placeholder:text-slate-400 [font-size:14px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_0.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.18)] focus:[background:#fff]"
                      placeholder="Phone number" />
                  </div>
                </div>
                <div>
                  <label className="form-label [display:block] [font-size:12px] [font-weight:700] [color:#007a6e] [text-transform:uppercase] [letter-spacing:0.05em] [margin-bottom:8px]">Work Handover To</label>
                  <div className="input-wrap [position:relative]">
                    <FiUser className="input-icon [position:absolute] [left:14px] [top:50%] [transform:translateY(-50%)] [color:#33ab9f] [font-size:14px] [pointer-events:none]" />
                    <input type="text" name="handoverTo" value={formData.handoverTo}
                      onChange={handleChange} className="form-input form-input-icon [width:100%] [padding:11px_16px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] pl-[42px] font-sans placeholder:text-slate-400 [font-size:14px] [color:#334155] [background:#f8fffe] [outline:none] [transition:all_0.2s] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.18)] focus:[background:#fff]"
                      placeholder="Colleague name" />
                  </div>
                </div>
              </div>

              <button type="submit" className="btn-submit [width:100%] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:14px] [padding:14px_24px] [font-family:'DM_Sans',sans-serif] [font-size:15px] [font-weight:700] [cursor:pointer] [transition:all_0.2s] [display:flex] [align-items:center] [justify-content:center] [gap:10px] [box-shadow:0_4px_16px_rgba(13,148,136,0.3)] [letter-spacing:0.01em] hover:[transform:translateY(-1px)] hover:[box-shadow:0_6px_22px_rgba(13,148,136,0.4)] hover:[background:linear-gradient(135deg,#33ab9f,#14b8a6)]">
                <FiSend className="text-base" />
                Submit Leave Application
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="sidebar-stack [display:flex] [flex-direction:column] [gap:16px]">

            {/* Quick Info */}
            <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [padding:24px] min-[640px]:[padding:28px_30px]">
              <h3 className="card-title [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:8px] [margin:0_0_16px]">
                <span className="card-title-icon [width:26px] [height:26px] [border-radius:7px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:12px]"><FiClock /></span>
                Quick Info
              </h3>
              <div className="info-row [display:flex] [justify-content:space-between] [align-items:center] [padding:8px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none] last:[padding-bottom:0]"><span className="info-key [font-size:12px] [color:#64748b] [font-weight:500]">Application ID</span><span className="info-val [font-size:13px] [font-weight:700] [color:#007a6e]">L-2024-001</span></div>
              <div className="info-row [display:flex] [justify-content:space-between] [align-items:center] [padding:8px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none] last:[padding-bottom:0]"><span className="info-key [font-size:12px] [color:#64748b] [font-weight:500]">Submitted Date</span><span className="info-val [font-size:13px] [font-weight:700] [color:#007a6e]">{new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}</span></div>
              <div className="info-row [display:flex] [justify-content:space-between] [align-items:center] [padding:8px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none] last:[padding-bottom:0]"><span className="info-key [font-size:12px] [color:#64748b] [font-weight:500]">Reporting Manager</span><span className="info-val [font-size:13px] [font-weight:700] [color:#007a6e]">Priya Sharma</span></div>
              {selectedLeave && (
                <div className="info-row [display:flex] [justify-content:space-between] [align-items:center] [padding:8px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none] last:[padding-bottom:0]"><span className="info-key [font-size:12px] [color:#64748b] [font-weight:500]">Leave Balance</span><span className="info-val [font-size:13px] [font-weight:700] [color:#007a6e]">{selectedLeave.balance} days</span></div>
              )}
            </div>

            {/* Policy */}
            <div className="policy-panel before:content-[''] before:absolute before:-top-10 before:-right-10 before:w-[130px] before:h-[130px] before:bg-white/5 before:rounded-full [border-radius:20px] [background:linear-gradient(135deg,#009788,#115e59)] [padding:20px] [color:#fff] [box-shadow:0_8px_28px_rgba(13,148,136,0.32)] [position:relative] [overflow:hidden]">
              <p className="policy-title [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:700] [margin:0_0_14px] [position:relative] [z-index:1]">Leave Policy</p>
              <div className="policy-list [display:flex] [flex-direction:column] [gap:9px] [position:relative] [z-index:1]">
                {[
                  'Apply at least 3 days in advance for planned leaves',
                  'Sick leave requires medical certificate for 3+ days',
                  'Maximum 10 consecutive days allowed',
                  'Holidays during leave are not counted',
                ].map((item, i) => (
                  <div key={i} className="policy-item [display:flex] [align-items:flex-start] [gap:8px] [font-size:12px] [color:rgba(255,255,255,0.88)] [line-height:1.45]">
                    <FiCheck className="policy-check [color:#6ee7b7] [font-size:13px] [flex-shrink:0] [margin-top:1px]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Help */}
            <div className="help-card [background:linear-gradient(135deg,#fff7ed,#fef3c7)] [border:1.5px_solid_#fde68a] [border-radius:20px] [padding:20px]">
              <p className="help-title [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:700] [color:#92400e] [margin:0_0_6px]">Need Help?</p>
              <p className="help-text [font-size:12px] [color:#b45309] [margin:0_0_14px] [line-height:1.5]">Contact HR for immediate assistance with your leave application.</p>
              <button className="btn-help [width:100%] [background:linear-gradient(135deg,#f59e0b,#d97706)] [color:#fff] [border:none] [border-radius:8px] [padding:10px_16px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_0.2s] [box-shadow:0_3px_10px_rgba(217,119,6,0.25)] hover:[background:linear-gradient(135deg,#d97706,#b45309)] hover:[transform:translateY(-1px)]">Contact HR Department</button>
            </div>

          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="modal-overlay [position:fixed] [inset:0] [background:rgba(15,118,110,0.25)] [backdrop-filter:blur(4px)] [display:flex] [align-items:center] [justify-content:center] [padding:16px] [z-index:50]">
          <div className="modal [background:#ffffff] [border-radius:20px] [box-shadow:0_10px_40px_rgba(13,148,136,0.14),0_4px_12px_rgba(13,148,136,0.08)] [max-width:440px] [width:100%] [border:1px_solid_#ccfbf1] [overflow:hidden]">
            <div className="modal-header [background:linear-gradient(to_right,#f0fdfa,#ccfbf1)] [padding:18px_20px] [display:flex] [align-items:center] [justify-content:space-between] [border-bottom:1px_solid_#99f6e4]">
              <h3 className="modal-title [font-family:'Syne',sans-serif] [font-size:15px] [font-weight:700] [color:#115e59] [margin:0]">Confirm Leave Application</h3>
              <button className="modal-close [background:none] [border:none] [cursor:pointer] [color:#94a3b8] [font-size:18px] [padding:4px] [border-radius:6px] [display:flex] [align-items:center] [justify-content:center] hover:[background:#ccfbf1] hover:[color:#007a6e]" onClick={() => setShowPreview(false)}><FiX /></button>
            </div>
            <div className="modal-body [padding:20px]">
              {[
                ['Leave Type', formData.leaveType ? formData.leaveType.charAt(0).toUpperCase() + formData.leaveType.slice(1) : '—'],
                ['Duration', `${formData.duration || 0} days`],
                ['Start Date', formData.startDate ? new Date(formData.startDate).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}) : '—'],
                ['End Date', formData.endDate ? new Date(formData.endDate).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}) : '—'],
                ['Handover To', formData.handoverTo || 'Not specified'],
              ].map(([k, v], i) => (
                <div key={i} className="modal-row [display:flex] [justify-content:space-between] [padding:9px_0] [border-bottom:1px_solid_#f0fdfa] [font-size:13px] last:[border-bottom:none]">
                  <span className="modal-key [color:#64748b] [font-weight:500]">{k}</span>
                  <span className="modal-val [font-weight:700] [color:#007a6e]">{v}</span>
                </div>
              ))}
            </div>
            <div className="modal-actions [display:flex] [gap:10px] [padding:0_20px_20px]">
              <button className="btn-cancel [flex:1] [background:#f0fdfa] [color:#007a6e] [border:1.5px_solid_#99f6e4] [border-radius:8px] [padding:12px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_0.2s] hover:[background:#ccfbf1]" onClick={() => setShowPreview(false)}>Cancel</button>
              <button className="btn-confirm [flex:1] [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [border:none] [border-radius:8px] [padding:12px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_0.2s] [display:flex] [align-items:center] [justify-content:center] [gap:6px] [box-shadow:0_3px_12px_rgba(13,148,136,0.28)] hover:[background:linear-gradient(135deg,#33ab9f,#14b8a6)] hover:[transform:translateY(-1px)]" onClick={confirmApplication}>
                <FiCheck className="text-sm" /> Confirm & Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplyLeave;