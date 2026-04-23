"use client"

export default function Chatbot() {
  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 180px)' }}>
        <div style={{ marginBottom: '24px' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Ask questions about your sales data or get product recommendations.</p>
        </div>
        
        <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
            <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                
                {/* Bot Message */}
                <div style={{ display: 'flex', gap: '12px', maxWidth: '80%' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <i className="ph ph-robot"></i>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: '4px 16px 16px 16px', color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                        Hello! I'm SalesBoost AI. I noticed a 12% drop in engagement from your "New Segment" customers this week. Would you like me to draft a re-engagement email campaign?
                    </div>
                </div>

                {/* User Message */}
                <div style={{ display: 'flex', gap: '12px', maxWidth: '80%', alignSelf: 'flex-end', flexDirection: 'row-reverse' }}>
                    <img src="https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
                    <div style={{ background: 'var(--primary)', color: 'white', padding: '12px 16px', borderRadius: '16px 4px 16px 16px', fontSize: '0.95rem', lineHeight: 1.5 }}>
                        Yes, please do. And can you suggest some products to highlight for them?
                    </div>
                </div>

                {/* Bot Message */}
                <div style={{ display: 'flex', gap: '12px', maxWidth: '80%' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <i className="ph ph-robot"></i>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: '4px 16px 16px 16px', color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                        <p style={{ marginBottom: '8px' }}>Drafting campaign... Done.</p>
                        <p>Based on their browsing history, I recommend highlighting:</p>
                        <ul style={{ marginLeft: '20px', lineHeight: 1.6, color: 'var(--accent)' }}>
                            <li>Smart Home Starter Kit (High affinity)</li>
                            <li>Noise Cancelling Earbuds (Trending in their demographic)</li>
                        </ul>
                    </div>
                </div>

            </div>
            
            {/* Chat Input */}
            <div className="chat-input-wrapper" style={{ borderTop: '1px solid var(--border-color)', padding: '16px 24px', background: 'rgba(0,0,0,0.2)', display: 'flex', gap: '12px' }}>
                <button className="icon-btn" style={{ border: 'none', background: 'transparent' }}><i className="ph ph-paperclip"></i></button>
                <input type="text" placeholder="Type a message to SalesBoost AI..." style={{ flex: 1, background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '10px 20px', color: 'white', outline: 'none', fontSize: '0.95rem' }} />
                <button style={{ background: 'var(--primary)', color: 'white', border: 'none', width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'transform 0.2s', flexShrink: 0 }}>
                    <i className="ph ph-paper-plane-right" style={{ fontSize: '1.2rem' }}></i>
                </button>
            </div>
        </div>
    </div>
  );
}
