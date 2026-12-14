import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import Sidebar from './Sidebar';
import NoticeBar from './NoticeBar';
import Dashboard from '../pages/Dashboard';
import Employees from '../pages/Employees';
import Projects from '../pages/Projects';
import Finance from '../pages/Finance';
import Documents from '../pages/Documents';
import Sessions from '../pages/Sessions';
import AuditLogs from '../pages/AuditLogs';
import SecurityTest from '../pages/SecurityTest';

function Layout({ user, org, onLogout }) {
  const [page, setPage] = useState('dashboard');
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) return;

    const socket = io({ auth: { token } });
    socket.on('notification', (data) => {
      setAlerts((prev) => [data, ...prev].slice(0, 5));
    });

    return () => socket.disconnect();
  }, []);

  function renderPage() {
    if (page === 'employees') return <Employees user={user} />;
    if (page === 'projects') return <Projects user={user} />;
    if (page === 'finance') return <Finance user={user} />;
    if (page === 'documents') return <Documents user={user} />;
    if (page === 'sessions') return <Sessions user={user} onForceLogout={onLogout} />;
    if (page === 'audit') return <AuditLogs />;
    if (page === 'security') return <SecurityTest user={user} org={org} />;
    return <Dashboard user={user} org={org} />;
  }

  return (
    <div className="layout" style={{ backgroundColor: '#f4f6f8' }}>
      <Sidebar user={user} org={org} page={page} setPage={setPage} onLogout={onLogout} />
      <main className="main-content" style={{ flex: 1, minWidth: 0, padding: '24px' }}>
        <NoticeBar list={alerts} onClear={() => setAlerts([])} />
        {renderPage()}
      </main>
    </div>
  );
}
export default Layout;