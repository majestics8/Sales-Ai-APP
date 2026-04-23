"use client"

export default function Customers() {
  return (
    <div className="fade-in">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', width: '100%', maxWidth: '500px' }}>
          <input type="text" placeholder="Search customers..." style={{ flex: '1', minWidth: '150px', padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-surface)', color: 'white', outline: 'none' }} />
          <select style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-surface)', color: 'white', outline: 'none' }}>
            <option>All Types</option>
            <option>Loyal</option>
            <option>New Segment</option>
            <option>At Risk</option>
          </select>
        </div>
        <button className="btn-primary">
          <i className="ph ph-plus"></i> Add Customer
        </button>
      </div>

      <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-responsive">
            <table>
            <thead>
                <tr>
                <th>Customer</th>
                <th>Status</th>
                <th>Total Spent</th>
                <th>Last Order</th>
                <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>AS</div>
                    <div>
                        <div style={{ fontWeight: 500 }}>Acme Software</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>contact@acme.com</div>
                    </div>
                    </div>
                </td>
                <td><span style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--success)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 500 }}>Loyal</span></td>
                <td style={{ fontWeight: 500 }}>$14,200</td>
                <td style={{ color: 'var(--text-muted)' }}>2 days ago</td>
                <td><button className="icon-btn" style={{ width: '32px', height: '32px' }}><i className="ph ph-dots-three"></i></button></td>
                </tr>
                <tr>
                <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(14, 165, 233, 0.15)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>GL</div>
                    <div>
                        <div style={{ fontWeight: 500 }}>Globex Corp</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>info@globex.tld</div>
                    </div>
                    </div>
                </td>
                <td><span style={{ background: 'rgba(14, 165, 233, 0.15)', color: 'var(--accent)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 500 }}>New Segment</span></td>
                <td style={{ fontWeight: 500 }}>$2,450</td>
                <td style={{ color: 'var(--text-muted)' }}>Today</td>
                <td><button className="icon-btn" style={{ width: '32px', height: '32px' }}><i className="ph ph-dots-three"></i></button></td>
                </tr>
                <tr>
                <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.15)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>SI</div>
                    <div>
                        <div style={{ fontWeight: 500 }}>Soylent Inc</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>purchasing@soylent.co</div>
                    </div>
                    </div>
                </td>
                <td><span style={{ background: 'rgba(239, 68, 68, 0.15)', color: 'var(--danger)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 500 }}>At Risk</span></td>
                <td style={{ fontWeight: 500 }}>$8,900</td>
                <td style={{ color: 'var(--text-muted)' }}>45 days ago</td>
                <td><button className="icon-btn" style={{ width: '32px', height: '32px' }}><i className="ph ph-dots-three"></i></button></td>
                </tr>
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
}
