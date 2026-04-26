"use client"
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

const CAMPAIGNS = [
  { id: 1, name: "Summer Clearance Target", type: "Email Campaign", sent: 1240, openRate: "42.5%", clickRate: "12.1%", status: "Sent" },
  { id: 2, name: "Win-Back Flow (At Risk)", type: "Automated Trigger", sent: 320, openRate: "58.0%", revenue: "$4,200", status: "Active" },
  { id: 3, name: "New Arrivals Newsletter", type: "Email Campaign", sent: 980, openRate: "35.2%", clickRate: "9.8%", status: "Draft" },
];

export default function Marketing() {
  const [campaigns, setCampaigns] = useState(CAMPAIGNS);
  const [showModal, setShowModal] = useState(false);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const [form, setForm] = useState({
    campaignName: '',
    toEmail: '',
    toName: '',
    subject: '',
    body: '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const showToast = (msg, type = 'success') => {
      setToast({ msg, type });
      setTimeout(() => setToast(null), 4000);
  };

  const handleSendCampaign = async (e) => {
      e.preventDefault();
      setSending(true);
      try {
          const res = await fetch('/api/send-email', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  to_name: form.toName || 'Valued Customer',
                  to_email: form.toEmail,
                  subject: form.subject,
                  message: form.body,
                  campaign_name: form.campaignName,
              }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Unknown error');

          const newCampaign = {
              id: Date.now(),
              name: form.campaignName,
              type: 'Email Campaign',
              sent: 1,
              openRate: '—',
              clickRate: '—',
              status: 'Sent',
          };
          setCampaigns([newCampaign, ...campaigns]);
          setForm({ campaignName: '', toEmail: '', toName: '', subject: '', body: '' });
          setShowModal(false);
          showToast(`Campaign "${form.campaignName}" sent successfully! ✓`);
          window.dispatchEvent(new CustomEvent('new_event', { detail: `Email Campaign "${form.campaignName}" successfully launched!` }));
      } catch (error) {
          console.error('Send Campaign Error:', error);
          showToast(`Failed to send: ${error.message}`, 'error');
      } finally {
          setSending(false);
      }
  };

  const handleDeleteCampaign = (id) => setCampaigns(campaigns.filter(c => c.id !== id));

  const statusStyle = (status) => {
      if (status === 'Active') return { bg: 'rgba(16, 185, 129, 0.15)', color: 'var(--success)' };
      if (status === 'Draft') return { bg: 'rgba(255, 255, 255, 0.08)', color: 'var(--text-muted)' };
      return { bg: 'rgba(99, 102, 241, 0.15)', color: 'var(--primary)' };
  };

  const inputStyle = {
      width: '100%', padding: '10px 14px', marginBottom: '14px',
      backgroundColor: 'var(--input-bg)', border: '1px solid var(--border-color)',
      borderRadius: '8px', color: 'var(--text-primary)', outline: 'none', fontSize: '0.95rem'
  };

  return (
    <div className="fade-in">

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

      {/* New Campaign Modal */}
      {mounted && showModal && createPortal(
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999 }}>
              <div className="fade-in glass-panel" style={{ width: '100%', maxWidth: '520px', maxHeight: '90vh', overflowY: 'auto', padding: '28px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                      <h3 style={{ margin: 0 }}><i className="ph ph-envelope-simple"></i> New Email Campaign</h3>
                      <button onClick={() => setShowModal(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}>
                          <i className="ph ph-x"></i>
                      </button>
                  </div>
                  
                  <form onSubmit={handleSendCampaign}>
                      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Campaign Name</label>
                      <input name="campaignName" value={form.campaignName} onChange={handleChange} placeholder="e.g. Summer Clearance" required style={inputStyle} />

                      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Recipient Email</label>
                      <input name="toEmail" value={form.toEmail} onChange={handleChange} type="email" multiple placeholder="customer@example.com, another@test.com" required style={inputStyle} />

                      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Recipient Name</label>
                      <input name="toName" value={form.toName} onChange={handleChange} placeholder="John Doe" style={inputStyle} />

                      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Email Subject</label>
                      <input name="subject" value={form.subject} onChange={handleChange} placeholder="Exclusive Offer Just for You!" required style={inputStyle} />

                      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Message Body</label>
                      <textarea name="body" value={form.body} onChange={handleChange} rows={5} placeholder="Write your email content here..." required style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }} />

                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
                          <button type="button" onClick={() => setShowModal(false)} style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                              Cancel
                          </button>
                          <button type="submit" className="btn-primary" disabled={sending}>
                              {sending ? (
                                  <><div style={{ width: '14px', height: '14px', borderRadius: '50%', border: '2px solid white', borderTopColor: 'transparent', animation: 'spin 1s linear infinite', display: 'inline-block', marginRight: '8px', verticalAlign: 'middle' }}></div>Sending...</>
                              ) : (
                                  <><i className="ph ph-paper-plane-right"></i> Launch Campaign</>
                              )}
                          </button>
                      </div>
                  </form>
              </div>
          </div>,
          document.body
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', gap: '16px' }}>
          <h2>Marketing Automation</h2>
          <button className="btn-primary" onClick={() => setShowModal(true)}>
              <i className="ph ph-plus"></i> New Campaign
          </button>
      </div>

      {campaigns.length === 0 ? (
          <div className="glass-panel" style={{ textAlign: 'center', padding: '48px', color: 'var(--text-muted)' }}>
              <i className="ph ph-megaphone" style={{ fontSize: '3rem', display: 'block', marginBottom: '12px', opacity: 0.4 }}></i>
              No campaigns yet. Click "New Campaign" to launch your first!
          </div>
      ) : (
          <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
              {campaigns.map((c, i) => {
                  const s = statusStyle(c.status);
                  return (
                      <div key={c.id} style={{ padding: '20px 24px', borderBottom: i < campaigns.length - 1 ? '1px solid var(--border-color)' : 'none', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
                          <div style={{ flex: 1, minWidth: '200px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                                  <h3 style={{ fontSize: '1rem', margin: 0 }}>{c.name}</h3>
                                  <span style={{ background: s.bg, color: s.color, padding: '2px 10px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 600 }}>{c.status}</span>
                              </div>
                              <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                                  <i className="ph ph-envelope-simple"></i> {c.type} &bull; Sent to {c.sent.toLocaleString()} recipient{c.sent !== 1 ? 's' : ''}
                              </div>
                          </div>
                          <div style={{ display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
                              <div style={{ textAlign: 'right' }}>
                                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--success)' }}>{c.openRate}</div>
                                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Open Rate</div>
                              </div>
                              <div style={{ textAlign: 'right' }}>
                                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--primary)' }}>{c.clickRate || c.revenue || '—'}</div>
                                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.revenue ? 'Revenue Recovered' : 'Click Rate'}</div>
                              </div>
                              <button className="icon-btn" style={{ width: '32px', height: '32px', color: 'var(--danger)' }} onClick={() => handleDeleteCampaign(c.id)}>
                                  <i className="ph ph-trash"></i>
                              </button>
                          </div>
                      </div>
                  );
              })}
          </div>
      )}
    </div>
  );
}
