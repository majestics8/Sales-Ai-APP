"use client"
import { useState } from 'react';

export default function Settings() {
  const [autoReport, setAutoReport] = useState(true);
  const [predictiveChurn, setPredictiveChurn] = useState(false);

  return (
    <div className="fade-in">
        <div style={{ marginBottom: '24px' }}>
            <h2>System Settings</h2>
        </div>

        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Profile Information</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>Update your account details and profile photo.</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                    <input type="text" defaultValue="Admin User" style={{ background: 'var(--bg-base)', border: '1px solid var(--border-color)', color: 'white', padding: '10px 16px', borderRadius: '8px', flex: '1 1 200px', outline: 'none' }} />
                    <input type="email" defaultValue="admin@salesboost.ai" style={{ background: 'var(--bg-base)', border: '1px solid var(--border-color)', color: 'white', padding: '10px 16px', borderRadius: '8px', flex: '1 1 200px', outline: 'none' }} />
                </div>
            </div>

            <hr style={{ border: 0, height: '1px', background: 'var(--border-light)', margin: '8px 0' }} />

            <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>AI Preferences</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>Adjust how the AI accesses data and generates recommendations.</p>
                
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                    <div>
                        <div style={{ fontWeight: 500 }}>Auto-generate Weekly Reports</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>AI will automatically analyze sales every Monday</div>
                    </div>
                    <div 
                        onClick={() => setAutoReport(!autoReport)}
                        style={{ width: '44px', height: '24px', background: autoReport ? 'var(--primary)' : 'var(--bg-base)', border: autoReport ? 'none' : '1px solid var(--border-color)', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'all 0.2s' }}
                    >
                        <div style={{ width: '20px', height: '20px', background: autoReport ? 'white' : 'var(--text-muted)', borderRadius: '50%', position: 'absolute', top: '2px', right: autoReport ? '2px' : 'auto', left: autoReport ? 'auto' : '2px', transition: 'all 0.2s' }}></div>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                    <div>
                        <div style={{ fontWeight: 500 }}>Enable Predictive Churn Actions</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Allow AI to draft marketing emails for at-risk users automatically</div>
                    </div>
                    <div 
                        onClick={() => setPredictiveChurn(!predictiveChurn)}
                        style={{ width: '44px', height: '24px', background: predictiveChurn ? 'var(--primary)' : 'var(--bg-base)', border: predictiveChurn ? 'none' : '1px solid var(--border-color)', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'all 0.2s' }}
                    >
                        <div style={{ width: '20px', height: '20px', background: predictiveChurn ? 'white' : 'var(--text-muted)', borderRadius: '50%', position: 'absolute', top: '2px', right: predictiveChurn ? '2px' : 'auto', left: predictiveChurn ? 'auto' : '2px', transition: 'all 0.2s' }}></div>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '16px' }}>
                <button className="btn-primary" style={{ padding: '10px 24px' }}>Save Changes</button>
            </div>
        </div>
    </div>
  );
}
