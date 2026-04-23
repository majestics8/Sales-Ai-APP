"use client"

export default function Products() {
  return (
    <div className="fade-in">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', gap: '16px' }}>
        <h2>Product Inventory</h2>
        <button className="btn-primary">
          <i className="ph ph-plus"></i> Add Product
        </button>
      </div>
      
      <h3 style={{ marginBottom: '16px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>Best Selling Items</h3>
      <div className="grid-cards" style={{ marginBottom: '32px' }}>
        <div className="stat-card" style={{ flexDirection: 'row', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '60px', height: '60px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--primary)', fontSize: '1.5rem', flexShrink: 0 }}>
            <i className="ph ph-headphones"></i>
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>Wireless Headphones X</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>450 units sold &bull; $54,000</div>
          </div>
        </div>
        
        <div className="stat-card" style={{ flexDirection: 'row', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '60px', height: '60px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--success)', fontSize: '1.5rem', flexShrink: 0 }}>
            <i className="ph ph-monitor"></i>
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>Ultra HD Monitor 27"</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>320 units sold &bull; $96,000</div>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-responsive">
            <table>
            <thead>
                <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                <td style={{ fontWeight: 500 }}>Wireless Headphones X</td>
                <td style={{ color: 'var(--text-secondary)' }}>Electronics</td>
                <td><span style={{ color: 'var(--success)' }}>In Stock (124)</span></td>
                <td>$120.00</td>
                <td><button className="icon-btn" style={{ width: '32px', height: '32px' }}><i className="ph ph-note-pencil"></i></button></td>
                </tr>
                <tr>
                <td style={{ fontWeight: 500 }}>Ultra HD Monitor 27"</td>
                <td style={{ color: 'var(--text-secondary)' }}>Displays</td>
                <td><span style={{ color: 'var(--warning)' }}>Low Stock (8)</span></td>
                <td>$300.00</td>
                <td><button className="icon-btn" style={{ width: '32px', height: '32px' }}><i className="ph ph-note-pencil"></i></button></td>
                </tr>
                <tr>
                <td style={{ fontWeight: 500 }}>Mechanical Keyboard Blue</td>
                <td style={{ color: 'var(--text-secondary)' }}>Peripherals</td>
                <td><span style={{ color: 'var(--danger)' }}>Out of Stock (0)</span></td>
                <td>$85.00</td>
                <td><button className="icon-btn" style={{ width: '32px', height: '32px' }}><i className="ph ph-note-pencil"></i></button></td>
                </tr>
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
}
