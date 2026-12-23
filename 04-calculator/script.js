function calc(op) {
  const x = document.getElementById('a').value;
  const y = document.getElementById('b').value;
  const out = document.getElementById('result');
  if (x === '' || y === '') { out.textContent = 'Please enter both numbers'; return; }
  const a = Number(x), b = Number(y);
  if (op === '/' && b === 0) { out.textContent = 'Cannot divide by zero'; return; }
  let r;
  if (op === '+') r = a + b;
  else if (op === '-') r = a - b;
  else if (op === '*') r = a * b;
  else r = a / b;
  out.textContent = 'Result: ' + r;
}
