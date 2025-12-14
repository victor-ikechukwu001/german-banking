// loan.js
document.addEventListener("DOMContentLoaded", () => {
  const calcBtn = document.getElementById("calcBtn");
  const loanAmountInput = document.getElementById("loanAmount");
  const loanTermInput = document.getElementById("loanTerm");
  const interestRateInput = document.getElementById("interestRate");
  const monthlyPaymentOutput = document.getElementById("monthlyPayment");

  const selectLoanButtons = document.querySelectorAll(".selectLoan");
  const applyNowBtn = document.getElementById("applyNow");
  const startApplyBtn = document.getElementById("startApply");
  const applyModal = new bootstrap.Modal(document.getElementById("applyModal"));
  const toastEl = document.getElementById("applyToast");
  const toast = new bootstrap.Toast(toastEl);

  // Loan Calculation
  calcBtn.addEventListener("click", () => {
    const P = parseFloat(loanAmountInput.value);
    const annualRate = parseFloat(interestRateInput.value);
    const r = annualRate / 100 / 12;
    const n = parseInt(loanTermInput.value);

    if (isNaN(P) || isNaN(r) || isNaN(n) || P <= 0) {
      alert("Please enter valid numbers");
      return;
    }

    const monthlyPayment = (P * r) / (1 - Math.pow(1 + r, -n));
    monthlyPaymentOutput.textContent = `$${monthlyPayment.toFixed(2)}`;
  });

  // Auto-fill when user selects a loan card
  selectLoanButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const amount = btn.dataset.amount;
      const rate = btn.dataset.rate;
      loanAmountInput.value = amount;
      interestRateInput.value = rate;
      loanTermInput.value = 24;
      calcBtn.click();
      window.scrollTo({ top: 600, behavior: "smooth" });
    });
  });

  // Open application modal
  applyNowBtn.addEventListener("click", () => applyModal.show());
  startApplyBtn.addEventListener("click", () => applyModal.show());

  // Handle form submission
  const form = document.getElementById("loanForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    applyModal.hide();
    toast.show();
    form.reset();
  });
});
