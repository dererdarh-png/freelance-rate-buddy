document.getElementById('rateForm').addEventListener('submit', function (e) {
  e.preventDefault();

  // Read input values
  const income = parseFloat(document.getElementById('income').value);
  const hoursPerWeek = parseFloat(document.getElementById('hours').value);
  const expenses = parseFloat(document.getElementById('expenses').value);
  const billablePercent = parseFloat(document.getElementById('billable').value);
  const serviceType = document.getElementById('service').value;

  // Validate inputs (extra safety)
  if (
    isNaN(income) || income <= 0 ||
    isNaN(hoursPerWeek) || hoursPerWeek <= 0 ||
    isNaN(expenses) || expenses < 0 ||
    isNaN(billablePercent) || billablePercent <= 0 || billablePercent > 100 ||
    !serviceType
  ) {
    alert('Please fill all fields with valid values.');
    return;
  }

  // Calculate real hourly rate
  // Monthly working hours = hours per week * 4.33 (average weeks per month) * (billable %)
  const monthlyWorkingHours = hoursPerWeek * 4.33 * (billablePercent / 100);

  // Hourly rate formula: (Desired income + expenses) / billable hours
  const hourlyRate = (income + expenses) / monthlyWorkingHours;

  // Suggested minimum project quote = hourly rate * 10 hours (example)
  const projectMinimum = hourlyRate * 10;

  // Generate simple price justification (dummy GPT style)
  const justification = `To achieve a monthly income of $${income.toFixed(2)} after covering $${expenses.toFixed(2)} expenses, considering you can bill ${billablePercent.toFixed(1)}% of your time working ${hoursPerWeek} hours per week on ${serviceType} projects, your hourly rate should be around $${hourlyRate.toFixed(2)}. Charging at least $${projectMinimum.toFixed(2)} per project ensures your work is sustainable and profitable.`;

  // Update the UI
  document.getElementById('hourlyRate').textContent = hourlyRate.toFixed(2);
  document.getElementById('projectMinimum').textContent = projectMinimum.toFixed(2);
  document.getElementById('justification').textContent = justification;
  document.getElementById('results').style.display = 'block';

  // Scroll results into view on mobile
  document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
});
