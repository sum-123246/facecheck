'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#111827', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation Bar */}
      <nav style={{ backgroundColor: '#ffffff', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Logo and App Title Container */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img 
            src="/logo.png.jpeg" 
            alt="FaceCheck Logo" 
            style={{ height: '40px', width: '40px', borderRadius: '8px', objectFit: 'cover' }} 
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
          <Link href="/" style={{ color: '#2196D2', textDecoration: 'none', fontWeight: 'bold', fontSize: '15px' }}>
            Home
          </Link>
          <Link href="/register-intern" style={{ color: '#4B5563', textDecoration: 'none', fontWeight: 500, fontSize: '15px' }}>
            Register Intern
          </Link>
          <Link href="/dashboard" style={{ color: '#4B5563', textDecoration: 'none', fontWeight: 500, fontSize: '15px' }}>
            Dashboard
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{ flexGrow: 1, padding: '48px 24px', maxWidth: '1000px', margin: '0 auto', width: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        {/* Top Intro Banner with Increased Big Logo Size */}
        <div style={{ backgroundColor: '#F3F4F6', borderRadius: '16px', padding: '48px 32px', textAlign: 'center', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Large Header Logo Display */}
          <div style={{ marginBottom: '22px' }}>
            <img 
              src="/logo.png.jpeg" 
              alt="FaceCheck Header Logo" 
              style={{ height: '200px', width: '200px', borderRadius: '24px', objectFit: 'cover', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)', border: '3px solid #ffffff' }} 
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>

          <h2 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#111827', marginBottom: '16px' }}>
            Automated Presence & <span style={{ color: '#2196D2' }}>Facial Recognition</span>
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#4B5563', maxWidth: '650px', margin: '0 auto 28px auto', lineHeight: '1.6' }}>
            FaceCheck streamlines intern tracking by combining advanced facial identification with real-time analytics, eliminating manual attendance friction.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
            <Link
              href="/register-intern"
              style={{ backgroundColor: '#2196D2', color: '#ffffff', padding: '12px 28px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', fontSize: '14px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
            >
              Register Intern
            </Link>
            <Link
              href="/dashboard"
              style={{ backgroundColor: '#1FAE79', color: '#ffffff', padding: '12px 28px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', fontSize: '14px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
            >
              View Dashboard
            </Link>
          </div>
        </div>

        {/* System Overview / Documentary Section */}
        <div style={{ backgroundColor: '#1F2937', borderRadius: '16px', padding: '32px', border: '1px solid #374151' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#ffffff', marginBottom: '12px', textAlign: 'center' }}>
            System Overview: What is Facial Recognition Technology?
          </h3>
          <p style={{ fontSize: '13.5px', color: '#9CA3AF', lineHeight: '1.6', margin: '0 0 20px 0', textAlign: 'justify' }}>
            Facial recognition is an advanced biometric technology capable of uniquely identifying or verifying a person by analyzing patterns based on facial textures and shapes. In the context of <strong>FaceCheck</strong>, the system maps facial features during the intern onboarding phase, transforming visual geometry into secure verification profiles. This automated architecture replaces error-prone manual sign-in sheets, guarantees accurate presence validation, and establishes high-security tracking standards for institutional management.
          </p>

          {/* Feature Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '24px' }}>
            
            {/* Feature Card 1 */}
            <div style={{ backgroundColor: '#111827', borderRadius: '12px', padding: '24px', border: '1px solid #374151', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(33, 150, 210, 0.15)', color: '#2196D2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '16px' }}>
                01
              </div>
              <h4 style={{ fontSize: '15px', fontWeight: 'bold', color: '#ffffff', margin: 0 }}>Facial Enrollment</h4>
              <p style={{ fontSize: '13px', color: '#9CA3AF', margin: 0, lineHeight: '1.5' }}>
                Captures biometric alignment frames during intern onboarding to establish unique verification profiles.
              </p>
            </div>

            {/* Feature Card 2 */}
            <div style={{ backgroundColor: '#111827', borderRadius: '12px', padding: '24px', border: '1px solid #374151', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(31, 174, 121, 0.15)', color: '#1FAE79', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '16px' }}>
                02
              </div>
              <h4 style={{ fontSize: '15px', fontWeight: 'bold', color: '#ffffff', margin: 0 }}>Real-Time Analytics</h4>
              <p style={{ fontSize: '13px', color: '#9CA3AF', margin: 0, lineHeight: '1.5' }}>
                Monitors daily attendance logs, tracks historical trends, and instantly verifies active user presence.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}