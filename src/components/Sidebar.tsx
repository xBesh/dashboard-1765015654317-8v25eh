import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart3, FileText, Settings, Users, Package, ShoppingCart, TrendingUp } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <LayoutDashboard size={28} />
          <span>Dashboard</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <div className="nav-section">
          <div className="nav-section-title">Main</div>
          <NavLink to="/dashboard" className="nav-item">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/analytics" className="nav-item">
            <BarChart3 size={20} />
            <span>Analytics</span>
          </NavLink>
          <NavLink to="/reports" className="nav-item">
            <FileText size={20} />
            <span>Reports</span>
          </NavLink>
        </div>

        <div className="nav-section">
          <div className="nav-section-title">Management</div>
          <div className="nav-item">
            <Users size={20} />
            <span>Users</span>
          </div>
          <div className="nav-item">
            <Package size={20} />
            <span>Products</span>
          </div>
          <div className="nav-item">
            <ShoppingCart size={20} />
            <span>Orders</span>
          </div>
          <div className="nav-item">
            <TrendingUp size={20} />
            <span>Sales</span>
          </div>
        </div>

        <div className="nav-section">
          <div className="nav-section-title">Settings</div>
          <NavLink to="/settings" className="nav-item">
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>
        </div>
      </nav>
    </aside>
  );
}