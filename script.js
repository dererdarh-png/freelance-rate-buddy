// DOM references
const form = document.getElementById('rateForm');
const monthlyIncomeInput = document.getElementById('monthlyIncome');
const monthlyExpensesInput = document.getElementById('monthlyExpenses');
const hoursPerWeekInput = document.getElementById('hoursPerWeek');
const calculateBtn = document.getElementById('calculateBtn');

const monthlyIncomeError = document.getElementById('monthlyIncomeError');
const monthlyExpensesError = document.getElementById('monthlyExpensesError');
const hoursPerWeekError = document.getElementById('hoursPerWeekError');

const resultsSection = document.getElementById('results');
const hourlyRateOutput = document.getElementById('hourlyRate');
const quoteSmallOutput = document.getElementById('quoteSmall');
const quoteMediumOutput = document.getElementById('quoteMedium');
const quoteLargeOutput = document.getElementById('quoteLarge');

// Helper: format currency
function formatCurrency(amount) {
  return '$' + amount.toFixed(2);
}

// Validation function
function validateInput(input, min, max = Infinity) {
  const value = parseFloat(input.value);
  if (isNaN(value)) return 'Please enter a number.';
  if (value < min) return `Value must be at least ${min}.`;
  if (value > max) return `Value must be no more than ${max}.`;
  return '';
}

// Real-time validation & enabling button
function validateForm() {
  monthlyIncomeError.textContent = validateInput(monthlyIncomeInput, 1);
  monthlyExpensesError.textContent = validateInput(monthlyExpensesInput, 0);
  hoursPerWeekError.textContent = validateInput(hoursPerWeekInput, 1, 168);

  const hasErrors = monthlyIncomeError.textContent || monthlyExpensesError.textContent || hoursPerWeekError.textContent;

  calculateBtn.disabled = Boolean(hasErrors);
}

monthlyIncomeInput.addEventListener('input', validateForm);
monthlyExpensesInput.addEventListener('input', validateForm);
hoursPerWeekInput.addEventListener('input', validateForm);

// Copy to clipboard handler
document.addEventListener('click', e => {
  if (!e.target.classList.contains('copy-btn')) return;
  const targetId = e.target.getAttribute('data-copy-target');
  const textToCopy = document.getElementById(targetId).textContent;
  if (!textToCopy) return;
  navigator.clipboard.writeText(textToCopy).then(() => {
    const originalText = e.target.textContent;
    e.target.textContent = 'Copied!';
    setTimeout(() => (e.target.textContent = originalText), 1500);
  }).catch(() => {
    alert('Failed to copy. Please try manually.');
  });
});

// Form submit handler
form.addEventListener('submit', e => {
  e.preventDefault();
  validateForm();
  if (calculateBtn.disabled) return;

  const monthlyIncome = parseFloat(monthlyIncomeInput.value);
  const monthlyExpenses = parseFloat(monthlyExpensesInput.value);
  const hoursPerWeek = parseFloat(hoursPerWeekInput.value);

  // Calculate hourly rate
  const totalMonthlyNeed = monthlyIncome + monthlyExpenses;
  const hoursPerMonth = hoursPerWeek * 4; // approx 4 weeks/month
  const hourlyRate = totalMonthlyNeed / hoursPerMonth;

  // Calculate project quotes
  const quoteSmall = hourlyRate * 5;   // 5 hours
  const quoteMedium = hourlyRate * 10; // 10 hours
  const quoteLarge = hourlyRate * 20;  // 20 hours

  // Update results
  hourlyRateOutput.textContent = formatCurrency(hourlyRate);
  quoteSmallOutput.textContent = formatCurrency(quoteSmall);
  quoteMediumOutput.textContent = formatCurrency(quoteMedium);
  quoteLargeOutput.textContent = formatCurrency(quoteLarge);

  resultsSection.style.display = 'block';

  // Scroll to results for mobile friendliness
  resultsSection.scrollIntoView({ behavior: 'smooth' });
});

// Initial validation on page load
validateForm();
