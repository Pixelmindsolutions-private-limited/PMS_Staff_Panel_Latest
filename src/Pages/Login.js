import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE = 'https://pmsbackend.pixelmindsolutions.com/api';

const startAuthenticatedWorkSession = async ({ token }) => {
  try {
    const response = await fetch(`${API_BASE}/work-session/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ notes: 'Started from staff panel login' }),
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || 'Unable to start work session');
  } catch (error) {
    console.error('Work session auto-start failed:', error);
  }
};

const syncToDesktopWidget = async (payload) => {
  try {
    const user = payload?.user;
    if (!payload?.token || !user || !(user.employeeId || user._id)) return;
    sessionStorage.setItem('staffDetails', JSON.stringify(payload));
    const response = await fetch('https://pmsbackend.pixelmindsolutions.com/login-sync', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!response.ok || !result.success || !/^[a-f0-9]{48}$/.test(result.syncId || '')) return;
    window.location.assign(`pms-widget://sync/${result.syncId}`);
  } catch (_) {}
};

const LoginPage = () => {
  const navigate = useNavigate();
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successName, setSuccessName] = useState(null);

  const handleLogin = async (event) => {
    event.preventDefault();
    if (loading) return;
    if (!employeeId.trim() || !password) {
      setError('Please enter your Employee ID and password.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE}/staff/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employeeId: employeeId.trim(), password }),
      });
      const data = await response.json();
      if (!response.ok || !data.success || !data.data?.token || !data.data?.staff) {
        throw new Error(data.message || 'Invalid Employee ID or password.');
      }
      const staff = data.data.staff;
      const authPayload = { token: data.data.token, user: staff, type: 'staff' };
      sessionStorage.setItem('staffDetails', JSON.stringify(authPayload));
      sessionStorage.setItem('token', data.data.token);
      sessionStorage.setItem('employeeId', staff.employeeId);
      sessionStorage.setItem('employeeName', staff.employeeName);
      sessionStorage.setItem('user', JSON.stringify(staff));
      sessionStorage.setItem('userRole', staff.role);
      setSuccessName(staff.employeeName || 'back');
      await startAuthenticatedWorkSession(authPayload);
      syncToDesktopWidget(authPayload);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const focusInput = (event) => {
    event.target.style.borderColor = '#06cabc';
    event.target.style.boxShadow = '0 0 0 4px rgba(6,202,188,0.12)';
  };
  const blurInput = (event) => {
    event.target.style.borderColor = 'transparent';
    event.target.style.boxShadow = 'none';
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-teal-50 via-white to-emerald-50">
      <div className="relative z-10 w-full max-w-md rounded-2xl overflow-hidden bg-white border border-teal-200 shadow-xl">
        <div className="h-1 w-full bg-gradient-to-r from-teal-400 to-emerald-400" />
        {successName ? (
          <div className="p-10 flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5 bg-gradient-to-r from-teal-400 to-teal-500 shadow-lg">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Granted</h2>
            <p className="text-sm text-gray-500 mb-6">Welcome {successName}! Redirecting to dashboard…</p>
            <div className="w-full h-1.5 rounded-full overflow-hidden bg-gray-100"><div className="h-full w-full animate-pulse bg-gradient-to-r from-teal-400 to-teal-600" /></div>
          </div>
        ) : (
          <>
            <div className="p-8 pb-6">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-teal-400 to-teal-500 shadow-lg">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                </div>
                <div><h1 className="text-lg font-bold text-gray-800 leading-none">SecureAccess</h1><p className="text-xs font-semibold uppercase tracking-widest mt-1 text-teal-500">Staff Portal</p></div>
              </div>
              <div className="mb-7"><h2 className="text-3xl font-bold text-gray-800 tracking-tight">Welcome back</h2><p className="text-sm text-gray-500 mt-1.5">Sign in using your Employee ID and password</p></div>
              {error && <div role="alert" className="flex items-start gap-2 p-3 mb-5 rounded-xl text-sm text-red-600 bg-red-50 border border-red-100">{error}</div>}
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label htmlFor="employeeId" className="block text-sm font-medium text-gray-700 mb-2">Employee ID</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
                    <input id="employeeId" type="text" autoComplete="username" required value={employeeId} onChange={e => setEmployeeId(e.target.value)} placeholder="Enter your Employee ID" className="w-full pl-10 pr-4 py-3.5 text-sm text-gray-800 rounded-xl border-2 border-transparent outline-none transition-all duration-200" style={{background:'rgba(6,202,188,0.07)'}} onFocus={focusInput} onBlur={blurInput} />
                  </div>
                </div>
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg></span>
                    <input id="password" type={showPwd ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" className="w-full pl-10 pr-11 py-3.5 text-sm text-gray-800 rounded-xl border-2 border-transparent outline-none transition-all duration-200" style={{background:'rgba(6,202,188,0.07)'}} onFocus={focusInput} onBlur={blurInput}/>
                    <button type="button" aria-label={showPwd ? 'Hide password' : 'Show password'} onClick={() => setShowPwd(v => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-teal-600 text-xs font-semibold">{showPwd ? 'Hide' : 'Show'}</button>
                  </div>
                </div>
                <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 bg-gradient-to-r from-teal-400 to-teal-500 shadow-lg transition-all hover:opacity-90 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed">{loading ? 'Signing in…' : 'Sign In →'}</button>
              </form>
            </div>
            <div className="px-8 py-4 border-t border-gray-100 text-center text-xs text-gray-400 bg-teal-50">🔒 Secure Staff Login</div>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
