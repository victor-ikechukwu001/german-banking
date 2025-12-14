document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("usTransferForm");
  const successBox = document.getElementById("successMessage");
  const confirmModal = new bootstrap.Modal(document.getElementById("confirmModal"));

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get field values
    const fullName = document.getElementById("fullName").value.trim();
    const bankName = document.getElementById("bankName").value.trim();
    const routingNumber = document.getElementById("routingNumber").value.trim();
    const accountNumber = document.getElementById("accountNumber").value.trim();
    const accountType = document.getElementById("accountType").value;
    const amount = document.getElementById("amount").value.trim();

    // ✅ Validation
    if (!fullName || !bankName || !routingNumber || !accountNumber || !accountType || !amount) {
      alert("❌ Please fill in all required fields.");
      return;
    }
    if (routingNumber.length !== 9 || isNaN(routingNumber)) {
      alert("❌ Routing number must be a 9-digit number.");
      return;
    }
    if (accountNumber.length < 6 || isNaN(accountNumber)) {
      alert("❌ Account number must be at least 6 digits.");
      return;
    }
    if (amount <= 0) {
      alert("❌ Amount must be greater than zero.");
      return;
    }

    // ✅ Show modal with transfer details
    document.getElementById("confirmName").textContent = fullName;
    document.getElementById("confirmBank").textContent = bankName;
    document.getElementById("confirmRouting").textContent = routingNumber;
    document.getElementById("confirmAccount").textContent = accountNumber;
    document.getElementById("confirmAmount").textContent = amount;

    confirmModal.show();
  });

  // ✅ Confirm transfer logic
  document.getElementById("confirmSubmit").addEventListener("click", () => {
    const pin = document.getElementById("pin").value.trim();
    const correctPin = "1234"; // Simulated correct PIN

    if (pin.length !== 4 || isNaN(pin)) {
      alert("Please enter a valid 4-digit PIN.");
      return;
    }

    if (pin === correctPin) {
      confirmModal.hide();
      successBox.classList.remove("d-none");
      form.reset();

      // Scroll smoothly to top after successful transfer
      window.scrollTo({ top: 0, behavior: "smooth" });

      // ✅ Store last transfer details (optional)
      localStorage.setItem(
        "lastTransfer",
        JSON.stringify({
          name: document.getElementById("confirmName").textContent,
          bank: document.getElementById("confirmBank").textContent,
          account: document.getElementById("confirmAccount").textContent,
          amount: document.getElementById("confirmAmount").textContent,
        })
      );

      // Hide success message after a few seconds
      setTimeout(() => {
        successBox.classList.add("d-none");
      }, 4000);
    } else {
      alert("❌ Invalid transaction PIN. Please try again.");
    }
  });
});

// local transfer ends here 


// foreign transfer starts here 

 document.addEventListener("DOMContentLoaded", () => {
      const form = document.getElementById("foreignTransferForm");
      const confirmModal = new bootstrap.Modal(document.getElementById("confirmModal"));
      const conversionRateText = document.getElementById("conversionRate");

      const exchangeRates = {
        USD: { EUR: 0.93, GBP: 0.79, NGN: 1600 },
        EUR: { USD: 1.07, GBP: 0.85, NGN: 1700 },
        GBP: { USD: 1.25, EUR: 1.18, NGN: 2000 },
        NGN: { USD: 0.00063, EUR: 0.00059, GBP: 0.0005 }
      };

      // Live currency conversion
      form.addEventListener("input", () => {
        const from = document.getElementById("fromCurrency").value;
        const to = document.getElementById("toCurrency").value;
        const amount = parseFloat(document.getElementById("amount").value);
        if (!isNaN(amount)) {
          const rate = exchangeRates[from][to] || 1;
          const converted = (amount * rate).toFixed(2);
          conversionRateText.innerHTML = `💱 1 ${from} = ${rate} ${to} <br> ➤ You’ll send <strong>${converted} ${to}</strong>`;
        } else {
          conversionRateText.textContent = "";
        }
      });

      // Handle submit
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("recipientName").value;
        const bank = document.getElementById("bankName").value;
        const iban = document.getElementById("iban").value;
        const amount = document.getElementById("amount").value;
        const from = document.getElementById("fromCurrency").value;
        const to = document.getElementById("toCurrency").value;
        const rate = exchangeRates[from][to];
        const converted = (amount * rate).toFixed(2);

        document.getElementById("confirmName").textContent = name;
        document.getElementById("confirmBank").textContent = bank;
        document.getElementById("confirmIban").textContent = iban;
        document.getElementById("confirmAmount").textContent = `${amount} ${from}`;
        document.getElementById("confirmConverted").textContent = `${converted} ${to}`;

        confirmModal.show();
      });

      // Confirm action
      document.getElementById("confirmSubmit").addEventListener("click", () => {
        const pin = document.getElementById("pin").value.trim();
        if (pin === "1234") {
          confirmModal.hide();
          alert("✅ International transfer completed successfully!");
          form.reset();
          conversionRateText.textContent = "";
        } else {
          alert("❌ Invalid PIN. Try again.");
        }
      });
    });