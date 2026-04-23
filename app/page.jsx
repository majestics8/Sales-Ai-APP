"use client"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function Dashboard() {
  const data = {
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
  };

  const options = {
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
  };

  return (
    <div className="fade-in">
      <div className="grid-cards">
        <div className="stat-card">
          <div className="stat-header">
            <span>Total Sales</span>
            <div className="stat-icon primary"><i className="ph ph-currency-dollar"></i></div>
          </div>
          <div className="stat-value">$124,560</div>
          <div className="stat-footer">
            <span className="trend up"><i className="ph ph-trend-up"></i> +12.5%</span>
            <span>from last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Total Customers</span>
            <div className="stat-icon success"><i className="ph ph-users"></i></div>
          </div>
          <div className="stat-value">2,845</div>
          <div className="stat-footer">
            <span className="trend up"><i className="ph ph-trend-up"></i> +4.2%</span>
            <span>from last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Churn Risk</span>
            <div className="stat-icon danger"><i className="ph ph-warning-circle"></i></div>
          </div>
          <div className="stat-value">12.4%</div>
          <div className="stat-footer">
            <span className="trend down"><i className="ph ph-trend-down"></i> -1.1%</span>
            <span>improved from last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Active Campaigns</span>
            <div className="stat-icon warning"><i className="ph ph-megaphone"></i></div>
          </div>
          <div className="stat-value">4</div>
          <div className="stat-footer">
            <span style={{ color: 'var(--text-muted)' }}>Running right now</span>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ marginTop: '24px' }}>
        <h3>Sales Activity Overview</h3>
        <div style={{ height: '300px', marginTop: '24px', position: 'relative' }}>
          <Line data={data} options={options} />
        </div>
      </div>
    </div>
  );
}
