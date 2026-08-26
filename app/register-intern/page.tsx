'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RegisterInternPage() {
  const [successMessage, setSuccessMessage] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful registration for presentation/demo purposes
    setSuccessMessage(true);
    setTimeout(() => setSuccessMessage(false), 4000);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#111827', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation Bar with Logo */}
      <nav style={{ backgroundColor: '#ffffff', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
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
          <Link href="/register-intern" style={{ color: '#2196D2', textDecoration: 'none', fontWeight: 'bold', fontSize: '15px' }}>
            Register Intern
          </Link>
          <Link href="/dashboard" style={{ color: '#4B5563', textDecoration: 'none', fontWeight: 500, fontSize: '15px' }}>
            Dashboard
          </Link>
        </div>
      </nav>

      {/* Optimized Container */}
      <div style={{ flexGrow: 1, padding: '36px 20px', maxWidth: '680px', margin: '0 auto', width: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
        
        {/* Registration Card Form */}
        <form onSubmit={handleSubmit} style={{ backgroundColor: '#F3F4F6', borderRadius: '16px', padding: '32px 36px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)', display: 'flex', flexDirection: 'column', gap: '22px' }}>
          
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 'bold', color: '#1e3e83', margin: '0 0 6px 0' }}>
              Register New Intern/Trainer
            </h2>
            <p style={{ fontSize: '0.9rem', color: '#4B5563', margin: 0 }}>
              Fill in intern details and capture their facial scan profile.
            </p>
          </div>

          {/* Success Banner Alert */}
          {successMessage && (
            <div style={{ backgroundColor: '#D1FAE5', border: '1px solid #10B981', color: '#065F46', padding: '12px 16px', borderRadius: '8px', fontSize: '13.5px', fontWeight: 'bold', textAlign: 'center' }}>
              Credentials registered successfully! (registration complete)
            </div>
          )}

          {/* Form Fields Row 1 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12.5px', fontWeight: 'bold', color: '#374151' }}>First Name</label>
              <input 
                type="text" 
                required
                placeholder="First name" 
                style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #D1D5DB', backgroundColor: '#ffffff', fontSize: '13.5px', outline: 'none' }} 
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12.5px', fontWeight: 'bold', color: '#374151' }}>Last Name</label>
              <input 
                type="text" 
                required
                placeholder="Last name" 
                style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #D1D5DB', backgroundColor: '#ffffff', fontSize: '13.5px', outline: 'none' }} 
              />
            </div>
          </div>

          {/* Form Fields Row 2 (Updated Roles and Domains) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12.5px', fontWeight: 'bold', color: '#374151' }}>Role</label>
              <select style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #D1D5DB', backgroundColor: '#ffffff', fontSize: '13.5px', outline: 'none' }}>
                <option value="intern">Intern</option>
                <option value="trainer">Trainer</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12.5px', fontWeight: 'bold', color: '#374151' }}>Domain</label>
              <select style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #D1D5DB', backgroundColor: '#ffffff', fontSize: '13.5px', outline: 'none' }}>
                <option value="software">Software</option>
                <option value="networking">Networking</option>
              </select>
            </div>
          </div>

          {/* Facial Capture Section Box */}
          <div style={{ backgroundColor: '#111827', borderRadius: '12px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px', border: '1px solid #374151' }}>
            <div style={{ backgroundColor: '#1FAE79', color: '#ffffff', padding: '6px 12px', borderRadius: '6px', textAlign: 'center', fontSize: '12px', fontWeight: 'bold' }}>
              FACIAL CAPTURE MODULE
            </div>
            
            {/* Camera Viewfinder Box */}
            <div style={{ height: '160px', border: '2px dashed #4B5563', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', backgroundColor: '#1F2937' }}>
              <div style={{ width: '100px', height: '120px', border: '2px solid #2196D2', borderRadius: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '8px' }}>
                <span style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: 500, lineHeight: '1.3' }}>
                  Place face in frame
                </span>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button type="submit" style={{ backgroundColor: '#2196D2', color: '#ffffff', border: 'none', padding: '12px', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
            Capture & Register Intern
          </button>

        </form>
      </div>
    </div>
  );
}