"use client"
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [segmentFilter, setSegmentFilter] = useState('All Types');

  // Modal state
  const [modalType, setModalType] = useState(null); // 'add' | 'delete'
  const [activeCustomer, setActiveCustomer] = useState(null);

  // Add-form fields
  const [inputName, setInputName] = useState('');
  const [inputEmail, setInputEmail] = useState('');
  const [inputAge, setInputAge] = useState('');
  const [inputSpent, setInputSpent] = useState('');
  const [inputSegment, setInputSegment] = useState('New Segment');

  // Email API States
  const [toast, setToast] = useState(null);
  const [emailForm, setEmailForm] = useState({ subject: '', body: '' });
  const [sending, setSending] = useState(false);

  const showToast = (msg, type = 'success') => {
      setToast({ msg, type });
      setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    setMounted(true);
    const fetchCustomers = async () => {
      try {
        const response = await fetch('https://dummyjson.com/users?limit=15');
        const data = await response.json();
        setCustomers(data.users);
      } catch (error) {
        console.error("Failed to fetch customers:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCustomers();
  }, []);

  // ── Segment helper ───────────────────────────────────────────────────────────
  const getSegment = (user) => {
    if (user.age > 40) return 'Loyal';
    if (user.age < 25) return 'At Risk';
    return 'New Segment';
  };

  // ── Filtered list ────────────────────────────────────────────────────────────
  const filteredCustomers = customers.filter(user => {
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
    const matchesSearch =
      searchTerm === '' ||
      fullName.includes(searchTerm.toLowerCase()) ||
      (user.email && user.email.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSegment =
      segmentFilter === 'All Types' || getSegment(user) === segmentFilter;
    return matchesSearch && matchesSegment;
  });

  // ── Modal helpers ────────────────────────────────────────────────────────────
  const openAddModal = () => {
    setInputName('');
    setInputEmail('');
    setInputAge('');
    setInputSpent('');
    setInputSegment('New Segment');
    setModalType('add');
  };

  const openDeleteModal = (customer) => {
    setActiveCustomer(customer);
    setModalType('delete');
  };

  const openEmailModal = (customer) => {
      setActiveCustomer(customer);
      setEmailForm({ subject: '', body: '' });
      setModalType('email');
  };

  const closeModal = () => {
    setModalType(null);
    setActiveCustomer(null);
  };

  const handleConfirmAction = () => {
    if (modalType === 'add') {
      if (!inputName.trim()) return;
      const firstName = inputName.split(' ')[0] || inputName;
      const lastName = inputName.split(' ').slice(1).join(' ') || '';
      const email = inputEmail.trim() || `${firstName.toLowerCase()}${lastName.toLowerCase()}@example.com`;
      // Map segment choice to an age that produces the right segment via getSegment()
      const age = inputSegment === 'Loyal' ? 45 : inputSegment === 'At Risk' ? 20 : 30;
      const newCustomer = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        age,
        customSpent: parseFloat(inputSpent) || null,
        image: `https://ui-avatars.com/api/?name=${encodeURIComponent(inputName)}&background=random`,
      };
      setCustomers([newCustomer, ...customers]);
    } else if (modalType === 'delete' && activeCustomer) {
      setCustomers(customers.filter(c => c.id !== activeCustomer.id));
    }
    closeModal();
  };

  const handleSendEmail = async (e) => {
      e.preventDefault();
      setSending(true);
      try {
          const res = await fetch('/api/send-email', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  to_name: `${activeCustomer.firstName} ${activeCustomer.lastName}`,
                  to_email: activeCustomer.email,
                  subject: emailForm.subject,
                  message: emailForm.body,
                  campaign_name: 'Direct CRM Email',
              }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Unknown error');

          closeModal();
          showToast(`Direct message sent to ${activeCustomer.firstName} successfully! ✓`);
          window.dispatchEvent(new CustomEvent('new_event', { detail: `Sent a direct CRM email to ${activeCustomer.email}` }));
      } catch (error) {
          showToast(`Failed to send: ${error.message}`, 'error');
      } finally {
          setSending(false);
      }
  };

  // ── Shared modal styles (identical to products page) ─────────────────────────
  const modalOverlayStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 99999,
  };
  const modalBoxStyle = {
    backgroundColor: 'var(--panel-bg)', border: '1px solid var(--border-color)',
    borderRadius: '16px', padding: '24px', width: '100%', maxWidth: '420px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
  };
  const inputStyle = {
    width: '100%', padding: '12px', marginTop: '8px', marginBottom: '16px',
    backgroundColor: 'var(--input-bg)', border: '1px solid var(--border-color)',
    borderRadius: '8px', color: 'var(--text-primary)', outline: 'none', boxSizing: 'border-box',
  };

  const modalContent = modalType && (
    <div style={modalOverlayStyle} onClick={closeModal}>
      <div style={modalBoxStyle} className="fade-in" onClick={e => e.stopPropagation()}>
        <h3 style={{ marginBottom: '16px', marginTop: 0 }}>
          {modalType === 'add' ? 'Add New Customer' : 'Remove Customer'}
        </h3>

        {modalType === 'add' && (
          <>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Full Name *</label>
            <input
              type="text"
              placeholder="e.g. Jane Doe"
              value={inputName}
              onChange={e => setInputName(e.target.value)}
              style={inputStyle}
              autoFocus
            />

            <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email Address</label>
            <input
              type="email"
              placeholder="jane@example.com"
              value={inputEmail}
              onChange={e => setInputEmail(e.target.value)}
              style={inputStyle}
            />

            <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Total Spent ($)</label>
            <input
              type="number"
              placeholder="e.g. 1500.00"
              value={inputSpent}
              onChange={e => setInputSpent(e.target.value)}
              style={inputStyle}
              min={0}
            />

            <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Segment Analysis</label>
            <select
              value={inputSegment}
              onChange={e => setInputSegment(e.target.value)}
              style={{
                ...inputStyle,
                marginBottom: '16px',
                backgroundColor: '#1e293b',
                color: 'var(--text-primary)',
              }}
            >
              <option value="New Segment" style={{ background: '#1e293b', color: '#fff' }}>New Segment</option>
              <option value="Loyal" style={{ background: '#1e293b', color: '#fff' }}>Loyal</option>
              <option value="At Risk" style={{ background: '#1e293b', color: '#fff' }}>At Risk</option>
            </select>
          </>
        )}

        {modalType === 'email' && (
          <form id="customerEmailForm" onSubmit={handleSendEmail}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '16px' }}>Sending an email directly to <strong>{activeCustomer?.email}</strong></p>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email Subject</label>
            <input type="text" placeholder="Checking in!" value={emailForm.subject} onChange={(e) => setEmailForm({ ...emailForm, subject: e.target.value })} required style={inputStyle} />
            <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Message Body</label>
            <textarea rows={5} placeholder="Write your email message..." value={emailForm.body} onChange={(e) => setEmailForm({ ...emailForm, body: e.target.value })} required style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }} />
          </form>
        )}

        {modalType === 'delete' && (
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Are you sure you want to remove{' '}
            <strong>{activeCustomer?.firstName} {activeCustomer?.lastName}</strong> from the CRM? This action cannot be undone.
          </p>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
          <button
            onClick={closeModal}
            style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}
          >
            Cancel
          </button>
          
          {modalType === 'email' ? (
              <button disabled={sending} form="customerEmailForm" type="submit" className="btn-primary" style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', color: '#fff', cursor: 'pointer', fontWeight: 600 }}>
                  {sending ? 'Sending...' : 'Send Email'}
              </button>
          ) : (
              <button onClick={handleConfirmAction} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: modalType === 'delete' ? 'var(--danger)' : 'var(--primary)', color: '#fff', cursor: 'pointer', fontWeight: 600 }}>
                {modalType === 'delete' ? 'Remove' : 'Add Customer'}
              </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="fade-in">
      {/* Toast Notification */}
      {toast && (
          <div className="fade-in" style={{ position: 'fixed', top: '24px', left: '50%', transform: 'translateX(-50%)', zIndex: 99999, background: toast.type === 'error' ? 'var(--danger)' : 'var(--success)', color: 'white', padding: '14px 24px', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.4)', fontWeight: 500, minWidth: '300px', textAlign: 'center' }}>
              {toast.msg}
          </div>
      )}
      
      {mounted && modalContent && createPortal(modalContent, document.body)}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', width: '100%', maxWidth: '500px' }}>
          <input
            type="text"
            placeholder="Search customers..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ flex: '1', minWidth: '150px', padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-surface)', color: 'white', outline: 'none' }}
          />
          <select
            value={segmentFilter}
            onChange={e => setSegmentFilter(e.target.value)}
            style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-surface)', color: 'white', outline: 'none' }}
          >
            <option>All Types</option>
            <option>Loyal</option>
            <option>New Segment</option>
            <option>At Risk</option>
          </select>
        </div>
        <button className="btn-primary" onClick={openAddModal}>
          <i className="ph ph-plus"></i> Add Customer
        </button>
      </div>

      <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Segment Analysis</th>
                <th>Total Spent</th>
                <th>Recent Activity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>Loading CRM database...</td></tr>
              ) : filteredCustomers.length === 0 ? (
                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>No customers match your search.</td></tr>
              ) : (
                filteredCustomers.map(user => {
                  const segmentLabel = getSegment(user);
                  const segmentStyle =
                    segmentLabel === 'Loyal'
                      ? { color: 'var(--success)', bg: 'rgba(16, 185, 129, 0.15)' }
                      : segmentLabel === 'At Risk'
                      ? { color: 'var(--danger)', bg: 'rgba(239, 68, 68, 0.15)' }
                      : { color: 'var(--accent)', bg: 'rgba(14, 165, 233, 0.15)' };

                  const spent = user.customSpent != null ? user.customSpent : user.id * 432.50;

                  return (
                    <tr key={user.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <img
                            src={user.image}
                            style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', backgroundColor: 'var(--bg-surface)', objectFit: 'cover' }}
                            alt="Avatar"
                          />
                          <div>
                            <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{user.firstName} {user.lastName}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span style={{ background: segmentStyle.bg, color: segmentStyle.color, padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 500 }}>
                          {segmentLabel}
                        </span>
                      </td>
                      <td style={{ fontWeight: 500 }}>${spent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                      <td style={{ color: 'var(--text-muted)' }}>{user.age % 14 + 1} days ago</td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            className="icon-btn"
                            style={{ width: '32px', height: '32px', color: 'var(--primary)' }}
                            onClick={() => openEmailModal(user)}
                          >
                            <i className="ph ph-envelope-simple"></i>
                          </button>
                          <button
                            className="icon-btn"
                            style={{ width: '32px', height: '32px', color: 'var(--danger)' }}
                            onClick={() => openDeleteModal(user)}
                          >
                            <i className="ph ph-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
