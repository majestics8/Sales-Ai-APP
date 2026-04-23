"use client"

export default function Recommendations() {
  return (
    <div className="fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', background: 'rgba(99, 102, 241, 0.1)', padding: '8px 16px', borderRadius: '20px', color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 500 }}>
                <i className="ph ph-magic-wand"></i> Model Confidence: 94%
            </div>
        </div>
        
        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Based on recent transactions and browsing patterns, the AI suggests cross-selling these products.</p>
        
        <div className="grid-cards">
            {/* Recommendation Card */}
            <div className="stat-card" style={{ padding: 0, overflow: 'hidden', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'var(--success)', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>HIGH CONVERSION</div>
                
                <div style={{ height: '140px', background: 'linear-gradient(135deg, #1e293b, #0f172a)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '3rem', color: 'rgba(255,255,255,0.1)' }}>
                    <i className="ph ph-watch"></i>
                </div>
                <div style={{ padding: '20px' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Smart Watches Gen 2</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>Target: Customers who bought "Wireless Earbuds"</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Est. Value</div>
                            <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>$12,400</div>
                        </div>
                        <button style={{ background: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', transition: 'background 0.2s' }}>Run Campaign</button>
                    </div>
                </div>
            </div>

            {/* Recommendation Card */}
            <div className="stat-card" style={{ padding: 0, overflow: 'hidden', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'var(--warning)', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>RISING TREND</div>
                
                <div style={{ height: '140px', background: 'linear-gradient(135deg, #1e293b, #0f172a)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '3rem', color: 'rgba(255,255,255,0.1)' }}>
                    <i className="ph ph-laptop"></i>
                </div>
                <div style={{ padding: '20px' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Ergonomic Laptop Stands</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>Target: Office workers & Remote Employees</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Est. Value</div>
                            <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>$4,200</div>
                        </div>
                        <button style={{ background: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', transition: 'background 0.2s' }}>Run Campaign</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
