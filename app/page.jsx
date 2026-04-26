"use client"
import React, { useState, useEffect } from 'react';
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
  const [stats, setStats] = useState({
    totalSales: 124560,
    totalCustomers: 2845,
    churnRisk: "12.4",
    activeCampaigns: 4,
    monthlySales: [65000, 59000, 80000, 81000, 56000, 95000, 110000, 105000, 120000, 124560]
  });

  useEffect(() => {
    // Poll the API every 3 seconds to create a real-time live dashboard effect
    const fetchLiveStats = async () => {
      try {
        const response = await fetch('/api/live-sales');
        if (response.ok) {
          const liveData = await response.json();
          setStats(liveData);
        }
      } catch (error) {
        console.error('Failed to fetch live stats', error);
      }
    };

    fetchLiveStats(); // initial fetch
    const intervalId = setInterval(fetchLiveStats, 3000);

    return () => clearInterval(intervalId);
  }, []);

  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    datasets: [{
      label: 'Monthly Sales ($)',
      data: stats.monthlySales,
      borderColor: '#34d399', // Switched to a vibrant "live" green
      backgroundColor: 'rgba(52, 211, 153, 0.15)',
      borderWidth: 3,
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#0f1115',
      pointBorderColor: '#34d399',
      pointHoverBackgroundColor: '#34d399',
      pointBorderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 500 // Slower animation duration for smoother live transitions
    },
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
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
         <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#34d399', boxShadow: '0 0 10px #34d399', animation: 'pulse 2s infinite' }}></div>
         <span style={{ color: '#34d399', fontWeight: 'bold', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Live Connection</span>
      </div>

      <div className="grid-cards">
        <div className="stat-card">
          <div className="stat-header">
            <span>Total Sales</span>
            <div className="stat-icon primary"><i className="ph ph-currency-dollar"></i></div>
          </div>
          <div className="stat-value" style={{ transition: 'all 0.5s ease' }}>${stats.totalSales.toLocaleString()}</div>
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
          <div className="stat-value" style={{ transition: 'all 0.5s ease' }}>{stats.totalCustomers.toLocaleString()}</div>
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
          <div className="stat-value" style={{ transition: 'all 0.5s ease' }}>{stats.churnRisk}%</div>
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
          <div className="stat-value">{stats.activeCampaigns}</div>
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
