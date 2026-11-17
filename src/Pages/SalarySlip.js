import React, { useState } from 'react';
import {
  FiDownload, FiPrinter, FiMail, FiCalendar, FiUser,
  FiDollarSign, FiCreditCard, FiTrendingUp, FiPieChart,
  FiFileText, FiArrowUp, FiArrowDown, FiEye, FiEyeOff, FiExternalLink
} from 'react-icons/fi';

const style = `
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@600;700;800&display=swap");
:root {
    --teal-50:#f0fdfa;--teal-100:#ccfbf1;--teal-200:#99f6e4;--teal-300:#5eead4;
    --teal-400:#33ab9f;--teal-500:#14b8a6;--teal-600:#009788;--teal-700:#007a6e;
    --teal-800:#115e59;--teal-900:#134e4a;
    --slate-50:#f8fafc;--slate-100:#f1f5f9;--slate-200:#e2e8f0;
    --slate-400:#94a3b8;--slate-500:#64748b;--slate-600:#475569;
    --slate-700:#334155;--slate-800:#1e293b;
    --surface:#ffffff;--surface-2:#f8fffe;
    --radius-sm:8px;--radius-md:14px;--radius-lg:20px;
    --shadow-sm:0 1px 3px rgba(13,148,136,0.08);
    --shadow-md:0 4px 16px rgba(13,148,136,0.10),0 2px 6px rgba(13,148,136,0.06);
    --shadow-lg:0 10px 40px rgba(13,148,136,0.14),0 4px 12px rgba(13,148,136,0.08);
    --glow:0 0 0 3px rgba(20,184,166,0.16);
  }
*{box-sizing:border-box;}
.ss-root::before{content:"";position:fixed;top:-180px;right:-180px;width:560px;height:560px;
    background:radial-gradient(circle,rgba(20,184,166,0.09) 0%,transparent 70%);pointer-events:none;z-index:0;}
.ss-root::after{content:"";position:fixed;bottom:-140px;left:-140px;width:480px;height:480px;
    background:radial-gradient(circle,rgba(13,148,136,0.07) 0%,transparent 70%);pointer-events:none;z-index:0;}
.slip-header::before{content:"";position:absolute;top:-40px;right:-40px;
    width:160px;height:160px;background:rgba(255,255,255,0.06);border-radius:50%;}
.slip-header::after{content:"";position:absolute;bottom:-30px;left:30px;
    width:100px;height:100px;background:rgba(255,255,255,0.04);border-radius:50%;}
.ytd-panel::before{content:"";position:absolute;top:-35px;right:-35px;
    width:120px;height:120px;background:rgba(255,255,255,0.07);border-radius:50%;}
::-webkit-scrollbar{width:6px;height:6px;}
::-webkit-scrollbar-track{background:var(--teal-50);}
::-webkit-scrollbar-thumb{background:var(--teal-300);border-radius:3px;}
`;

const salaryData = {
  employee: {
    name: 'Rajesh Kumar', employeeId: 'EMP-2024-001',
    designation: 'Senior Software Engineer', department: 'Technology',
    bankAccount: 'XXXX XXXX 1234', joiningDate: '2022-03-15', panNumber: 'ABCDE1234F'
  },
  salaryDetails: {
    basic: 75000, hra: 37500, specialAllowance: 45000, medicalAllowance: 1250,
    travelAllowance: 8000, performanceBonus: 15000, overtime: 5000, otherAllowances: 2000
  },
  deductions: {
    pf: 9000, professionalTax: 200, incomeTax: 12000,
    insurance: 2500, loanRecovery: 0, otherDeductions: 500
  },
  attendance: { workingDays: 22, presentDays: 21, leaves: 1, lopDays: 0 }
};

const months = [
  { value: '2024-06', label: 'June 2024' }, { value: '2024-05', label: 'May 2024' },
  { value: '2024-04', label: 'April 2024' }, { value: '2024-03', label: 'March 2024' },
  { value: '2024-02', label: 'February 2024' }, { value: '2024-01', label: 'January 2024' }
];

const fmt = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const fmtKey = k => {
  if (k === 'pf') return 'Provident Fund';
  if (k === 'lop') return 'Loss of Pay';
  return k.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase()).trim();
};

const convertToWords = num => {
  const ones = ['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine'];
  const tens = ['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
  const teens = ['Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
  if (num === 0) return 'Zero';
  let w = '';
  if (num >= 100000) { w += convertToWords(Math.floor(num/100000)) + ' Lakh '; num %= 100000; }
  if (num >= 1000)   { w += convertToWords(Math.floor(num/1000))   + ' Thousand '; num %= 1000; }
  if (num >= 100)    { w += ones[Math.floor(num/100)] + ' Hundred '; num %= 100; }
  if (num >= 20)     { w += tens[Math.floor(num/10)] + ' '; num %= 10; }
  else if (num >= 10){ w += teens[num-10] + ' '; num = 0; }
  if (num > 0) w += ones[num] + ' ';
  return w.trim();
};

const SalarySlip = () => {
  const [selectedMonth, setSelectedMonth] = useState('2024-06');
  const [showBreakdown, setShowBreakdown] = useState(true);
  const [showNet, setShowNet] = useState(true);

  const totalEarnings  = Object.values(salaryData.salaryDetails).reduce((s, v) => s + v, 0);
  const totalDeductions = Object.values(salaryData.deductions).reduce((s, v) => s + v, 0);
  const netSalary = totalEarnings - totalDeductions;
  const monthLabel = months.find(m => m.value === selectedMonth)?.label || '';

  // Attendance dots: 22 working days visualised
  const attDots = Array.from({ length: salaryData.attendance.workingDays }, (_, i) => {
    if (i < salaryData.attendance.presentDays - salaryData.attendance.leaves) return 'present';
    if (i < salaryData.attendance.presentDays) return 'leave';
    return 'absent';
  });

  return (
    <div className="ss-root [font-family:'DM_Sans',sans-serif] [min-height:100vh] [background:linear-gradient(135deg,#f0fdfa_0%,#e6faf7_40%,#f0fdf9_70%,#ecfdf5_100%)] [position:relative] [overflow-x:hidden]">
      <style>{style}</style>
      <div className="ss-inner [position:relative] [z-index:1] [max-width:1080px] [margin:0_auto] [padding:20px_14px_64px] min-[480px]:[padding:24px_18px_64px] min-[640px]:[padding:32px_24px_72px] min-[1024px]:[padding:40px_40px_80px]">

        {/* Header */}
        <div className="ss-header [display:flex] [flex-direction:column] [gap:14px] [margin-bottom:24px] min-[600px]:[flex-direction:row] min-[600px]:[align-items:flex-start] min-[600px]:[justify-content:space-between]">
          <div>
            <h1 className="ss-title [font-family:'Syne',sans-serif] [font-size:clamp(20px,4vw,30px)] [font-weight:800] [color:#115e59] [letter-spacing:-0.5px] [display:flex] [align-items:center] [gap:10px] [margin:0_0_4px]">
              <span className="ss-title-icon [width:38px] [height:38px] [background:linear-gradient(135deg,#33ab9f,#009788)] [border-radius:11px] [display:flex] [align-items:center] [justify-content:center] [color:#fff] [font-size:17px] [box-shadow:0_4px_14px_rgba(13,148,136,0.30)] [flex-shrink:0]"><FiDollarSign /></span>
              Salary Slip
            </h1>
            <p className="ss-subtitle [font-size:13px] [color:#64748b] [margin:0]">View and download your monthly salary details</p>
          </div>
          <select className="select-month [width:100%] [padding:10px_32px_10px_14px] [border:1.5px_solid_#ccfbf1] [border-radius:8px] [font-family:'DM_Sans',sans-serif] [font-size:13px] [font-weight:500] [color:#475569] [background:#f8fffe] [outline:none] [cursor:pointer] [transition:all_0.2s] [appearance:none] [-webkit-appearance:none] [background-image:url('data:image/svg+xml,%3Csvg_xmlns='http://www.w3.org/2000/svg'_width='12'_height='12'_viewBox='0_0_24_24'_fill='none'_stroke='%230d9488'_stroke-width='2'%3E%3Cpath_d='M6_9l6_6_6-6'/%3E%3C/svg%3E')] [background-repeat:no-repeat] [background-position:right_10px_center] min-[600px]:[width:auto] focus:[border-color:#33ab9f] focus:[box-shadow:0_0_0_3px_rgba(20,184,166,0.16)]" value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
            {months.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
          </select>
        </div>

        {/* Summary Cards */}
        <div className="summary-grid [display:grid] [grid-template-columns:1fr] [gap:10px] [margin-bottom:20px] min-[480px]:[grid-template-columns:1fr_1fr] min-[480px]:[gap:12px] min-[768px]:[grid-template-columns:repeat(3,1fr)] min-[768px]:[gap:16px] min-[768px]:[margin-bottom:24px]">
          {/* Net Salary */}
          <div className="sum-card [background:#ffffff] [border-radius:20px] [padding:16px_14px] [border:1px_solid_rgba(20,184,166,0.10)] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [position:relative] [overflow:hidden] [transition:transform_0.2s,box-shadow_0.2s] [border-left:4px_solid_#33ab9f] min-[480px]:[padding:18px_16px] min-[768px]:[padding:20px_18px] hover:[transform:translateY(-3px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,0.14),0_4px_12px_rgba(13,148,136,0.08)]" style={{ '--accent': 'var(--teal-500)' }}>
            <div className="sum-card-top [display:flex] [align-items:flex-start] [justify-content:space-between]">
              <div>
                <div className="sum-label text-[var(--teal-600)] [font-size:11px] [font-weight:600] [margin-bottom:3px] min-[480px]:[font-size:12px] min-[480px]:[margin-bottom:4px]" >Net Salary</div>
                <div className="sum-value text-[var(--teal-700)] [font-family:'Syne',sans-serif] [font-size:clamp(17px,3.5vw,24px)] [font-weight:800] [line-height:1] [margin:5px_0_2px] [display:flex] [align-items:center] [gap:6px] [flex-wrap:wrap]" >
                  {showNet ? fmt(netSalary) : '••••••'}
                  <button className="eye-btn [background:none] [border:none] [cursor:pointer] [color:#94a3b8] [font-size:14px] [padding:2px] [display:flex] [align-items:center] [transition:color_0.15s] hover:[color:#14b8a6]" onClick={() => setShowNet(!showNet)}>
                    {showNet ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                <div className="sum-sub text-[var(--teal-500)] [font-size:11px]" >This month</div>
              </div>
              <div className="sum-icon [width:36px] [height:36px] [border-radius:9px] [display:flex] [align-items:center] [justify-content:center] [font-size:16px] [flex-shrink:0] min-[480px]:[width:40px] min-[480px]:[height:40px] min-[480px]:[font-size:17px]" style={{ background: 'var(--teal-50)', color: 'var(--teal-600)' }}>
                <FiCreditCard />
              </div>
            </div>
            <div className="sum-trend text-[#16a34a] [display:flex] [align-items:center] [gap:5px] [margin-top:8px] [font-size:11px] [font-weight:500] [flex-wrap:wrap] min-[480px]:[font-size:12px]" >
              <FiArrowUp className="text-[12px]" /> +8.5% from last month
            </div>
          </div>

          {/* Total Earnings */}
          <div className="sum-card [background:#ffffff] [border-radius:20px] [padding:16px_14px] [border:1px_solid_rgba(20,184,166,0.10)] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [position:relative] [overflow:hidden] [transition:transform_0.2s,box-shadow_0.2s] [border-left:4px_solid_#33ab9f] min-[480px]:[padding:18px_16px] min-[768px]:[padding:20px_18px] hover:[transform:translateY(-3px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,0.14),0_4px_12px_rgba(13,148,136,0.08)] [--accent:#06b6d4]">
            <div className="sum-card-top [display:flex] [align-items:flex-start] [justify-content:space-between]">
              <div>
                <div className="sum-label text-[#009788] [font-size:11px] [font-weight:600] [margin-bottom:3px] min-[480px]:[font-size:12px] min-[480px]:[margin-bottom:4px]" >Total Earnings</div>
                <div className="sum-value text-[#164e63] [font-family:'Syne',sans-serif] [font-size:clamp(17px,3.5vw,24px)] [font-weight:800] [line-height:1] [margin:5px_0_2px] [display:flex] [align-items:center] [gap:6px] [flex-wrap:wrap]" >{fmt(totalEarnings)}</div>
                <div className="sum-sub text-[#0891b2] [font-size:11px]" >Before deductions</div>
              </div>
              <div className="sum-icon [width:36px] [height:36px] [border-radius:9px] [display:flex] [align-items:center] [justify-content:center] [font-size:16px] [flex-shrink:0] min-[480px]:[width:40px] min-[480px]:[height:40px] min-[480px]:[font-size:17px] [background:#ecfeff] [color:#009788]">
                <FiTrendingUp />
              </div>
            </div>
            <div className="sum-trend text-[#009788] [display:flex] [align-items:center] [gap:5px] [margin-top:8px] [font-size:11px] [font-weight:500] [flex-wrap:wrap] min-[480px]:[font-size:12px]" >
              <FiArrowUp className="text-[12px]" /> All components included
            </div>
          </div>

          {/* Total Deductions */}
          <div className="sum-card [background:#ffffff] [border-radius:20px] [padding:16px_14px] [border:1px_solid_rgba(20,184,166,0.10)] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [position:relative] [overflow:hidden] [transition:transform_0.2s,box-shadow_0.2s] [border-left:4px_solid_#33ab9f] min-[480px]:[padding:18px_16px] min-[768px]:[padding:20px_18px] hover:[transform:translateY(-3px)] hover:[box-shadow:0_10px_40px_rgba(13,148,136,0.14),0_4px_12px_rgba(13,148,136,0.08)] [--accent:#a78bfa]">
            <div className="sum-card-top [display:flex] [align-items:flex-start] [justify-content:space-between]">
              <div>
                <div className="sum-label text-[#7c3aed] [font-size:11px] [font-weight:600] [margin-bottom:3px] min-[480px]:[font-size:12px] min-[480px]:[margin-bottom:4px]" >Total Deductions</div>
                <div className="sum-value text-[#4c1d95] [font-family:'Syne',sans-serif] [font-size:clamp(17px,3.5vw,24px)] [font-weight:800] [line-height:1] [margin:5px_0_2px] [display:flex] [align-items:center] [gap:6px] [flex-wrap:wrap]" >{fmt(totalDeductions)}</div>
                <div className="sum-sub text-[#6d28d9] [font-size:11px]" >Taxes & contributions</div>
              </div>
              <div className="sum-icon [width:36px] [height:36px] [border-radius:9px] [display:flex] [align-items:center] [justify-content:center] [font-size:16px] [flex-shrink:0] min-[480px]:[width:40px] min-[480px]:[height:40px] min-[480px]:[font-size:17px] [background:#f5f3ff] [color:#7c3aed]">
                <FiPieChart />
              </div>
            </div>
            <div className="sum-trend text-[#dc2626] [display:flex] [align-items:center] [gap:5px] [margin-top:8px] [font-size:11px] [font-weight:500] [flex-wrap:wrap] min-[480px]:[font-size:12px]" >
              <FiArrowDown className="text-[12px]" /> Statutory deductions
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="main-grid [display:grid] [grid-template-columns:1fr] [gap:16px] min-[1024px]:[grid-template-columns:1fr_268px] min-[1024px]:[gap:22px] min-[1024px]:[align-items:start]">

          {/* Slip */}
          <div>
            <div className="slip-card [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [overflow:hidden]">
              {/* Slip Header */}
              <div className="slip-header [background:linear-gradient(135deg,#0d9488_0%,#115e59_100%)] [padding:18px_16px] [color:#fff] [position:relative] [overflow:hidden] min-[480px]:[padding:20px_20px] min-[640px]:[padding:22px_24px]">
                <div className="slip-header-inner [display:flex] [flex-direction:column] [gap:10px] [position:relative] [z-index:1] min-[480px]:[flex-direction:row] min-[480px]:[align-items:flex-start] min-[480px]:[justify-content:space-between] min-[480px]:[gap:12px]">
                  <div>
                    <p className="slip-title [font-family:'Syne',sans-serif] [font-size:clamp(17px,3vw,20px)] [font-weight:800] [color:#fff] [margin:0_0_3px]">Salary Slip</p>
                    <p className="slip-period [font-size:12px] [color:rgba(255,255,255,0.75)]">{monthLabel}</p>
                  </div>
                  <div className="text-right">
                    <p className="slip-company [font-size:13px] [font-weight:700] [color:#fff] min-[480px]:[text-align:right]">ABC Technologies Pvt. Ltd.</p>
                    <p className="slip-company-sub [font-size:11px] [color:rgba(255,255,255,0.7)] [margin-top:2px]">Bangalore, Karnataka</p>
                  </div>
                </div>
              </div>

              {/* Employee Details */}
              <div className="emp-section [padding:16px] [border-bottom:1px_solid_#f0fdfa] min-[480px]:[padding:18px_20px] min-[640px]:[padding:20px_24px]">
                <div className="emp-grid [display:grid] [grid-template-columns:1fr] [gap:12px] min-[480px]:[grid-template-columns:1fr_1fr] min-[480px]:[gap:14px]">
                  {[
                    { icon: <FiUser />, bg: 'var(--teal-50)', color: 'var(--teal-600)', key: 'Employee Name',  val: salaryData.employee.name },
                    { icon: <FiFileText />, bg: '#f0fdf4', color: '#16a34a',            key: 'Employee ID',    val: salaryData.employee.employeeId },
                    { icon: <FiUser />, bg: '#faf5ff', color: '#7c3aed',                key: 'Designation',    val: salaryData.employee.designation },
                    { icon: <FiCalendar />, bg: '#fff7ed', color: '#c2410c',            key: 'Pay Period',     val: `1 – 30 ${monthLabel.split(' ')[0]}` },
                    { icon: <FiCreditCard />, bg: 'var(--teal-50)', color: 'var(--teal-600)', key: 'Bank Account', val: salaryData.employee.bankAccount },
                    { icon: <FiFileText />, bg: '#fef9c3', color: '#b45309',            key: 'PAN Number',     val: salaryData.employee.panNumber },
                  ].map((item, i) => (
                    <div key={i} className="emp-item [display:flex] [align-items:center] [gap:10px]">
                      <div className="emp-icon [width:30px] [height:30px] [border-radius:7px] [display:flex] [align-items:center] [justify-content:center] [font-size:12px] [flex-shrink:0] min-[480px]:[width:32px] min-[480px]:[height:32px] min-[480px]:[font-size:13px]" style={{ background: item.bg, color: item.color }}>{item.icon}</div>
                      <div>
                        <div className="emp-key [font-size:10px] [color:#64748b] [font-weight:500] [margin-bottom:2px] [text-transform:uppercase] [letter-spacing:0.04em]">{item.key}</div>
                        <div className="emp-val [font-size:12px] [font-weight:700] [color:#1e293b] min-[480px]:[font-size:13px]">{item.val}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Breakdown */}
              <div className="breakdown-section [padding:16px] min-[480px]:[padding:18px_20px] min-[640px]:[padding:20px_24px]">
                <div className="breakdown-header [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:16px]">
                  <h3 className="breakdown-title [font-family:'Syne',sans-serif] [font-size:14px] [font-weight:700] [color:#115e59] [margin:0] min-[480px]:[font-size:15px]">Salary Breakdown</h3>
                  <button className="toggle-btn [font-size:11px] [font-weight:600] [color:#009788] [background:#f0fdfa] [border:1px_solid_#99f6e4] [border-radius:20px] [padding:4px_11px] [cursor:pointer] [transition:all_0.15s] [white-space:nowrap] hover:[background:#ccfbf1]" onClick={() => setShowBreakdown(!showBreakdown)}>
                    {showBreakdown ? 'Hide Details' : 'Show Details'}
                  </button>
                </div>

                {showBreakdown && (
                  <>
                    {/* Earnings */}
                    <div className="earn-head [font-size:11px] [font-weight:700] [text-transform:uppercase] [letter-spacing:0.06em] [color:#009788] [display:flex] [align-items:center] [gap:6px] [margin:0_0_8px]"><span className="earn-dot [width:7px] [height:7px] [border-radius:50%] [background:#14b8a6]" />Earnings</div>
                    {Object.entries(salaryData.salaryDetails).map(([k, v]) => (
                      <div key={k} className="row [display:flex] [align-items:center] [justify-content:space-between] [padding:6px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none]">
                        <span className="row-key [font-size:12px] [color:#475569] min-[480px]:[font-size:13px]">{fmtKey(k)}</span>
                        <span className="row-val [font-size:12px] [font-weight:700] [color:#1e293b] [text-align:right] min-[480px]:[font-size:13px]">{fmt(v)}</span>
                      </div>
                    ))}
                    <div className="total-row [display:flex] [align-items:center] [justify-content:space-between] [padding:9px_0_0] [border-top:2px_solid_#99f6e4] [margin-top:6px]">
                      <span className="total-key [font-size:13px] [font-weight:700] [color:#1e293b]">Total Earnings</span>
                      <span className="total-earn [font-size:13px] [font-weight:800] [color:#009788] min-[480px]:[font-size:14px]">{fmt(totalEarnings)}</span>
                    </div>

                    {/* Deductions */}
                    <div className="ded-head [font-size:11px] [font-weight:700] [text-transform:uppercase] [letter-spacing:0.06em] [color:#dc2626] [display:flex] [align-items:center] [gap:6px] [margin:14px_0_8px]"><span className="ded-dot [width:7px] [height:7px] [border-radius:50%] [background:#ef4444]" />Deductions</div>
                    {Object.entries(salaryData.deductions).map(([k, v]) => (
                      <div key={k} className="row [display:flex] [align-items:center] [justify-content:space-between] [padding:6px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none]">
                        <span className="row-key [font-size:12px] [color:#475569] min-[480px]:[font-size:13px]">{fmtKey(k)}</span>
                        <span className="row-val [font-size:12px] [font-weight:700] [color:#1e293b] [text-align:right] min-[480px]:[font-size:13px]" style={{ color: v > 0 ? '#dc2626' : 'var(--slate-400)' }}>{fmt(v)}</span>
                      </div>
                    ))}
                    <div className="total-row [display:flex] [align-items:center] [justify-content:space-between] [padding:9px_0_0] [border-top:2px_solid_#99f6e4] [margin-top:6px]">
                      <span className="total-key [font-size:13px] [font-weight:700] [color:#1e293b]">Total Deductions</span>
                      <span className="total-ded [font-size:13px] [font-weight:800] [color:#dc2626] min-[480px]:[font-size:14px]">{fmt(totalDeductions)}</span>
                    </div>
                  </>
                )}

                {/* Net Salary box */}
                <div className="net-box [background:linear-gradient(135deg,#f0fdfa,#ccfbf1)] [border:1.5px_solid_#99f6e4] [border-radius:14px] [padding:14px_15px] [margin-top:14px] min-[480px]:[padding:16px_18px]">
                  <div className="net-top [display:flex] [align-items:center] [justify-content:space-between] [gap:8px] [flex-wrap:wrap]">
                    <span className="net-label [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:700] [color:#115e59] min-[480px]:[font-size:14px]">Net Salary Payable</span>
                    <span className="net-value [font-family:'Syne',sans-serif] [font-size:clamp(18px,4vw,24px)] [font-weight:800] [color:#007a6e]">{showNet ? fmt(netSalary) : '••••••'}</span>
                  </div>
                  {showNet && (
                    <div className="net-words [font-size:10px] [color:#009788] [margin-top:6px] [font-weight:500] [line-height:1.5] min-[480px]:[font-size:11px]">
                      In Words: Rupees {convertToWords(netSalary)} Only &nbsp;·&nbsp; Bank Transfer
                    </div>
                  )}
                </div>
              </div>

              {/* Slip Footer */}
              <div className="slip-footer [background:#f0fdfa] [border-top:1px_solid_#ccfbf1] [padding:12px_24px] [display:flex] [flex-direction:column] [gap:6px] min-[480px]:[flex-direction:row] min-[480px]:[justify-content:space-between] min-[480px]:[align-items:center]">
                <span className="slip-footer-text [font-size:11px] [color:#64748b]">Generated: {new Date().toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' })}</span>
                <span className="slip-footer-sig [font-size:11px] [font-weight:600] [color:#007a6e]">Authorised Signatory</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-btns [display:grid] [grid-template-columns:1fr] [gap:10px] [margin-top:14px] min-[380px]:[grid-template-columns:1fr_1fr] min-[560px]:[grid-template-columns:1fr_1fr_1fr] min-[560px]:[margin-top:16px]">
              <button className="action-btn action-btn-dl [display:flex] [align-items:center] [justify-content:center] [gap:7px] [padding:12px_10px] [border:none] [border-radius:14px] [font-family: [background:linear-gradient(135deg,#14b8a6,#009788)] [color:#fff] [box-shadow:0_4px_12px_rgba(13,148,136,0.28)] hover:[background:linear-gradient(135deg,#33ab9f,#14b8a6)] hover:[transform:translateY(-1px)]'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_0.2s] [white-space:nowrap]" onClick={() => alert('Downloaded!')}>
                <FiDownload className="text-sm" /> Download PDF
              </button>
              <button className="action-btn action-btn-print [display:flex] [align-items:center] [justify-content:center] [gap:7px] [padding:12px_10px] [border:none] [border-radius:14px] [font-family: [background:linear-gradient(135deg,#059669,#047857)] [color:#fff] [box-shadow:0_4px_12px_rgba(5,150,105,0.25)] hover:[background:linear-gradient(135deg,#10b981,#059669)] hover:[transform:translateY(-1px)]'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_0.2s] [white-space:nowrap]" onClick={() => window.print()}>
                <FiPrinter className="text-sm" /> Print Slip
              </button>
              <button className="action-btn action-btn-email [display:flex] [align-items:center] [justify-content:center] [gap:7px] [padding:12px_10px] [border:none] [border-radius:14px] [font-family: min-[380px]:[grid-column:1/-1] [background:linear-gradient(135deg,#7c3aed,#6d28d9)] [color:#fff] [box-shadow:0_4px_12px_rgba(124,58,237,0.22)] hover:[background:linear-gradient(135deg,#8b5cf6,#7c3aed)] hover:[transform:translateY(-1px)]'DM_Sans',sans-serif] [font-size:13px] [font-weight:600] [cursor:pointer] [transition:all_0.2s] [white-space:nowrap]" onClick={() => alert('Sent to email!')}>
                <FiMail className="text-sm" /> Email
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="sidebar-stack [display:grid] [grid-template-columns:1fr] [gap:14px] min-[600px]:[grid-template-columns:1fr_1fr] min-[600px]:[gap:16px] min-[1024px]:[display:flex] min-[1024px]:[flex-direction:column] min-[1024px]:[gap:16px] min-[560px]:[grid-template-columns:1fr_1fr] min-[560px]:[gap:16px]">

            {/* Attendance */}
            <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [padding:16px] min-[480px]:[padding:18px_20px]">
              <h3 className="card-title [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:7px] [margin:0_0_12px]">
                <span className="card-title-icon [width:24px] [height:24px] [border-radius:6px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:11px]"><FiCalendar /></span>
                Attendance Summary
              </h3>
              <div className="att-visual [display:flex] [gap:3px] [flex-wrap:wrap] [margin-bottom:12px]">
                {attDots.map((d, i) => (
                  <div key={i} className="att-dot [width:9px] [height:9px] [border-radius:3px]" style={{
                    background: d === 'present' ? 'var(--teal-400)' : d === 'leave' ? '#f59e0b' : '#e2e8f0'
                  }} />
                ))}
              </div>
              {[
                { key: 'Working Days',  val: salaryData.attendance.workingDays,  color: 'var(--teal-700)' },
                { key: 'Present Days',  val: salaryData.attendance.presentDays,  color: '#16a34a'          },
                { key: 'Leaves Taken',  val: salaryData.attendance.leaves,        color: '#b45309'          },
                { key: 'LOP Days',      val: salaryData.attendance.lopDays,       color: '#dc2626'          },
              ].map((r, i) => (
                <div key={i} className="att-row [display:flex] [align-items:center] [justify-content:space-between] [padding:6px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none]">
                  <span className="att-key [font-size:12px] [color:#64748b] [font-weight:500]">{r.key}</span>
                  <span className="att-val [font-size:13px] [font-weight:800]" style={{ color: r.color }}>{r.val}</span>
                </div>
              ))}
            </div>

            {/* Tax Summary */}
            <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [padding:16px] min-[480px]:[padding:18px_20px]">
              <h3 className="card-title [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:7px] [margin:0_0_12px]">
                <span className="card-title-icon [width:24px] [height:24px] [border-radius:6px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:11px]"><FiPieChart /></span>
                Tax Summary
              </h3>
              <div className="tax-row [display:flex] [align-items:center] [justify-content:space-between] [padding:6px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none]">
                <span className="tax-key [font-size:12px] [color:#64748b]">Income Tax</span>
                <span className="tax-val-red [font-size:12px] [font-weight:700] [color:#dc2626]">{fmt(salaryData.deductions.incomeTax)}</span>
              </div>
              <div className="tax-row [display:flex] [align-items:center] [justify-content:space-between] [padding:6px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none]">
                <span className="tax-key [font-size:12px] [color:#64748b]">Professional Tax</span>
                <span className="tax-val-red [font-size:12px] [font-weight:700] [color:#dc2626]">{fmt(salaryData.deductions.professionalTax)}</span>
              </div>
              <div className="tax-row [display:flex] [align-items:center] [justify-content:space-between] [padding:6px_0] [border-bottom:1px_solid_#f0fdfa] last:[border-bottom:none]">
                <span className="tax-key [font-size:12px] [color:#64748b]">Provident Fund</span>
                <span className="tax-val-teal [font-size:12px] [font-weight:700] [color:#009788]">{fmt(salaryData.deductions.pf)}</span>
              </div>
              <div className="tax-total-row [padding:9px_0_0] [border-top:2px_solid_#ccfbf1] [margin-top:5px] [display:flex] [align-items:center] [justify-content:space-between]">
                <span className="text-[13px] font-bold text-[var(--slate-800)]">Total Tax Paid YTD</span>
                <span className="text-sm font-extrabold text-[#dc2626]">{fmt(45000)}</span>
              </div>
            </div>

            {/* YTD */}
            <div className="ytd-panel [border-radius:20px] [background:linear-gradient(135deg,#009788,#115e59)] [padding:16px] [color:#fff] [position:relative] [overflow:hidden] [box-shadow:0_8px_28px_rgba(13,148,136,0.32)] min-[480px]:[padding:20px]">
              <p className="ytd-title [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:700] [margin:0_0_12px] [position:relative] [z-index:1]">Year-to-Date Summary</p>
              {[
                { key: 'Total Earnings', val: fmt(1560000) },
                { key: 'Tax Paid',       val: fmt(234000)  },
                { key: 'Net Salary',     val: fmt(1326000) },
              ].map((r, i) => (
                <div key={i} className="ytd-row [display:flex] [align-items:center] [justify-content:space-between] [padding:6px_0] [border-bottom:1px_solid_rgba(255,255,255,0.12)] [position:relative] [z-index:1] [font-size:12px] last:[border-bottom:none]">
                  <span className="ytd-key [color:rgba(255,255,255,0.75)]">{r.key}</span>
                  <span className="ytd-val [font-weight:700] [color:#fff] [font-size:12px]">{r.val}</span>
                </div>
              ))}
              <div className="ytd-footer [display:flex] [justify-content:space-between] [font-size:10px] [color:rgba(255,255,255,0.55)] [margin-top:10px] [padding-top:8px] [border-top:1px_solid_rgba(255,255,255,0.12)] [position:relative] [z-index:1]">
                <span>Financial Year 2024-25</span>
                <span>6 Months</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="card card-padded [background:#ffffff] [border-radius:20px] [box-shadow:0_4px_16px_rgba(13,148,136,0.10),0_2px_6px_rgba(13,148,136,0.06)] [border:1px_solid_rgba(20,184,166,0.10)] [padding:16px] min-[480px]:[padding:18px_20px]">
              <h3 className="card-title [font-family:'Syne',sans-serif] [font-size:13px] [font-weight:700] [color:#115e59] [display:flex] [align-items:center] [gap:7px] [margin:0_0_12px]">
                <span className="card-title-icon [width:24px] [height:24px] [border-radius:6px] [background:linear-gradient(135deg,#ccfbf1,#99f6e4)] [display:flex] [align-items:center] [justify-content:center] [color:#009788] [font-size:11px]"><FiExternalLink /></span>
                Quick Links
              </h3>
              {['Form 16 Download', 'Investment Declaration', 'Tax Saving Options', 'Salary Revision History'].map((l, i) => (
                <button key={i} className="quick-link [display:flex] [align-items:center] [justify-content:space-between] [width:100%] [padding:8px_10px] [border-radius:8px] [background:none] [border:none] [cursor:pointer] [transition:all_0.15s] [font-family:'DM_Sans',sans-serif] [font-size:12px] [font-weight:600] [color:#009788] [text-align:left] [margin-bottom:3px] last:[margin-bottom:0] hover:[background:#f0fdfa] hover:[color:#007a6e]">
                  {l} <FiExternalLink className="text-[11px] opacity-50" />
                </button>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default SalarySlip;