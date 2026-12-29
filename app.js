const inputA = document.getElementById('a');
const inputB = document.getElementById('b');
const operationsEl = document.getElementById('operations');
const resultBox = document.getElementById('result-box');
const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const clearBtn = document.getElementById('clear');

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

function formatNumber(value) {
  if (Object.is(value, -0)) {
    return '0';
  }
  const rounded = Number(value.toPrecision(12));
  return String(rounded);
}

function setActiveOperation(op) {
  operationsEl.querySelectorAll('button[data-op]').forEach(button => {
    const isActive = button.dataset.op === op;
    button.classList.toggle('op-btn--active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function showError(message, label = 'Validation error') {
  resultBox.className = 'result-box result-box--error';
  expressionEl.textContent = label;
  resultEl.textContent = message;
}

function showResult(numA, symbol, numB, value) {
  resultBox.className = 'result-box result-box--success';
  expressionEl.textContent = `${formatNumber(numA)} ${symbol} ${formatNumber(numB)} =`;
  resultEl.textContent = formatNumber(value);
}

function validateInputs() {
  const aBad = inputA.validity.badInput;
  const bBad = inputB.validity.badInput;
  const rawA = inputA.value.trim();
  const rawB = inputB.value.trim();

  inputA.removeAttribute('aria-invalid');
  inputB.removeAttribute('aria-invalid');

  if (aBad || bBad) {
    if (aBad) inputA.setAttribute('aria-invalid', 'true');
    if (bBad) inputB.setAttribute('aria-invalid', 'true');
    return { error: 'Please enter valid numeric values in both fields.', label: 'Invalid input' };
  }

  if (rawA === '' || rawB === '') {
    if (rawA === '') inputA.setAttribute('aria-invalid', 'true');
    if (rawB === '') inputB.setAttribute('aria-invalid', 'true');
    return { error: 'Please enter both numbers before calculating.', label: 'Missing input' };
  }

  const numA = Number(rawA);
  const numB = Number(rawB);

  if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
    if (!Number.isFinite(numA)) inputA.setAttribute('aria-invalid', 'true');
    if (!Number.isFinite(numB)) inputB.setAttribute('aria-invalid', 'true');
    return { error: 'Please enter valid finite numbers in both fields.', label: 'Invalid input' };
  }

  return { numA, numB };
}

function clearInvalidOnInput(inputEl) {
  inputEl.addEventListener('input', () => {
    if (!inputEl.validity.badInput && inputEl.value.trim() !== '') {
      inputEl.removeAttribute('aria-invalid');
    }
  });
}

clearInvalidOnInput(inputA);
clearInvalidOnInput(inputB);

operationsEl.onclick = event => {
  const button = event.target.closest('button[data-op]');
  if (!button) {
    return;
  }

  const op = button.dataset.op;
  setActiveOperation(op);

  const parsed = validateInputs();
  if (parsed.error) {
    showError(parsed.error, parsed.label);
    return;
  }

  const { numA, numB } = parsed;
  let value;
  let symbol;

  switch (op) {
    case '+':
      value = add(numA, numB);
      symbol = '+';
      break;
    case '-':
      value = subtract(numA, numB);
      symbol = '−';
      break;
    case '*':
      value = multiply(numA, numB);
      symbol = '×';
      break;
    case '/':
      if (numB === 0) {
        inputB.setAttribute('aria-invalid', 'true');
        showError('Cannot divide by zero.', `${formatNumber(numA)} ÷ 0`);
        return;
      }
      value = divide(numA, numB);
      symbol = '÷';
      break;
    default:
      return;
  }

  if (!Number.isFinite(value)) {
    showError('Result is too large to display.', 'Calculation error');
    return;
  }

  showResult(numA, symbol, numB, value);
};

clearBtn.onclick = () => {
  inputA.value = '';
  inputB.value = '';
  inputA.removeAttribute('aria-invalid');
  inputB.removeAttribute('aria-invalid');
  setActiveOperation('');
  resultBox.className = 'result-box';
  expressionEl.textContent = 'Result';
  resultEl.textContent = 'Enter both numbers and select an operation.';
  inputA.focus();
};
