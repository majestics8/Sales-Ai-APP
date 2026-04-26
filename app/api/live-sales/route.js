export const dynamic = 'force-dynamic';

export async function GET() {
  // Use a predictable timer logic to ensure numbers scale naturally over time
  // This simulates a live, ever-growing e-commerce sales database.
  const timeSecs = Math.floor(Date.now() / 3000); 
  
  const simulatedSales = 124560 + (timeSecs % 10000) * 12; // Increases every 3 seconds
  const simulatedCustomers = 2845 + Math.floor((timeSecs % 10000) / 2); 
  
  // Create a slight fluctuation in churn
  const churnVariation = Math.sin(timeSecs) * 0.5;
  const churnRisk = (12.4 + churnVariation).toFixed(1);

  const monthlySalesData = [
    65000, 59000, 80000, 81000, 56000, 95000, 110000, 105000, 120000, 
    simulatedSales
  ];

  return new Response(JSON.stringify({
    totalSales: simulatedSales,
    totalCustomers: simulatedCustomers,
    churnRisk: churnRisk,
    activeCampaigns: 4,
    monthlySales: monthlySalesData
  }), {
    status: 200,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  });
}
