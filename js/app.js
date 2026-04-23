// Core Application Logic and Routing

// Define menu structure based on user requirements
const MENU_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ph-squares-four', description: 'Shows total sales, customers, and activity' },
    { id: 'customers', label: 'Customer Management', icon: 'ph-users', description: 'Add, update, and view customer details' },
    { id: 'products', label: 'Product Management', icon: 'ph-package', description: 'Add and manage products' },
    { id: 'sales', label: 'Sales Analysis', icon: 'ph-chart-line-up', description: 'View sales reports and trends' },
    { id: 'chatbot', label: 'AI Chatbot', icon: 'ph-chat-circle-text', description: 'Answers customer questions, Suggests products' },
    { id: 'recommendations', label: 'Recommendation System', icon: 'ph-lightbulb', description: 'Recommends products based on user data' },
    { id: 'churn', label: 'Churn Prediction', icon: 'ph-warning-circle', description: 'Finds customers who may stop buying' },
    { id: 'marketing', label: 'Marketing Automation', icon: 'ph-megaphone', description: 'Sends offers and notifications' },
    { id: 'settings', label: 'Settings', icon: 'ph-gear-six', description: 'Manage system and profile' },
];

class App {
    constructor() {
        this.isAuthenticated = false; // Mock auth state
        this.currentRoute = 'dashboard';
        this.navMenuEl = document.getElementById('nav-menu');
        this.pageTitleEl = document.getElementById('page-title');
        this.pageContentEl = document.getElementById('page-content');
        
        this.init();
    }

    init() {
        if (!this.isAuthenticated) {
            document.querySelector('.sidebar').style.display = 'none';
            document.querySelector('.top-header').style.display = 'none';
            document.querySelector('.page-container').style.padding = '0';
            this.renderLogin();
        } else {
            document.querySelector('.sidebar').style.display = 'flex';
            document.querySelector('.top-header').style.display = 'flex';
            document.querySelector('.page-container').style.padding = '32px';
            this.renderSidebar();
            this.navigate('dashboard');
        }
    }

    renderSidebar() {
        this.navMenuEl.innerHTML = '';
        MENU_ITEMS.forEach(item => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.className = `nav-item ${item.id === this.currentRoute ? 'active' : ''}`;
            a.dataset.route = item.id;
            a.innerHTML = `
                <i class="ph ${item.icon}"></i>
                <span>${item.label}</span>
            `;
            
            a.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigate(item.id);
            });
            
            li.appendChild(a);
            this.navMenuEl.appendChild(li);
        });
        
        // Add Logout at bottom
        const liLogout = document.createElement('li');
        liLogout.style.marginTop = 'auto'; // push to bottom? The list doesn't have flex-1 but that's fine
        liLogout.innerHTML = `
            <a href="#" class="nav-item" style="color: var(--danger)">
                <i class="ph ph-sign-out"></i>
                <span>Logout</span>
            </a>
        `;
        liLogout.querySelector('a').addEventListener('click', (e) => {
            e.preventDefault();
            this.isAuthenticated = false;
            this.init();
        });
        this.navMenuEl.appendChild(liLogout);
    }

    navigate(routeId) {
        this.currentRoute = routeId;
        
        // Update active class
        document.querySelectorAll('.nav-item').forEach(el => {
            el.classList.remove('active');
            if (el.dataset.route === routeId) el.classList.add('active');
        });

        const routeData = MENU_ITEMS.find(i => i.id === routeId);
        if (routeData) {
            this.pageTitleEl.textContent = routeData.label;
            this.loadPageContent(routeId);
        }
    }

    async loadPageContent(routeId) {
        // Show loading state
        this.pageContentEl.innerHTML = `
            <div class="loading-indicator">
                <i class="ph ph-spinner ph-spin"></i>
            </div>
        `;
        
        // Simulate network delay for effect
        setTimeout(() => {
            this.renderPage(routeId);
        }, 300);
    }

    renderPage(routeId) {
        // We will build distinct render methods per page
        switch (routeId) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'customers':
                this.renderCustomers();
                break;
            case 'products':
                this.renderProducts();
                break;
            case 'sales':
                this.renderSales();
                break;
            case 'chatbot':
                this.renderChatbot();
                break;
            case 'recommendations':
                this.renderRecommendations();
                break;
            case 'churn':
                this.renderChurn();
                break;
            case 'marketing':
                this.renderMarketing();
                break;
            case 'settings':
                this.renderSettings();
                break;
            default:
                this.pageContentEl.innerHTML = `
                    <div class="glass-panel fade-in">
                        <h2>${MENU_ITEMS.find(i => i.id === routeId).label} Module</h2>
                        <p style="color: var(--text-muted); margin-top: 8px;">Development in progress...</p>
                        <p style="margin-top: 16px;">This module will implement: <strong>${MENU_ITEMS.find(i => i.id === routeId).description}</strong>.</p>
                    </div>
                `;
        }
    }
    
    renderDashboard() {
        const html = `
            <div class="fade-in">
                <div class="grid-cards">
                    <div class="stat-card">
                        <div class="stat-header">
                            <span>Total Sales</span>
                            <div class="stat-icon primary"><i class="ph ph-currency-dollar"></i></div>
                        </div>
                        <div class="stat-value">$124,560</div>
                        <div class="stat-footer">
                            <span class="trend up"><i class="ph ph-trend-up"></i> +12.5%</span>
                            <span>from last month</span>
                        </div>
                    </div>
                    
                    <div class="stat-card">
                        <div class="stat-header">
                            <span>Total Customers</span>
                            <div class="stat-icon success"><i class="ph ph-users"></i></div>
                        </div>
                        <div class="stat-value">2,845</div>
                        <div class="stat-footer">
                            <span class="trend up"><i class="ph ph-trend-up"></i> +4.2%</span>
                            <span>from last month</span>
                        </div>
                    </div>
                    
                    <div class="stat-card">
                        <div class="stat-header">
                            <span>Churn Risk</span>
                            <div class="stat-icon danger"><i class="ph ph-warning-circle"></i></div>
                        </div>
                        <div class="stat-value">12.4%</div>
                        <div class="stat-footer">
                            <span class="trend down"><i class="ph ph-trend-down"></i> -1.1%</span>
                            <span>improved from last month</span>
                        </div>
                    </div>
                    
                    <div class="stat-card">
                        <div class="stat-header">
                            <span>Active Campaigns</span>
                            <div class="stat-icon warning"><i class="ph ph-megaphone"></i></div>
                        </div>
                        <div class="stat-value">4</div>
                        <div class="stat-footer">
                            <span style="color: var(--text-muted)">Running right now</span>
                        </div>
                    </div>
                </div>
                
                <div class="glass-panel" style="margin-top: 24px;">
                    <h3>Sales Activity Overview</h3>
                    <div style="height: 300px; margin-top: 24px; position: relative;">
                        <canvas id="salesChart"></canvas>
                    </div>
                </div>
            </div>
        `;
        this.pageContentEl.innerHTML = html;
        
        // Render Chart
        setTimeout(() => {
            const ctx = document.getElementById('salesChart');
            if (ctx) {
                new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
                        datasets: [{
                            label: 'Monthly Sales ($)',
                            data: [65000, 59000, 80000, 81000, 56000, 95000, 110000, 105000, 120000, 124560],
                            borderColor: '#6366f1',
                            backgroundColor: 'rgba(99, 102, 241, 0.1)',
                            borderWidth: 3,
                            tension: 0.4,
                            fill: true,
                            pointBackgroundColor: '#0f1115',
                            pointBorderColor: '#6366f1',
                            pointHoverBackgroundColor: '#6366f1',
                            pointBorderWidth: 2,
                            pointRadius: 4,
                            pointHoverRadius: 6
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: false },
                            tooltip: {
                                backgroundColor: 'rgba(26, 29, 36, 0.9)',
                                titleColor: '#f8fafc',
                                bodyColor: '#f8fafc',
                                borderColor: 'rgba(255, 255, 255, 0.08)',
                                borderWidth: 1,
                                padding: 12,
                                displayColors: false
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                grid: { color: 'rgba(255, 255, 255, 0.04)', drawBorder: false },
                                border: { display: false },
                                ticks: { color: '#64748b', callback: (value) => '$' + value / 1000 + 'k' }
                            },
                            x: {
                                grid: { display: false },
                                border: { display: false },
                                ticks: { color: '#64748b' }
                            }
                        }
                    }
                });
            }
        }, 50);
    }

    renderCustomers() {
        const html = `
            <div class="fade-in">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <div style="display: flex; gap: 12px;">
                        <input type="text" placeholder="Search customers..." style="padding: 10px 16px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-surface); color: white; width: 300px; outline: none;">
                        <select style="padding: 10px 16px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-surface); color: white; outline: none;">
                            <option>All Types</option>
                            <option>Loyal</option>
                            <option>New Segment</option>
                            <option>At Risk</option>
                        </select>
                    </div>
                    <button style="background: var(--primary); color: white; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: background 0.2s;">
                        <i class="ph ph-plus"></i> Add Customer
                    </button>
                </div>
                
                <div class="glass-panel" style="padding: 0; overflow: hidden;">
                    <table style="width: 100%; border-collapse: collapse; text-align: left;">
                        <thead style="background: rgba(255,255,255,0.02); border-bottom: 1px solid var(--border-color);">
                            <tr>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem; text-transform: uppercase;">Customer</th>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem; text-transform: uppercase;">Status</th>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem; text-transform: uppercase;">Total Spent</th>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem; text-transform: uppercase;">Last Order</th>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem; text-transform: uppercase;">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-light);">
                                <td style="padding: 16px 24px;">
                                    <div style="display: flex; align-items: center; gap: 12px;">
                                        <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--primary-light); color: var(--primary); display: flex; align-items: center; justify-content: center; font-weight: bold;">AS</div>
                                        <div>
                                            <div style="font-weight: 500;">Acme Software</div>
                                            <div style="font-size: 0.8rem; color: var(--text-muted);">contact@acme.com</div>
                                        </div>
                                    </div>
                                </td>
                                <td style="padding: 16px 24px;"><span style="background: rgba(16, 185, 129, 0.15); color: var(--success); padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 500;">Loyal</span></td>
                                <td style="padding: 16px 24px; font-weight: 500;">$14,200</td>
                                <td style="padding: 16px 24px; color: var(--text-muted);">2 days ago</td>
                                <td style="padding: 16px 24px;">
                                    <button class="icon-btn" style="width: 32px; height: 32px;"><i class="ph ph-dots-three"></i></button>
                                </td>
                            </tr>
                            <tr style="border-bottom: 1px solid var(--border-light);">
                                <td style="padding: 16px 24px;">
                                    <div style="display: flex; align-items: center; gap: 12px;">
                                        <div style="width: 40px; height: 40px; border-radius: 50%; background: rgba(14, 165, 233, 0.15); color: var(--accent); display: flex; align-items: center; justify-content: center; font-weight: bold;">GL</div>
                                        <div>
                                            <div style="font-weight: 500;">Globex Corp</div>
                                            <div style="font-size: 0.8rem; color: var(--text-muted);">info@globex.tld</div>
                                        </div>
                                    </div>
                                </td>
                                <td style="padding: 16px 24px;"><span style="background: rgba(14, 165, 233, 0.15); color: var(--accent); padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 500;">New Segment</span></td>
                                <td style="padding: 16px 24px; font-weight: 500;">$2,450</td>
                                <td style="padding: 16px 24px; color: var(--text-muted);">Today</td>
                                <td style="padding: 16px 24px;">
                                    <button class="icon-btn" style="width: 32px; height: 32px;"><i class="ph ph-dots-three"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding: 16px 24px;">
                                    <div style="display: flex; align-items: center; gap: 12px;">
                                        <div style="width: 40px; height: 40px; border-radius: 50%; background: rgba(239, 68, 68, 0.15); color: var(--danger); display: flex; align-items: center; justify-content: center; font-weight: bold;">SI</div>
                                        <div>
                                            <div style="font-weight: 500;">Soylent Inc</div>
                                            <div style="font-size: 0.8rem; color: var(--text-muted);">purchasing@soylent.co</div>
                                        </div>
                                    </div>
                                </td>
                                <td style="padding: 16px 24px;"><span style="background: rgba(239, 68, 68, 0.15); color: var(--danger); padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 500;">At Risk</span></td>
                                <td style="padding: 16px 24px; font-weight: 500;">$8,900</td>
                                <td style="padding: 16px 24px; color: var(--text-muted);">45 days ago</td>
                                <td style="padding: 16px 24px;">
                                    <button class="icon-btn" style="width: 32px; height: 32px;"><i class="ph ph-dots-three"></i></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        this.pageContentEl.innerHTML = html;
    }

    renderProducts() {
        const html = `
            <div class="fade-in">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <h2>Product Inventory</h2>
                    <button style="background: var(--primary); color: white; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 8px;">
                        <i class="ph ph-plus"></i> Add Product
                    </button>
                </div>
                
                <h3 style="margin-bottom: 16px; font-size: 1.1rem; color: var(--text-secondary);">Best Selling Items</h3>
                <div class="grid-cards" style="margin-bottom: 32px;">
                    <div class="stat-card" style="flex-direction: row; align-items: center; gap: 16px;">
                        <div style="width: 60px; height: 60px; background: rgba(99, 102, 241, 0.1); border-radius: 12px; display: flex; justify-content: center; align-items: center; color: var(--primary); font-size: 1.5rem;">
                            <i class="ph ph-headphones"></i>
                        </div>
                        <div>
                            <div style="font-weight: 600; font-size: 1.1rem;">Wireless Headphones X</div>
                            <div style="color: var(--text-muted); font-size: 0.9rem;">450 units sold &bull; $54,000</div>
                        </div>
                    </div>
                    
                    <div class="stat-card" style="flex-direction: row; align-items: center; gap: 16px;">
                        <div style="width: 60px; height: 60px; background: rgba(16, 185, 129, 0.1); border-radius: 12px; display: flex; justify-content: center; align-items: center; color: var(--success); font-size: 1.5rem;">
                            <i class="ph ph-monitor"></i>
                        </div>
                        <div>
                            <div style="font-weight: 600; font-size: 1.1rem;">Ultra HD Monitor 27"</div>
                            <div style="color: var(--text-muted); font-size: 0.9rem;">320 units sold &bull; $96,000</div>
                        </div>
                    </div>
                </div>

                <div class="glass-panel" style="padding: 0; overflow: hidden;">
                    <table style="width: 100%; border-collapse: collapse; text-align: left;">
                        <thead style="background: rgba(255,255,255,0.02); border-bottom: 1px solid var(--border-color);">
                            <tr>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem; text-transform: uppercase;">Product Name</th>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem; text-transform: uppercase;">Category</th>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem; text-transform: uppercase;">Stock</th>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem; text-transform: uppercase;">Price</th>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem; text-transform: uppercase;">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-light);">
                                <td style="padding: 16px 24px; font-weight: 500;">Wireless Headphones X</td>
                                <td style="padding: 16px 24px; color: var(--text-secondary);">Electronics</td>
                                <td style="padding: 16px 24px;"><span style="color: var(--success);">In Stock (124)</span></td>
                                <td style="padding: 16px 24px;">$120.00</td>
                                <td style="padding: 16px 24px;">
                                    <button class="icon-btn" style="width: 32px; height: 32px;"><i class="ph ph-note-pencil"></i></button>
                                </td>
                            </tr>
                            <tr style="border-bottom: 1px solid var(--border-light);">
                                <td style="padding: 16px 24px; font-weight: 500;">Ultra HD Monitor 27"</td>
                                <td style="padding: 16px 24px; color: var(--text-secondary);">Displays</td>
                                <td style="padding: 16px 24px;"><span style="color: var(--warning);">Low Stock (8)</span></td>
                                <td style="padding: 16px 24px;">$300.00</td>
                                <td style="padding: 16px 24px;">
                                    <button class="icon-btn" style="width: 32px; height: 32px;"><i class="ph ph-note-pencil"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding: 16px 24px; font-weight: 500;">Mechanical Keyboard Blue</td>
                                <td style="padding: 16px 24px; color: var(--text-secondary);">Peripherals</td>
                                <td style="padding: 16px 24px;"><span style="color: var(--danger);">Out of Stock (0)</span></td>
                                <td style="padding: 16px 24px;">$85.00</td>
                                <td style="padding: 16px 24px;">
                                    <button class="icon-btn" style="width: 32px; height: 32px;"><i class="ph ph-note-pencil"></i></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        this.pageContentEl.innerHTML = html;
    }

    renderSales() {
        const html = `
            <div class="fade-in">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <div style="display: flex; gap: 12px;">
                        <button style="background: var(--primary); color: white; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 500; cursor: pointer;">Monthly</button>
                        <button style="background: var(--bg-surface); color: var(--text-secondary); border: 1px solid var(--border-color); padding: 8px 16px; border-radius: 8px; font-weight: 500; cursor: pointer;">Yearly</button>
                        <button style="background: var(--bg-surface); color: var(--text-secondary); border: 1px solid var(--border-color); padding: 8px 16px; border-radius: 8px; font-weight: 500; cursor: pointer;">Daily</button>
                    </div>
                </div>

                <div class="glass-panel" style="margin-bottom: 24px;">
                    <h3>Sales Revenue Trend</h3>
                    <div style="height: 350px; margin-top: 24px; position: relative;">
                        <canvas id="salesAnalysisChart"></canvas>
                    </div>
                </div>
            </div>
        `;
        this.pageContentEl.innerHTML = html;

        setTimeout(() => {
            const ctx = document.getElementById('salesAnalysisChart');
            if (ctx) {
                new Chart(ctx, {
                    type: 'bar',
                    data: {
                        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
                        datasets: [{
                            label: 'Revenue ($)',
                            data: [35000, 42000, 25000, 56000, 48000, 68000, 72000, 65000, 85000, 92000],
                            backgroundColor: 'rgba(99, 102, 241, 0.8)',
                            borderRadius: 4
                        },
                        {
                            label: 'Cost ($)',
                            data: [20000, 23000, 15000, 30000, 25000, 35000, 38000, 33000, 45000, 48000],
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: 4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                labels: { color: '#94a3b8' }
                            },
                        },
                        scales: {
                            y: {
                                grid: { color: 'rgba(255, 255, 255, 0.04)' },
                                ticks: { color: '#64748b' }
                            },
                            x: {
                                grid: { display: false },
                                ticks: { color: '#64748b' }
                            }
                        }
                    }
                });
            }
        }, 50);
    }

    renderChatbot() {
        const html = `
            <div class="fade-in" style="display: flex; flex-direction: column; height: calc(100vh - 150px);">
                <div style="margin-bottom: 24px;">
                    <h2>AI Assistant</h2>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Ask questions about your sales data or get product recommendations.</p>
                </div>
                
                <div class="glass-panel" style="flex: 1; display: flex; flex-direction: column; padding: 0; overflow: hidden;">
                    <div style="flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 16px;">
                        
                        <!-- Bot Message -->
                        <div style="display: flex; gap: 12px; max-width: 80%;">
                            <div style="width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, var(--primary), var(--accent)); color: white; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                                <i class="ph ph-robot"></i>
                            </div>
                            <div style="background: rgba(255,255,255,0.05); padding: 12px 16px; border-radius: 4px 16px 16px 16px; color: var(--text-primary); font-size: 0.95rem; line-height: 1.5;">
                                Hello! I'm SalesBoost AI. I noticed a 12% drop in engagement from your "New Segment" customers this week. Would you like me to draft a re-engagement email campaign?
                            </div>
                        </div>

                        <!-- User Message -->
                        <div style="display: flex; gap: 12px; max-width: 80%; align-self: flex-end; flex-direction: row-reverse;">
                            <img src="https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover; flex-shrink: 0;">
                            <div style="background: var(--primary); color: white; padding: 12px 16px; border-radius: 16px 4px 16px 16px; font-size: 0.95rem; line-height: 1.5;">
                                Yes, please do. And can you suggest some products to highlight for them?
                            </div>
                        </div>

                        <!-- Bot Message -->
                        <div style="display: flex; gap: 12px; max-width: 80%;">
                            <div style="width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, var(--primary), var(--accent)); color: white; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                                <i class="ph ph-robot"></i>
                            </div>
                            <div style="background: rgba(255,255,255,0.05); padding: 12px 16px; border-radius: 4px 16px 16px 16px; color: var(--text-primary); font-size: 0.95rem; line-height: 1.5;">
                                <p style="margin-bottom: 8px;">Drafting campaign... Done.</p>
                                <p>Based on their browsing history, I recommend highlighting:</p>
                                <ul style="margin-left: 20px; line-height: 1.6; color: var(--accent);">
                                    <li>Smart Home Starter Kit (High affinity)</li>
                                    <li>Noise Cancelling Earbuds (Trending in their demographic)</li>
                                </ul>
                            </div>
                        </div>

                    </div>
                    
                    <!-- Chat Input -->
                    <div style="border-top: 1px solid var(--border-color); padding: 16px 24px; background: rgba(0,0,0,0.2); display: flex; gap: 12px;">
                        <button class="icon-btn" style="border: none; background: transparent;"><i class="ph ph-paperclip"></i></button>
                        <input type="text" placeholder="Type a message to SalesBoost AI..." style="flex: 1; background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: 20px; padding: 10px 20px; color: white; outline: none; font-size: 0.95rem;">
                        <button style="background: var(--primary); color: white; border: none; width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: transform 0.2s;">
                            <i class="ph ph-paper-plane-right" style="font-size: 1.2rem;"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        this.pageContentEl.innerHTML = html;
    }

    renderRecommendations() {
        const html = `
            <div class="fade-in">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <h2>AI Product Recommendations</h2>
                    <div style="display: flex; gap: 8px; align-items: center; background: rgba(99, 102, 241, 0.1); padding: 8px 16px; border-radius: 20px; color: var(--primary); font-size: 0.9rem; font-weight: 500;">
                        <i class="ph ph-magic-wand"></i> Model Confidence: 94%
                    </div>
                </div>
                
                <p style="color: var(--text-muted); margin-bottom: 32px;">Based on recent transactions and browsing patterns, the AI suggests cross-selling these products.</p>
                
                <div class="grid-cards">
                    <!-- Recommendation Card -->
                    <div class="stat-card" style="padding: 0; overflow: hidden; position: relative;">
                        <!-- Badge -->
                        <div style="position: absolute; top: 12px; right: 12px; background: var(--success); color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: bold;">HIGH CONVERSION</div>
                        
                        <div style="height: 140px; background: linear-gradient(135deg, #1e293b, #0f172a); display: flex; justify-content: center; align-items: center; font-size: 3rem; color: rgba(255,255,255,0.1);">
                            <i class="ph ph-watch"></i>
                        </div>
                        <div style="padding: 20px;">
                            <h3 style="font-size: 1.1rem; margin-bottom: 4px;">Smart Watches Gen 2</h3>
                            <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 16px;">Target: Customers who bought "Wireless Earbuds"</p>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div>
                                    <div style="font-size: 0.8rem; color: var(--text-muted);">Est. Value</div>
                                    <div style="font-weight: bold; color: var(--primary);">$12,400</div>
                                </div>
                                <button style="background: transparent; border: 1px solid var(--primary); color: var(--primary); padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 0.85rem; transition: background 0.2s;">Run Campaign</button>
                            </div>
                        </div>
                    </div>

                    <!-- Recommendation Card -->
                    <div class="stat-card" style="padding: 0; overflow: hidden; position: relative;">
                        <div style="position: absolute; top: 12px; right: 12px; background: var(--warning); color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: bold;">RISING TREND</div>
                        
                        <div style="height: 140px; background: linear-gradient(135deg, #1e293b, #0f172a); display: flex; justify-content: center; align-items: center; font-size: 3rem; color: rgba(255,255,255,0.1);">
                            <i class="ph ph-laptop"></i>
                        </div>
                        <div style="padding: 20px;">
                            <h3 style="font-size: 1.1rem; margin-bottom: 4px;">Ergonomic Laptop Stands</h3>
                            <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 16px;">Target: Office workers & Remote Employees</p>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div>
                                    <div style="font-size: 0.8rem; color: var(--text-muted);">Est. Value</div>
                                    <div style="font-weight: bold; color: var(--primary);">$4,200</div>
                                </div>
                                <button style="background: transparent; border: 1px solid var(--primary); color: var(--primary); padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 0.85rem; transition: background 0.2s;">Run Campaign</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        this.pageContentEl.innerHTML = html;
    }

    renderChurn() {
        const html = `
            <div class="fade-in">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <h2>Churn Prediction Model</h2>
                    <button style="background: var(--bg-surface); color: var(--text-primary); border: 1px solid var(--border-color); padding: 8px 16px; border-radius: 8px; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 8px;">
                        <i class="ph ph-download-simple"></i> Export List
                    </button>
                </div>

                <div class="grid-cards" style="margin-bottom: 24px; grid-template-columns: repeat(3, 1fr);">
                    <div class="stat-card" style="padding: 16px;">
                        <div style="color: var(--danger); font-size: 1.5rem; margin-bottom: 8px;"><i class="ph ph-warning"></i></div>
                        <div style="font-size: 1.5rem; font-weight: bold;">42</div>
                        <div style="color: var(--text-muted); font-size: 0.85rem;">High Risk Customers</div>
                    </div>
                    <div class="stat-card" style="padding: 16px;">
                        <div style="color: var(--warning); font-size: 1.5rem; margin-bottom: 8px;"><i class="ph ph-clock"></i></div>
                        <div style="font-size: 1.5rem; font-weight: bold;">$18,450</div>
                        <div style="color: var(--text-muted); font-size: 0.85rem;">Revenue at Risk</div>
                    </div>
                    <div class="stat-card" style="padding: 16px;">
                        <div style="color: var(--success); font-size: 1.5rem; margin-bottom: 8px;"><i class="ph ph-check-circle"></i></div>
                        <div style="font-size: 1.5rem; font-weight: bold;">12%</div>
                        <div style="color: var(--text-muted); font-size: 0.85rem;">Saved This Month</div>
                    </div>
                </div>

                <div class="glass-panel" style="padding: 0; overflow: hidden;">
                    <table style="width: 100%; border-collapse: collapse; text-align: left;">
                        <thead style="background: rgba(255,255,255,0.02); border-bottom: 1px solid var(--border-color);">
                            <tr>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem;">Customer Name</th>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem;">Last Purchase</th>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem;">Churn Risk probability</th>
                                <th style="padding: 16px 24px; color: var(--text-muted); font-weight: 500; font-size: 0.85rem;">Primary Reason</th>
                                <th style="padding: 16px 24px; text-align: right; color: var(--text-muted); font-weight: 500; font-size: 0.85rem;">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid var(--border-light);">
                                <td style="padding: 16px 24px; font-weight: 500;">TechGenius Inc.</td>
                                <td style="padding: 16px 24px; color: var(--text-secondary);">68 Days Ago</td>
                                <td style="padding: 16px 24px;">
                                    <div style="display: flex; align-items: center; gap: 8px;">
                                        <div style="flex: 1; height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
                                            <div style="width: 92%; height: 100%; background: var(--danger);"></div>
                                        </div>
                                        <span style="color: var(--danger); font-weight: bold; font-size: 0.85rem;">92%</span>
                                    </div>
                                </td>
                                <td style="padding: 16px 24px; color: var(--text-secondary); font-size: 0.85rem;">Declining session time</td>
                                <td style="padding: 16px 24px; text-align: right;">
                                    <button style="background: rgba(99, 102, 241, 0.1); color: var(--primary); border: 1px solid var(--primary-light); padding: 6px 12px; border-radius: 6px; font-size: 0.8rem; cursor: pointer; font-weight: 500;">Send Offer</button>
                                </td>
                            </tr>
                            <tr style="border-bottom: 1px solid var(--border-light);">
                                <td style="padding: 16px 24px; font-weight: 500;">Design Masters LLC</td>
                                <td style="padding: 16px 24px; color: var(--text-secondary);">45 Days Ago</td>
                                <td style="padding: 16px 24px;">
                                    <div style="display: flex; align-items: center; gap: 8px;">
                                        <div style="flex: 1; height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
                                            <div style="width: 78%; height: 100%; background: var(--warning);"></div>
                                        </div>
                                        <span style="color: var(--warning); font-weight: bold; font-size: 0.85rem;">78%</span>
                                    </div>
                                </td>
                                <td style="padding: 16px 24px; color: var(--text-secondary); font-size: 0.85rem;">Competitor pricing</td>
                                <td style="padding: 16px 24px; text-align: right;">
                                    <button style="background: rgba(99, 102, 241, 0.1); color: var(--primary); border: 1px solid var(--primary-light); padding: 6px 12px; border-radius: 6px; font-size: 0.8rem; cursor: pointer; font-weight: 500;">Send Offer</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        this.pageContentEl.innerHTML = html;
    }

    renderMarketing() {
        const html = `
            <div class="fade-in">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <h2>Marketing Automation</h2>
                    <button style="background: var(--primary); color: white; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 8px;">
                        <i class="ph ph-plus"></i> New Campaign
                    </button>
                </div>

                <div class="glass-panel" style="margin-bottom: 24px; padding: 0; overflow: hidden;">
                    <div style="padding: 20px; border-bottom: 1px solid var(--border-light); display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <h3 style="font-size: 1.1rem; margin-bottom: 4px;">Summer Clearance Target</h3>
                            <div style="color: var(--text-muted); font-size: 0.85rem;"><i class="ph ph-envelope-simple"></i> Email Campaign &bull; Sent to 1,240 users</div>
                        </div>
                        <div style="display: flex; gap: 24px; text-align: right;">
                            <div>
                                <div style="font-size: 1.1rem; font-weight: bold; color: var(--success);">42.5%</div>
                                <div style="font-size: 0.75rem; color: var(--text-muted);">Open Rate</div>
                            </div>
                            <div>
                                <div style="font-size: 1.1rem; font-weight: bold; color: var(--primary);">12.1%</div>
                                <div style="font-size: 0.75rem; color: var(--text-muted);">Click Rate</div>
                            </div>
                        </div>
                        <button class="icon-btn"><i class="ph ph-dots-three"></i></button>
                    </div>

                    <div style="padding: 20px; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <h3 style="font-size: 1.1rem; margin-bottom: 4px;">Win-Back Flow (At Risk)</h3>
                            <div style="color: var(--text-muted); font-size: 0.85rem;"><i class="ph ph-lightning"></i> Automated Trigger &bull; Active</div>
                        </div>
                        <div style="display: flex; gap: 24px; text-align: right;">
                            <div>
                                <div style="font-size: 1.1rem; font-weight: bold; color: var(--success);">58.0%</div>
                                <div style="font-size: 0.75rem; color: var(--text-muted);">Open Rate</div>
                            </div>
                            <div>
                                <div style="font-size: 1.1rem; font-weight: bold; color: var(--warning);">$4,200</div>
                                <div style="font-size: 0.75rem; color: var(--text-muted);">Revenue Recovered</div>
                            </div>
                        </div>
                        <button class="icon-btn"><i class="ph ph-dots-three"></i></button>
                    </div>
                </div>
            </div>
        `;
        this.pageContentEl.innerHTML = html;
    }

    renderSettings() {
        const html = `
            <div class="fade-in">
                <div style="margin-bottom: 24px;">
                    <h2>System Settings</h2>
                </div>

                <div class="glass-panel" style="margin-bottom: 24px; display: flex; flex-direction: column; gap: 20px;">
                    <div>
                        <h3 style="font-size: 1.1rem; margin-bottom: 8px;">Profile Information</h3>
                        <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 16px;">Update your account details and profile photo.</p>
                        <div style="display: flex; gap: 16px;">
                            <input type="text" value="Admin User" style="background: var(--bg-base); border: 1px solid var(--border-color); color: white; padding: 10px 16px; border-radius: 8px; flex: 1; outline: none;">
                            <input type="email" value="admin@salesboost.ai" style="background: var(--bg-base); border: 1px solid var(--border-color); color: white; padding: 10px 16px; border-radius: 8px; flex: 1; outline: none;">
                        </div>
                    </div>

                    <hr style="border: 0; height: 1px; background: var(--border-light); margin: 8px 0;">

                    <div>
                        <h3 style="font-size: 1.1rem; margin-bottom: 8px;">AI Preferences</h3>
                        <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 16px;">Adjust how the AI accesses data and generates recommendations.</p>
                        
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; padding: 12px; background: rgba(255,255,255,0.02); border-radius: 8px;">
                            <div>
                                <div style="font-weight: 500;">Auto-generate Weekly Reports</div>
                                <div style="font-size: 0.8rem; color: var(--text-muted);">AI will automatically analyze sales every Monday</div>
                            </div>
                            <div style="width: 44px; height: 24px; background: var(--primary); border-radius: 12px; position: relative; cursor: pointer;">
                                <div style="width: 20px; height: 20px; background: white; border-radius: 50%; position: absolute; top: 2px; right: 2px;"></div>
                            </div>
                        </div>

                        <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px; background: rgba(255,255,255,0.02); border-radius: 8px;">
                            <div>
                                <div style="font-weight: 500;">Enable Predictive Churn Actions</div>
                                <div style="font-size: 0.8rem; color: var(--text-muted);">Allow AI to draft marketing emails for at-risk users automatically</div>
                            </div>
                            <div style="width: 44px; height: 24px; background: var(--bg-base); border: 1px solid var(--border-color); border-radius: 12px; position: relative; cursor: pointer;">
                                <div style="width: 18px; height: 18px; background: var(--text-muted); border-radius: 50%; position: absolute; top: 2px; left: 2px;"></div>
                            </div>
                        </div>
                    </div>

                    <div style="margin-top: 16px;">
                        <button style="background: var(--primary); color: white; border: none; padding: 10px 24px; border-radius: 8px; font-weight: 500; cursor: pointer;">Save Changes</button>
                    </div>
                </div>
            </div>
        `;
        this.pageContentEl.innerHTML = html;
    }

    renderLogin() {
        const html = `
            <div style="display: flex; height: 100vh; width: 100vw; background: var(--bg-base); align-items: center; justify-content: center;">
                <div class="glass-panel fade-in" style="width: 400px; padding: 40px; text-align: center;">
                    <div style="display: flex; align-items: center; justify-content: center; gap: 12px; font-family: var(--font-heading); font-size: 1.5rem; font-weight: 700; margin-bottom: 32px;">
                        <i class="ph ph-trend-up" style="color: var(--primary); font-size: 2rem;"></i>
                        <span>SalesBoost <span class="ai-badge">AI</span></span>
                    </div>
                    
                    <h2 style="font-size: 1.25rem; margin-bottom: 8px;">Welcome Back</h2>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 32px;">Sign in to your dashboard to boost your sales.</p>
                    
                    <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 32px;">
                        <input type="email" placeholder="Email address" style="background: rgba(0,0,0,0.2); border: 1px solid var(--border-color); color: white; padding: 12px 16px; border-radius: 8px; outline: none; width: 100%;" value="admin@salesboost.ai">
                        <input type="password" placeholder="Password" style="background: rgba(0,0,0,0.2); border: 1px solid var(--border-color); color: white; padding: 12px 16px; border-radius: 8px; outline: none; width: 100%;" value="password123">
                    </div>
                    
                    <button id="login-btn" style="background: var(--primary); color: white; border: none; padding: 12px; border-radius: 8px; font-weight: 600; font-size: 1rem; width: 100%; cursor: pointer; transition: background 0.2s;">
                        Sign In
                    </button>
                    
                    <p style="margin-top: 24px; color: var(--text-muted); font-size: 0.85rem;">Since this is a demo, just click "Sign In" to proceed.</p>
                </div>
            </div>
        `;
        this.pageContentEl.innerHTML = html;

        setTimeout(() => {
            document.getElementById('login-btn').addEventListener('click', () => {
                this.isAuthenticated = true;
                this.init();
            });
        }, 50);
    }
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    window.salesBoostApp = new App();
});
