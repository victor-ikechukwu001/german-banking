
  let balance = 100000;
  let isVisible = true;

  function formatCurrency(amount) {
    return "₦" + amount.toLocaleString("en-NG");
  }

  function updateBalanceDisplay() {
    const balanceText = document.getElementById("balanceAmount");
    balanceText.innerText = isVisible ? formatCurrency(balance) : "•••••••";
  }

  function toggleBalance() {
    const icon = document.getElementById("eyeIcon");
    isVisible = !isVisible;

    icon.classList.toggle("bi-eye");
    icon.classList.toggle("bi-eye-slash");

    updateBalanceDisplay();
  }

  function addFunds(amount) {
    balance += amount;
    updateBalanceDisplay();
  }

  function deductFunds(amount) {
    if (balance >= amount) {
      balance -= amount;
    } else {
      alert("Insufficient Balance");
    }
    updateBalanceDisplay();
  }




  
 
  const bottomNav = document.querySelector('.bottom-nav');

  window.addEventListener('scroll', function () {
    const scrollY = window.scrollY;

    if (scrollY <= 100) {
      // At the top (header), hide the nav
      bottomNav.classList.add('hide');
    } else {
      // Scrolling down, show the nav
      bottomNav.classList.remove('hide');
    }
  });

