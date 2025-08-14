document.addEventListener('DOMContentLoaded', () => {
    const amountInput = document.getElementById('amount');
    const fromCurrencySelect = document.getElementById('fromCurrency');
    const toCurrencySelect = document.getElementById('toCurrency');
    const convertedAmountSpan = document.getElementById('convertedAmount');

    // Simple hardcoded exchange rates (for demonstration)
    const exchangeRates = {
        USD: {
            INR: 83.33,
            EUR: 0.92,
            GBP: 0.79
        },
        INR: {
            USD: 0.012,
            EUR: 0.011,
            GBP: 0.0095
        },
        EUR: {
            USD: 1.09,
            INR: 90.58,
            GBP: 0.86
        },
        GBP: {
            USD: 1.27,
            INR: 104.99,
            EUR: 1.16
        }
    };

    function convertCurrency() {
        const amount = parseFloat(amountInput.value);
        const fromCurrency = fromCurrencySelect.value;
        const toCurrency = toCurrencySelect.value;

        if (isNaN(amount) || amount <= 0) {
            convertedAmountSpan.textContent = "Please enter a valid amount.";
            return;
        }

        let convertedValue;
        if (fromCurrency === toCurrency) {
            convertedValue = amount;
        } else if (exchangeRates[fromCurrency] && exchangeRates[fromCurrency][toCurrency]) {
            convertedValue = amount * exchangeRates[fromCurrency][toCurrency];
        } else {
            // Handle cases where direct conversion might not be available (e.g., via USD as an intermediary)
            // This is a simplified example; a real-world app would need more robust handling.
            if (exchangeRates[fromCurrency] && exchangeRates[fromCurrency]['USD'] && exchangeRates['USD'][toCurrency]) {
                convertedValue = amount * exchangeRates[fromCurrency]['USD'] * exchangeRates['USD'][toCurrency];
            } else {
                convertedAmountSpan.textContent = "Conversion not available.";
                return;
            }
        }
        convertedAmountSpan.textContent = `${convertedValue.toFixed(2)} ${toCurrency}`;
    }

    // Event listeners for changes
    amountInput.addEventListener('input', convertCurrency);
    fromCurrencySelect.addEventListener('change', convertCurrency);
    toCurrencySelect.addEventListener('change', convertCurrency);

    // Initial conversion on page load
    convertCurrency();
});