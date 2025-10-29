document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const fromCurrency = document.getElementById("fromCurrency");
  const toCurrency = document.getElementById("toCurrency");
  const amountInput = document.getElementById("amount");
  const convertBtn = document.getElementById("convertBtn");
  const resultDiv = document.getElementById("result");

  // --- Fetch and populate currency options ---
  async function populateCurrencyOptions() {
    console.log("Populating currencies...");

    try {
      const response = await fetch("https://open.er-api.com/v6/latest/USD");
      console.log("Response status:", response.status);

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      const currencyCodes = Object.keys(data.rates);

      currencyCodes.forEach(code => {
        const option1 = document.createElement("option");
        const option2 = document.createElement("option");
        option1.value = option2.value = code;
        option1.textContent = option2.textContent = code;
        fromCurrency.appendChild(option1);
        toCurrency.appendChild(option2);
      });

      // Set defaults
      fromCurrency.value = "USD";
      toCurrency.value = "INR";
    } catch (error) {
      console.error("Error fetching currency data:", error);
      resultDiv.textContent = "⚠️ Failed to load currency list. Check console or network.";
    }
  }

  // --- Convert currency ---
  async function convertCurrency() {
    const from = fromCurrency.value;
    const to = toCurrency.value;
    const amount = parseFloat(amountInput.value);

    if (!amount || amount <= 0) {
      resultDiv.textContent = "Please enter a valid amount.";
      return;
    }

    try {
      const response = await fetch(`https://open.er-api.com/v6/latest/${from}`);
      const data = await response.json();

      if (!data.rates[to]) {
        throw new Error("Invalid currency code or missing rate.");
      }

      const rate = data.rates[to];
      const converted = (amount * rate).toFixed(2);

      resultDiv.textContent = `${amount} ${from} = ${converted} ${to}`;
    } catch (error) {
      console.error("Conversion error:", error);
      resultDiv.textContent = "⚠️ Conversion failed. Try again.";
    }
  }

  // --- Event listeners ---
  convertBtn.addEventListener("click", convertCurrency);

  // --- Initialize ---
  populateCurrencyOptions();
});
