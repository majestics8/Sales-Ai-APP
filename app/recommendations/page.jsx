"use client"
import React from 'react';

export default function RecommendationSystem() {
  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80vh', textAlign: 'center' }}>
      <div style={{ backgroundColor: 'rgba(236, 72, 153, 0.1)', padding: '24px', borderRadius: '50%', marginBottom: '24px' }}>
        <i className="ph ph-magic-wand" style={{ fontSize: '4rem', color: '#ec4899' }}></i>
      </div>
      
      <h1 style={{ fontSize: '2.5rem', marginBottom: '16px', background: 'linear-gradient(90deg, #fff, var(--text-muted))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        AI Recommendation Engine
      </h1>
      
      <div className="glass-panel" style={{ padding: '32px', maxWidth: '600px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
        <h3 style={{ color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <i className="ph ph-hammer" style={{ color: 'var(--warning)' }}></i>
          Work in Progress
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '24px' }}>
          The intelligent cross-selling and up-selling Recommendation System is currently under active development. This feature relies on real-time neural network inference which is being finalized.
        </p>
        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', borderLeft: '4px solid #ec4899', textAlign: 'left' }}>
           <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
             <strong>Status:</strong> Integrating Machine Learning components <br/>
             <strong>ETA:</strong> Coming Soon
           </p>
        </div>
      </div>
    </div>
  );
}
