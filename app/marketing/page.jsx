"use client"

export default function Marketing() {
  return (
    <div className="fade-in">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', gap: '16px' }}>
            <h2>Marketing Automation</h2>
            <button className="btn-primary">
                <i className="ph ph-plus"></i> New Campaign
            </button>
        </div>

        <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
                <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Summer Clearance Target</h3>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}><i className="ph ph-envelope-simple"></i> Email Campaign &bull; Sent to 1,240 users</div>
                </div>
                <div style={{ display: 'flex', gap: '24px', textAlign: 'right' }}>
                    <div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--success)' }}>42.5%</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Open Rate</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--primary)' }}>12.1%</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Click Rate</div>
                    </div>
                    <button className="icon-btn" style={{ marginLeft: '12px' }}><i className="ph ph-dots-three"></i></button>
                </div>
            </div>

            <div style={{ padding: '20px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
                <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Win-Back Flow (At Risk)</h3>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}><i className="ph ph-lightning"></i> Automated Trigger &bull; Active</div>
                </div>
                <div style={{ display: 'flex', gap: '24px', textAlign: 'right' }}>
                    <div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--success)' }}>58.0%</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Open Rate</div>
                    </div>
                    <div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--warning)' }}>$4,200</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Revenue Recovered</div>
                    </div>
                    <button className="icon-btn" style={{ marginLeft: '12px' }}><i className="ph ph-dots-three"></i></button>
                </div>
            </div>
        </div>
    </div>
  );
}
