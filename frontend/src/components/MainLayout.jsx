import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import Sidebar from './Sidebar';
import NotificationBox from './NotificationBox';
import DashboardPage from '../pages/DashboardPage';
import EmployeesPage from '../pages/EmployeesPage';
import ProjectsPage from '../pages/ProjectsPage';
import FinancePage from '../pages/FinancePage';
import DocumentsPage from '../pages/DocumentsPage';
import SessionsPage from '../pages/SessionsPage';
import AuditLogsPage from '../pages/AuditLogsPage';
import SecurityDemoPage from '../pages/SecurityDemoPage';

function MainLayout({ user, org, onLogout }) {
  const [page, setPage] = useState('dashboard');
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) return;

    const socket = io({
      auth: { token: token }
    });

    socket.on('notification', (data) => {
      setNotifications((prev) => [data, ...prev].slice(0, 5));
    });

    return () => socket.disconnect();
  }, []);

  function showPage() {
    if (page === 'employees') return <EmployeesPage user={user} />;
    if (page === 'projects') return <ProjectsPage user={user} />;
    if (page === 'finance') return <FinancePage user={user} />;
    if (page === 'documents') return <DocumentsPage user={user} />;
    if (page === 'sessions') return <SessionsPage user={user} onForceLogout={onLogout} />;
    if (page === 'audit') return <AuditLogsPage />;
    if (page === 'security') return <SecurityDemoPage user={user} org={org} />;
    return <DashboardPage user={user} org={org} />;
  }

  return (
    <div className="layout" style={{ backgroundColor: '#f1f5f9' }}>
      <Sidebar
        user={user}
        org={org}
        currentPage={page}
        setCurrentPage={setPage}
        onLogout={onLogout}
      />

      <main className="main-content" style={{ flex: 1, minWidth: 0, padding: '24px' }}>
        <NotificationBox
          notifications={notifications}
          onClear={() => setNotifications([])}
        />
        {showPage()}
      </main>
    </div>
  );
}

export default MainLayout;