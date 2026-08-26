'use client';

import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#111827', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation Bar with Logo */}
      <nav style={{ backgroundColor: '#ffffff', boxShadow: '0 4px 6px -1px rgba(77, 39, 146, 0.1)', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Logo and App Title Container */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img 
            src="/logo.png.jpeg" 
            alt="FaceCheck Logo" 
            style={{ height: '36px', width: '36px', borderRadius: '6px', objectFit: 'cover' }} 
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <h1 style={{ fontSize: '1.35rem', fontWeight: 'bold', color: '#2196D2', margin: 0, letterSpacing: '-0.5px' }}>
            FaceCheck
          </h1>
        </div>

        {/* Nav Links */}
        <div style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
          <Link href="/" style={{ color: '#4B5563', textDecoration: 'none', fontWeight: 500, fontSize: '15px' }}>
            Home
          </Link>
          <Link href="/register-intern" style={{ color: '#4B5563', textDecoration: 'none', fontWeight: 500, fontSize: '15px' }}>
            Register Intern
          </Link>
          <Link href="/dashboard" style={{ color: '#2196D2', textDecoration: 'none', fontWeight: 'bold', fontSize: '15px' }}>
            Dashboard
          </Link>
        </div>
      </nav>

      {/* Main Content Area */}
      <div style={{ flexGrow: 1, padding: '40px 24px', maxWidth: '1000px', margin: '0 auto', width: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
        
        {/* Main Dashboard Card Container */}
        <div style={{ backgroundColor: '#F3F4F6', borderRadius: '16px', padding: '36px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Professional Header Section */}
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#111827', margin: 0, letterSpacing: '-0.5px' }}>
              Administrative Analytics Dashboard
            </h2>
            <p style={{ fontSize: '0.9rem', color: '#4B5563', margin: 0 }}>
              Real-time biometric presence tracking, attendance trends, and intern management logs.
            </p>
          </div>

          {/* Top Row: Attendance Trend & Present Today */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            
            {/* Attendance Trend Box */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '24px', border: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '150px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#374151' }}>Intern Attendance Trend (per Week)</span>
              <span style={{ fontSize: '12.5px', color: '#9CA3AF', fontStyle: 'italic', textAlign: 'center', margin: 'auto 0' }}>No attendance data recorded yet</span>
              <div></div>
            </div>

            {/* Present Today Box */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '24px', border: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '150px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <div>
                <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#374151' }}>Interns Present Today</span>
                <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#111827', margin: '8px 0 4px 0' }}>0 Interns</h3>
              </div>
              <span style={{ fontSize: '12px', color: '#6B7280' }}>Total Expected: 0</span>
            </div>

          </div>

          {/* Bottom Row: Presence Search & Table Status */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            
            {/* Presence Search Box */}
            <div style={{ backgroundColor: '#2196D2', borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px', boxShadow: '0 4px 6px -1px rgba(33, 150, 210, 0.2)' }}>
              <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#ffffff' }}>Presence Search</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>Search User Presence:</span>
                <input 
                  type="text" 
                  placeholder="Search registered intern..." 
                  style={{ padding: '10px 14px', borderRadius: '8px', border: 'none', backgroundColor: '#ffffff', fontSize: '13px', outline: 'none', color: '#111827' }} 
                />
              </div>
            </div>

            {/* Empty Table / Status Box */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '24px', border: '1px solid #E5E7EB', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 'bold', color: '#6B7280', borderBottom: '1px solid #F3F4F6', paddingBottom: '8px' }}>
                <span>User</span>
                <span>Status</span>
              </div>
              <span style={{ fontSize: '12px', color: '#9CA3AF', fontStyle: 'italic', textAlign: 'center', margin: 'auto 0', lineHeight: '1.5' }}>
                No registered interns found.<br/>Backend & ML Integration pending.
              </span>
              <div></div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}