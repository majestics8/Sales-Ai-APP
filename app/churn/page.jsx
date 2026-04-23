"use client"

export default function Churn() {
  return (
    <div className="fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2>Risk Assessment</h2>
            <div style={{ padding: '8px 16px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', borderRadius: '8px', fontSize: '0.9rem', fontWeight: 500 }}>
                12 High Risk Accounts
            </div>
        </div>

        <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="table-responsive">
                <table>
                <thead>
                    <tr>
                    <th>Customer Name</th>
                    <th>Risk Probability</th>
                    <th>Primary Reason</th>
                    <th>Revenue At Risk</th>
                    <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                    <td style={{ fontWeight: 500 }}>Stark Industries</td>
                    <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ flex: 1, background: 'rgba(255,255,255,0.1)', height: '6px', borderRadius: '3px' }}>
                                <div style={{ width: '92%', background: 'var(--danger)', height: '100%', borderRadius: '3px' }}></div>
                            </div>
                            <span style={{ color: 'var(--danger)', fontWeight: 'bold' }}>92%</span>
                        </div>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>Declining session time</td>
                    <td style={{ fontWeight: 500 }}>$24,000 /yr</td>
                    <td><button className="btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Send Offer</button></td>
                    </tr>
                    <tr>
                    <td style={{ fontWeight: 500 }}>Wayne Enterprises</td>
                    <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ flex: 1, background: 'rgba(255,255,255,0.1)', height: '6px', borderRadius: '3px' }}>
                                <div style={{ width: '78%', background: 'var(--warning)', height: '100%', borderRadius: '3px' }}></div>
                            </div>
                            <span style={{ color: 'var(--warning)', fontWeight: 'bold' }}>78%</span>
                        </div>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>Competitor pricing</td>
                    <td style={{ fontWeight: 500 }}>$18,500 /yr</td>
                    <td><button className="btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Send Offer</button></td>
                    </tr>
                </tbody>
                </table>
            </div>
        </div>
    </div>
  );
}
