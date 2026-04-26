"use client"
import React, { useState, useEffect } from 'react';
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
  const [chartData, setChartData] = useState(null);
  const [metrics, setMetrics] = useState({ totalRev: 0, totalStock: 0, categories: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
      const fetchData = async () => {
          try {
              setIsLoading(true);
              const res = await fetch('https://dummyjson.com/products?limit=100');
              const data = await res.json();
              const products = data.products;

              // Aggregate product data by category to build realistic sales charts
              const categoryMap = {};
              let totalRev = 0;
              let totalStock = 0;

              products.forEach(p => {
                  if(!categoryMap[p.category]) {
                      categoryMap[p.category] = { revenue: 0, cost: 0 };
                  }
                  // Estimate potential revenue based on current stock vs retail price
                  const rev = p.price * p.stock;
                  // Estimate a simulated wholesale cost (approx 60% of retail)
                  const cost = rev * 0.6; 
                  
                  categoryMap[p.category].revenue += rev;
                  categoryMap[p.category].cost += cost;
                  
                  totalRev += rev;
                  totalStock += p.stock;
              });

              // Extract top 8 categories for visual chart clarity
              const sortedCategories = Object.entries(categoryMap)
                  .sort((a, b) => b[1].revenue - a[1].revenue)
                  .slice(0, 8);

              const labels = sortedCategories.map(c => c[0].charAt(0).toUpperCase() + c[0].slice(1));
              const revenueData = sortedCategories.map(v => v[1].revenue);
              const costData = sortedCategories.map(v => v[1].cost);

              setChartData({
                  labels,
                  datasets: [
                      {
                          label: 'Potential Revenue ($)',
                          data: revenueData,
                          backgroundColor: 'rgba(99, 102, 241, 0.8)',
                          borderRadius: 4
                      },
                      {
                          label: 'Inventory Cost ($)',
                          data: costData,
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                          borderRadius: 4
                      }
                  ]
              });

              setMetrics({ totalRev, totalStock, categories: Object.keys(categoryMap).length });
          } catch(error) {
              console.error("Error fetching analysis data:", error);
          } finally {
              setIsLoading(false);
          }
      };

      fetchData();
  }, []);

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
        ticks: { color: '#64748b', callback: (value) => '$' + (value >= 1000 ? (value / 1000) + 'k' : value) }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#64748b' }
      }
    }
  };

  return (
    <div className="fade-in">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', gap: '16px' }}>
            <h2>Sales & Inventory Analysis</h2>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {isLoading && (
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', border: '2px solid var(--primary)', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }}></div>
                        Analyzing Live API Data...
                    </div>
                )}
            </div>
        </div>

        {/* Dynamic Metric Cards */}
        <div className="grid-cards" style={{ marginBottom: '24px' }}>
            <div className="stat-card">
              <div className="stat-header">
                <span>Total Potential Revenue</span>
                <div className="stat-icon primary"><i className="ph ph-trend-up"></i></div>
              </div>
              <div className="stat-value" style={{ fontSize: '1.8rem' }}>
                  {isLoading ? '...' : `$${metrics.totalRev.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              </div>
              <div className="stat-footer">
                <span className="trend up">Based on current stock capacity</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span>Active Inventory Items</span>
                <div className="stat-icon success"><i className="ph ph-package"></i></div>
              </div>
              <div className="stat-value" style={{ fontSize: '1.8rem' }}>
                  {isLoading ? '...' : metrics.totalStock.toLocaleString()}
              </div>
              <div className="stat-footer">
                <span>Total physical units on hand</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span>Market Segments</span>
                <div className="stat-icon warning"><i className="ph ph-chart-pie-slice"></i></div>
              </div>
              <div className="stat-value" style={{ fontSize: '1.8rem' }}>
                  {isLoading ? '...' : metrics.categories}
              </div>
              <div className="stat-footer">
                <span style={{ color: 'var(--text-muted)' }}>Diverse product categories tracked</span>
              </div>
            </div>
        </div>

        <div className="glass-panel" style={{ marginBottom: '24px' }}>
            <h3>Market Value by Category</h3>
            <div style={{ height: '350px', marginTop: '24px', position: 'relative' }}>
                {!isLoading && chartData ? (
                    <Bar data={chartData} options={options} />
                ) : (
                    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                        Building Charts...
                    </div>
                )}
            </div>
        </div>
    </div>
  );
}
