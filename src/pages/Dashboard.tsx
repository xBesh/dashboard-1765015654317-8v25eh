import React from 'react';
import { TrendingUp, Users, DollarSign, Briefcase, TrendingDown } from 'lucide-react';

export default function Dashboard() {
  return (
    <div>
      <h1 style={{
        fontSize: '30px',
        fontWeight: '700',
        color: '#1a1d29',
        marginBottom: '36px',
        marginTop: 0,
        letterSpacing: '-0.5px'
      }}>
        Dashboard Overview
      </h1>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        marginBottom: '32px'
      }}>
        <StatCard
          icon={<Users size={22} strokeWidth={2} />}
          title="Total Users"
          value="2,543"
          change="+12.5%"
          positive={true}
          iconBg="#eef2ff"
          iconColor="#6366f1"
        />
        <StatCard
          icon={<DollarSign size={22} strokeWidth={2} />}
          title="Revenue"
          value="$45,678"
          change="+8.2%"
          positive={true}
          iconBg="#f0fdf4"
          iconColor="#10b981"
        />
        <StatCard
          icon={<Briefcase size={22} strokeWidth={2} />}
          title="Active Projects"
          value="12"
          change="+3"
          positive={true}
          iconBg="#fef3c7"
          iconColor="#f59e0b"
        />
        <StatCard
          icon={<TrendingUp size={22} strokeWidth={2} />}
          title="Conversion Rate"
          value="3.24%"
          change="+0.4%"
          positive={true}
          iconBg="#dbeafe"
          iconColor="#3b82f6"
        />
      </div>

      {/* Chart Section */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1px solid #e9ecef'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '32px'
        }}>
          <h2 style={{
            fontSize: '19px',
            fontWeight: '700',
            color: '#1a1d29',
            margin: 0,
            letterSpacing: '-0.3px'
          }}>
            Revenue Overview
          </h2>
          <div style={{
            display: 'flex',
            gap: '8px',
            fontSize: '14px'
          }}>
            <button style={{
              padding: '6px 14px',
              border: '1px solid #e9ecef',
              borderRadius: '6px',
              backgroundColor: '#ffffff',
              color: '#64748b',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500'
            }}>7 days</button>
            <button style={{
              padding: '6px 14px',
              border: '1px solid #6366f1',
              borderRadius: '6px',
              backgroundColor: '#6366f1',
              color: '#ffffff',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500'
            }}>30 days</button>
            <button style={{
              padding: '6px 14px',
              border: '1px solid #e9ecef',
              borderRadius: '6px',
              backgroundColor: '#ffffff',
              color: '#64748b',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500'
            }}>90 days</button>
          </div>
        </div>
        
        <div style={{ position: 'relative', height: '340px', marginTop: '20px' }}>
          <svg width="100%" height="100%" viewBox="0 0 1000 340" preserveAspectRatio="none">
            {/* Grid lines */}
            <line x1="0" y1="68" x2="1000" y2="68" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="0" y1="136" x2="1000" y2="136" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="0" y1="204" x2="1000" y2="204" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="0" y1="272" x2="1000" y2="272" stroke="#f1f5f9" strokeWidth="1" />
            
            {/* Area fill */}
            <defs>
              <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#6366f1" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            
            <path
              d="M 0 240 
                 L 83.33 220 
                 L 166.67 190 
                 L 250 205 
                 L 333.33 160 
                 L 416.67 145 
                 L 500 115 
                 L 583.33 130 
                 L 666.67 95 
                 L 750 80 
                 L 833.33 65 
                 L 916.67 50 
                 L 1000 35 
                 L 1000 340 
                 L 0 340 Z"
              fill="url(#areaGradient)"
            />
            
            {/* Main line */}
            <path
              d="M 0 240 
                 L 83.33 220 
                 L 166.67 190 
                 L 250 205 
                 L 333.33 160 
                 L 416.67 145 
                 L 500 115 
                 L 583.33 130 
                 L 666.67 95 
                 L 750 80 
                 L 833.33 65 
                 L 916.67 50 
                 L 1000 35"
              fill="none"
              stroke="#6366f1"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            
            {/* Data points */}
            <circle cx="0" cy="240" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="83.33" cy="220" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="166.67" cy="190" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="250" cy="205" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="333.33" cy="160" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="416.67" cy="145" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="500" cy="115" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="583.33" cy="130" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="666.67" cy="95" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="750" cy="80" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="833.33" cy="65" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="916.67" cy="50" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
            <circle cx="1000" cy="35" r="4" fill="#ffffff" stroke="#6366f1" strokeWidth="2" />
          </svg>
          
          {/* Month labels */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '16px',
            paddingLeft: '4px',
            paddingRight: '4px',
            fontSize: '13px',
            color: '#94a3b8',
            fontWeight: '500'
          }}>
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  change: string;
  positive: boolean;
  iconBg: string;
  iconColor: string;
}

function StatCard({ icon, title, value, change, positive, iconBg, iconColor }: StatCardProps) {
  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '24px',
      border: '1px solid #e9ecef',
      transition: 'all 0.2s ease'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: '20px'
      }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          backgroundColor: iconBg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: iconColor
        }}>
          {icon}
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          padding: '4px 10px',
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: '600',
          backgroundColor: positive ? '#f0fdf4' : '#fef2f2',
          color: positive ? '#10b981' : '#ef4444'
        }}>
          {positive ? <TrendingUp size={14} strokeWidth={2.5} /> : <TrendingDown size={14} strokeWidth={2.5} />}
          {change}
        </div>
      </div>
      
      <h3 style={{
        fontSize: '14px',
        fontWeight: '500',
        color: '#64748b',
        margin: '0 0 8px 0',
        letterSpacing: '-0.1px'
      }}>
        {title}
      </h3>
      
      <p style={{
        fontSize: '32px',
        fontWeight: '700',
        color: '#1a1d29',
        margin: 0,
        letterSpacing: '-1px'
      }}>
        {value}
      </p>
    </div>
  );
}