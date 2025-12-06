import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart3, FileText, Settings } from 'lucide-react';

export default function Layout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#fafbfc' }}>
      {/* Sidebar */}
      <aside style={{
        width: '260px',
        backgroundColor: '#ffffff',
        borderRight: '1px solid #e9ecef',
        padding: '0',
        position: 'fixed',
        height: '100vh',
        left: 0,
        top: 0
      }}>
        <div style={{ padding: '28px 24px', borderBottom: '1px solid #e9ecef' }}>
          <h1 style={{
            fontSize: '22px',
            fontWeight: '700',
            color: '#1a1d29',
            margin: 0,
            letterSpacing: '-0.5px'
          }}>Dashboard</h1>
        </div>
        
        <nav style={{ padding: '16px 0' }}>
          <NavLink
            to="/dashboard"
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '13px 24px',
              margin: '0 12px 4px 12px',
              color: isActive ? '#6366f1' : '#64748b',
              textDecoration: 'none',
              fontSize: '15px',
              fontWeight: isActive ? '600' : '500',
              backgroundColor: isActive ? '#f0f0ff' : 'transparent',
              borderRadius: '8px',
              transition: 'all 0.15s ease'
            })}
          >
            <LayoutDashboard size={20} strokeWidth={2.5} />
            Dashboard
          </NavLink>
          
          <NavLink
            to="/analytics"
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '13px 24px',
              margin: '0 12px 4px 12px',
              color: isActive ? '#6366f1' : '#64748b',
              textDecoration: 'none',
              fontSize: '15px',
              fontWeight: isActive ? '600' : '500',
              backgroundColor: isActive ? '#f0f0ff' : 'transparent',
              borderRadius: '8px',
              transition: 'all 0.15s ease'
            })}
          >
            <BarChart3 size={20} strokeWidth={2.5} />
            Analytics
          </NavLink>
          
          <NavLink
            to="/reports"
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '13px 24px',
              margin: '0 12px 4px 12px',
              color: isActive ? '#6366f1' : '#64748b',
              textDecoration: 'none',
              fontSize: '15px',
              fontWeight: isActive ? '600' : '500',
              backgroundColor: isActive ? '#f0f0ff' : 'transparent',
              borderRadius: '8px',
              transition: 'all 0.15s ease'
            })}
          >
            <FileText size={20} strokeWidth={2.5} />
            Reports
          </NavLink>
          
          <NavLink
            to="/settings"
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '13px 24px',
              margin: '0 12px 4px 12px',
              color: isActive ? '#6366f1' : '#64748b',
              textDecoration: 'none',
              fontSize: '15px',
              fontWeight: isActive ? '600' : '500',
              backgroundColor: isActive ? '#f0f0ff' : 'transparent',
              borderRadius: '8px',
              transition: 'all 0.15s ease'
            })}
          >
            <Settings size={20} strokeWidth={2.5} />
            Settings
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{
        marginLeft: '260px',
        flex: 1,
        padding: '40px 48px',
        width: 'calc(100% - 260px)',
        minHeight: '100vh'
      }}>
        <Outlet />
      </main>
    </div>
  );
}