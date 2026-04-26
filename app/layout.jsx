"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";
import './globals.css';

const MENU_ITEMS = [
    { id: '/', label: 'Dashboard', icon: 'ph-squares-four' },
    { id: '/customers', label: 'Customer Management', icon: 'ph-users' },
    { id: '/products', label: 'Product Management', icon: 'ph-package' },
    { id: '/sales', label: 'Sales Analysis', icon: 'ph-chart-line-up' },
    { id: '/chatbot', label: 'AI Chatbot', icon: 'ph-chat-circle-text' },
    { id: '/recommendations', label: 'Recommendation System', icon: 'ph-lightbulb' },
    { id: '/churn', label: 'Churn Prediction', icon: 'ph-warning-circle' },
    { id: '/marketing', label: 'Marketing Automation', icon: 'ph-megaphone' },
    { id: '/settings', label: 'Settings', icon: 'ph-gear-six' },
];

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <script src="https://unpkg.com/@phosphor-icons/web" defer></script>
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet" />
                <title>SalesBoost AI - Next.js</title>
            </head>
            <body>
                <SessionProvider>
                    <AppContent>{children}</AppContent>
                </SessionProvider>
            </body>
        </html>
    );
}

function AppContent({ children }) {
    const { data: session, status } = useSession();
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    // Notifications State
    const [notifications, setNotifications] = useState([
        { id: 1, msg: "Welcome to SalesBoost AI!", time: "Just now" }
    ]);
    const [showNotifications, setShowNotifications] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleNewNotification = (e) => {
            const newNotif = { id: Date.now(), msg: e.detail, time: 'Just now' };
            setNotifications(prev => [newNotif, ...prev]);
        };
        window.addEventListener('new_event', handleNewNotification);

        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
             window.removeEventListener('new_event', handleNewNotification);
             document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    if (status === "loading") {
        return (
            <div style={{ display: 'flex', height: '100vh', width: '100vw', background: 'var(--bg-base)', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ color: 'var(--text-muted)' }}>Loading authentication state...</div>
            </div>
        );
    }

    if (!session) {
        return (
            <div style={{ display: 'flex', height: '100vh', width: '100vw', background: 'var(--bg-base)', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>
                <div className="glass-panel fade-in" style={{ width: '400px', padding: '40px', textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '32px' }}>
                        <i className="ph ph-trend-up" style={{ color: 'var(--primary)', fontSize: '2rem' }}></i>
                        <span>SalesBoost <span className="ai-badge">AI</span></span>
                    </div>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Welcome Back</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '32px' }}>Sign in to access your dashboard.</p>
                    <button onClick={() => signIn('github')} className="btn-primary" style={{ width: '100%', padding: '12px', fontSize: '1rem', background: '#24292e', color: 'white' }}>
                        <i className="ph ph-github-logo" style={{ fontSize: '1.2rem', marginRight: '8px' }}></i> Sign in with GitHub
                    </button>
                </div>
            </div>
        );
    }

    const currentTitle = MENU_ITEMS.find(i => i.id === pathname)?.label || 'Dashboard';

    return (
        <div className="app-container">
            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div 
                    style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 40 }}
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <div className="logo">
                        <i className="ph ph-trend-up logo-icon"></i>
                        <span className="logo-text">SalesBoost <span className="ai-badge">AI</span></span>
                    </div>
                    <button className="mobile-menu-btn" onClick={() => setSidebarOpen(false)}>
                        <i className="ph ph-x"></i>
                    </button>
                </div>
                <nav className="sidebar-nav">
                    <ul>
                        {MENU_ITEMS.map(item => (
                            <li key={item.id}>
                                <Link 
                                    href={item.id} 
                                    className={`nav-item ${pathname === item.id ? 'active' : ''}`}
                                    onClick={() => setSidebarOpen(false)}
                                >
                                    <i className={`ph ${item.icon}`}></i>
                                    <span>{item.label}</span>
                                </Link>
                            </li>
                        ))}
                        <li style={{ marginTop: '24px' }}>
                            <button 
                                className="nav-item" 
                                style={{ color: 'var(--danger)', width: '100%', background: 'transparent', border: 'none', padding: '12px 16px', textAlign: 'left', fontFamily: 'inherit', fontSize: '1rem', cursor: 'pointer' }}
                                onClick={() => signOut()}
                            >
                                <i className="ph ph-sign-out"></i>
                                <span>Logout</span>
                            </button>
                        </li>
                    </ul>
                </nav>
                <div className="sidebar-footer">
                    <div className="user-profile" style={{ overflow: 'hidden' }}>
                        <img src={session.user.image || "https://ui-avatars.com/api/?name=User&background=6366f1&color=fff"} alt="Profile" className="avatar" />
                        <div className="user-info">
                            <span className="user-name" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '140px' }}>{session.user.name || "User"}</span>
                            <span className="user-role" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '140px' }} title={session.user.email}>{session.user.email || ""}</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                <header className="top-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>
                            <i className="ph ph-list"></i>
                        </button>
                        <h1>{currentTitle}</h1>
                    </div>
                    <div className="top-controls">
                        <div style={{ position: 'relative' }} ref={dropdownRef}>
                            <button className="icon-btn" onClick={() => setShowNotifications(!showNotifications)}>
                                <i className="ph ph-bell"></i>
                                {notifications.length > 0 && <span className="badge">{notifications.length}</span>}
                            </button>

                            {/* Notifications Dropdown */}
                            {showNotifications && (
                                <div className="fade-in" style={{ position: 'absolute', top: '48px', right: '0', width: '320px', background: 'var(--panel-bg)', border: '1px solid var(--border-color)', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.5)', zIndex: 100, overflow: 'hidden' }}>
                                    <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <h4 style={{ margin: 0 }}>Notifications</h4>
                                        {notifications.length > 0 && (
                                            <span style={{ fontSize: '0.8rem', color: 'var(--primary)', cursor: 'pointer' }} onClick={() => setNotifications([])}>Clear all</span>
                                        )}
                                    </div>
                                    <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                        {notifications.length === 0 ? (
                                            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>No new notifications</div>
                                        ) : (
                                            notifications.map(notif => (
                                                <div key={notif.id} style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '4px' }}>{notif.msg}</div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{notif.time}</div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link href="/settings" className="icon-btn">
                            <i className="ph ph-gear"></i>
                        </Link>
                    </div>
                </header>

                <div className="page-container">
                    {children}
                </div>
            </main>
        </div>
    );
}
