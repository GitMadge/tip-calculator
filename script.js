const billInput = document.getElementById('bill');
const tipInput = document.getElementById('tip');
const currencySelect = document.getElementById('currency');
const tipAmountOutput = document.getElementById('tipAmount');
const totalAmountOutput = document.getElementById('totalAmount');
const messageOutput = document.getElementById('message');
const currencySymbols = {
  PHP: 'P',
  USD: '$'
};

function formatCurrency(amount) {
  const selectedCurrency = currencySelect.value;
  const symbol = currencySymbols[selectedCurrency];

  return `${symbol}${amount.toFixed(2)}`;
}

function resetResults() {
  tipAmountOutput.textContent = formatCurrency(0);
  totalAmountOutput.textContent = formatCurrency(0);
}

function showMessage(message) {
  messageOutput.textContent = message;
}

function calculateTip(billAmount, tipPercentage) {
  const tipAmount = (billAmount * tipPercentage) / 100;
  const totalAmount = billAmount + tipAmount;

  return { tipAmount, totalAmount };
}

function handleCalculation() {
  const billAmount = parseFloat(billInput.value);
  const tipPercentage = parseFloat(tipInput.value);

  if (billInput.value === '' || tipInput.value === '') {
    showMessage('Please enter both the bill amount and tip percentage.');
    return;
  }

  if (isNaN(billAmount) || isNaN(tipPercentage) || billAmount < 0 || tipPercentage < 0) {
    showMessage('Please enter valid non-negative amounts.');
    return;
  }

  const { tipAmount, totalAmount } = calculateTip(billAmount, tipPercentage);

  tipAmountOutput.textContent = formatCurrency(tipAmount);
  totalAmountOutput.textContent = formatCurrency(totalAmount);
  showMessage('');
}

document.getElementById('calculate').addEventListener('click', handleCalculation);

document.getElementById('reset').addEventListener('click', function() {
  billInput.value = '';
  tipInput.value = '';
  currencySelect.value = 'PHP';
  showMessage('');
  resetResults();
});

currencySelect.addEventListener('change', function() {
  showMessage('');
  resetResults();
});

[billInput, tipInput].forEach(function(input) {
  input.addEventListener('input', function() {
    showMessage('');
  });

  input.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
      handleCalculation();
    }
  });
});

resetResults();
