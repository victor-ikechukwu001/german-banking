// Example dummy data (replace later with backend API data)
let dashboardData = {
  walletBalance: 1200.50,
  totalDeposit: 2000.00,
  totalWithdraw: 800.00,
  refEarnings: 150.75,
  totalInvest: 1000.00,
  runningInvest: 700.00,
  completedInvest: 300.00,
  totalProfit: 250.00
};

// Function to update dashboard
function updateDashboard() {
  for (const key in dashboardData) {
    if (dashboardData.hasOwnProperty(key)) {
      document.getElementById(key).innerText = dashboardData[key].toFixed(2);
    }
  }
}

// Run on load
updateDashboard();
