import React from 'react';
import { Search, Bell, Mail } from 'lucide-react';

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <div className="search-bar">
          <Search size={18} />
          <input type="text" placeholder="Search..." />
        </div>
      </div>
      
      <div className="header-right">
        <button className="icon-button">
          <Mail size={20} />
        </button>
        <button className="icon-button">
          <Bell size={20} />
        </button>
        <div className="user-avatar">
          JD
        </div>
      </div>
    </header>
  );
}