"use client"
import React, { useState, useEffect } from 'react';
import { useSession, signOut } from "next-auth/react";

export default function Settings() {
  const { data: session } = useSession();
  const [theme, setTheme] = useState('dark');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [compactMode, setCompactMode] = useState(false);
  
  const [profileName, setProfileName] = useState('User');
  const [profileEmail, setProfileEmail] = useState('user@example.com');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (document.body.classList.contains('light-theme')) {
        setTheme('light');
    }
    if (session?.user?.name) setProfileName(session.user.name);
    if (session?.user?.email) setProfileEmail(session.user.email);
  }, [session]);

  const showToast = (msg, type = 'success') => {
      setToast({ msg, type });
      setTimeout(() => setToast(null), 3000);
  };

  // In a real app, this would write to localStorage or a DB.
  const handleThemeToggle = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    if (newTheme === 'light') {
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.remove('light-theme');
    }
  };

  const handleSaveProfile = () => {
    // Simulate API call
    showToast('Profile updated successfully!');
  };

  return (
    <div className="fade-in" style={{ paddingBottom: '40px' }}>
      
      {/* Toast Notification */}
      {toast && (
          <div className="fade-in" style={{
              position: 'fixed', top: '24px', left: '50%', transform: 'translateX(-50%)', zIndex: 99999,
              background: toast.type === 'error' ? 'var(--danger)' : 'var(--success)',
              color: 'white', padding: '14px 24px', borderRadius: '12px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.4)', fontWeight: 500, minWidth: '300px', textAlign: 'center'
          }}>
              {toast.msg}
          </div>
      )}

      <h2 style={{ marginBottom: '24px' }}>Platform Settings</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        
        {/* Appearance Settings */}
        <div className="glass-panel stat-card" style={{ padding: '24px', flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
              <i className="ph ph-palette" style={{ fontSize: '1.2rem' }}></i>
            </div>
            <h3 style={{ margin: 0 }}>Appearance</h3>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid var(--border-color)' }}>
            <div>
              <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Dark Mode</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Toggle dark/light theme interface</div>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" checked={theme === 'dark'} onChange={handleThemeToggle} />
              <span className="slider"></span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0' }}>
            <div>
              <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Compact Mode</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Reduce padding in tables and lists</div>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" checked={compactMode} onChange={() => setCompactMode(!compactMode)} />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="glass-panel stat-card" style={{ padding: '24px', flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(236,72,153,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ec4899' }}>
              <i className="ph ph-bell-ringing" style={{ fontSize: '1.2rem' }}></i>
            </div>
            <h3 style={{ margin: 0 }}>Notifications</h3>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid var(--border-color)' }}>
            <div>
              <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Enable Notifications</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Receive alerts for campaigns</div>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" checked={notificationsEnabled} onChange={() => setNotificationsEnabled(!notificationsEnabled)} />
              <span className="slider"></span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0' }}>
            <div>
              <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Auto-save Drafts</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Automatically save form inputs</div>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" checked={autoSave} onChange={() => setAutoSave(!autoSave)} />
              <span className="slider"></span>
            </label>
          </div>
        </div>
        
        {/* Profile Settings */}
        <div className="glass-panel stat-card" style={{ padding: '24px', flex: 1, gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(34,197,94,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)' }}>
              <i className="ph ph-user-circle" style={{ fontSize: '1.2rem' }}></i>
            </div>
            <h3 style={{ margin: 0 }}>Profile Details</h3>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Full Name</label>
              <input type="text" value={profileName} onChange={(e) => setProfileName(e.target.value)} style={{ width: '100%', padding: '10px 14px', marginTop: '8px', background: 'var(--input-bg)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Email Address</label>
              <input type="email" value={profileEmail} onChange={(e) => setProfileEmail(e.target.value)} style={{ width: '100%', padding: '10px 14px', marginTop: '8px', background: 'var(--input-bg)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none' }} />
            </div>
          </div>
          
          <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)' }} onClick={() => signOut()}>
              <i className="ph ph-sign-out"></i> Sign Out
            </button>
            <button className="btn-primary" onClick={handleSaveProfile}>Save Changes</button>
          </div>
        </div>

      </div>

      {/* Global CSS for the custom toggles */}
      <style dangerouslySetInnerHTML={{__html: `
        .toggle-switch { position: relative; display: inline-block; width: 44px; height: 24px; }
        .toggle-switch input { opacity: 0; width: 0; height: 0; }
        .toggle-switch .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: var(--border-color); transition: .4s; border-radius: 24px; }
        .toggle-switch .slider:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; transition: .4s; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.2); }
        .toggle-switch input:checked + .slider { background-color: var(--primary); }
        .toggle-switch input:checked + .slider:before { transform: translateX(20px); }
      `}} />
    </div>
  );
}
