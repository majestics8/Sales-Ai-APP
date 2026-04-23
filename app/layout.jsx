"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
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
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    // Auth wrap is simplistic for demonstration
    const [isAuthenticated, setIsAuthenticated] = useState(true); // default true for demo

    if (!isAuthenticated) {
        return (
            <html lang="en">
                <head>
                    <script src="https://unpkg.com/@phosphor-icons/web" defer></script>
                    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet" />
                </head>
                <body>
                    <div style={{ display: 'flex', height: '100vh', width: '100vw', background: 'var(--bg-base)', alignItems: 'center', justifyContent: 'center' }}>
                        <div className="glass-panel fade-in" style={{ width: '400px', padding: '40px', textAlign: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '32px' }}>
                                <i className="ph ph-trend-up" style={{ color: 'var(--primary)', fontSize: '2rem' }}></i>
                                <span>SalesBoost <span className="ai-badge">AI</span></span>
                            </div>
                            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Welcome Back</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '32px' }}>Sign in to your dashboard to boost your sales.</p>
                            <button onClick={() => setIsAuthenticated(true)} className="btn-primary" style={{ width: '100%', padding: '12px', fontSize: '1rem' }}>
                                Sign In
                            </button>
                        </div>
                    </div>
                </body>
            </html>
        );
    }

    const currentTitle = MENU_ITEMS.find(i => i.id === pathname)?.label || 'Dashboard';

    return (
        <html lang="en">
            <head>
                <script src="https://unpkg.com/@phosphor-icons/web" defer></script>
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet" />
                <title>SalesBoost AI - Next.js</title>
            </head>
            <body>
                <div className="app-container">
                    {/* Mobile Overlay */}
                    {sidebarOpen && (
                        <div 
                            style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 40 }}
                            onClick={() => setSidebarOpen(false)}
                        />
                    )}

                    {/* Sidebar */}
                    <aside className={\`sidebar \${sidebarOpen ? 'open' : ''}\`}>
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
                                            className={\`nav-item \${pathname === item.id ? 'active' : ''}\`}
                                            onClick={() => setSidebarOpen(false)}
                                        >
                                            <i className={\`ph \${item.icon}\`}></i>
                                            <span>{item.label}</span>
                                        </Link>
                                    </li>
                                ))}
                                <li style={{ marginTop: '24px' }}>
                                    <button 
                                        className="nav-item" 
                                        style={{ color: 'var(--danger)', width: '100%', background: 'transparent', border: 'none', padding: '12px 16px', textAlign: 'left', fontFamily: 'inherit', fontSize: '1rem', cursor: 'pointer' }}
                                        onClick={() => setIsAuthenticated(false)}
                                    >
                                        <i className="ph ph-sign-out"></i>
                                        <span>Logout</span>
                                    </button>
                                </li>
                            </ul>
                        </nav>
                        <div className="sidebar-footer">
                            <div className="user-profile">
                                <img src="https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff" alt="User Profile" className="avatar" />
                                <div className="user-info">
                                    <span className="user-name">Admin User</span>
                                    <span className="user-role">Manager</span>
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
                                <button className="icon-btn">
                                    <i className="ph ph-bell"></i>
                                    <span className="badge">3</span>
                                </button>
                                <button className="icon-btn">
                                    <i className="ph ph-gear"></i>
                                </button>
                            </div>
                        </header>

                        <div className="page-container">
                            {children}
                        </div>
                    </main>
                </div>
            </body>
        </html>
    );
}
