"use client"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function Sales() {
  const data = {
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
  };

  const options = {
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
  };

  return (
    <div className="fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn-primary" style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.9rem' }}>Monthly</button>
                <button style={{ background: 'var(--bg-surface)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)', padding: '8px 16px', borderRadius: '8px', fontWeight: 500, cursor: 'pointer' }}>Yearly</button>
                <button style={{ background: 'var(--bg-surface)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)', padding: '8px 16px', borderRadius: '8px', fontWeight: 500, cursor: 'pointer' }}>Daily</button>
            </div>
        </div>

        <div className="glass-panel" style={{ marginBottom: '24px' }}>
            <h3>Sales Revenue Trend</h3>
            <div style={{ height: '350px', marginTop: '24px', position: 'relative' }}>
                <Bar data={data} options={options} />
            </div>
        </div>
    </div>
  );
}
