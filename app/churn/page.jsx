"use client"
import React from 'react';

export default function ChurnPrediction() {
  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80vh', textAlign: 'center' }}>
      <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', padding: '24px', borderRadius: '50%', marginBottom: '24px' }}>
        <i className="ph ph-robot" style={{ fontSize: '4rem', color: 'var(--primary)' }}></i>
      </div>
      
      <h1 style={{ fontSize: '2.5rem', marginBottom: '16px', background: 'linear-gradient(90deg, #fff, var(--text-muted))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Churn Prediction
      </h1>
      
      <div className="glass-panel" style={{ padding: '32px', maxWidth: '600px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <i className="ph ph-clock-countdown" style={{ color: 'var(--warning)' }}></i>
          Coming Soon
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '24px' }}>
          We are currently training the underlying Machine Learning models required for highly accurate subscriber churn prediction. 
        </p>
        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', borderLeft: '4px solid var(--primary)', textAlign: 'left' }}>
           <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
             <strong>Status:</strong> Awaiting ML Model deployment <br/>
             <strong>ETA:</strong> In Development
           </p>
        </div>
      </div>
    </div>
  );
}
