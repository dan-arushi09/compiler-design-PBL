// Syntax Check Logic
document.getElementById("checkBtn").addEventListener("click", checkSyntax);

function checkSyntax() {
  const code = document.getElementById("codeInput").value;
  const output = document.getElementById("output");
  let errors = [];

  // Check parentheses, braces, brackets
  if (!isBalanced(code, '(', ')'))
    errors.push("Unbalanced parentheses ()");
  if (!isBalanced(code, '{', '}'))
    errors.push("Unbalanced braces {}");
  if (!isBalanced(code, '[', ']'))
    errors.push("Unbalanced brackets []");

  // Check for missing semicolon at end of statements
  const lines = code.split('\n');
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.endsWith(';') && !trimmed.endsWith('{') && !trimmed.endsWith('}') && !trimmed.startsWith('//')) {
      if (/(int|float|char|double|return|printf)/.test(trimmed)) {
        errors.push(`Line ${index + 1}: Possible missing semicolon.`);
      }
    }
  });

  // Check unclosed string quotes
  const quoteCount = (code.match(/"/g) || []).length;
  if (quoteCount % 2 !== 0)
    errors.push("Unclosed string literal (missing \")");

  // Output results
  if (errors.length === 0) {
    output.innerHTML = "<span style='color:green; font-weight:bold;'>✅ No syntax errors found!</span>";
  } else {
    output.innerHTML = "<h3>⚠️ Syntax Errors:</h3><ul style='color:red;'>" +
      errors.map(e => `<li>${e}</li>`).join('') + "</ul>";
  }
}

function isBalanced(str, open, close) {
  let count = 0;
  for (let ch of str) {
    if (ch === open) count++;
    else if (ch === close) count--;
    if (count < 0) return false;
  }
  return count === 0;
}

// Dark Mode Toggle (emoji only)
const darkModeToggle = document.getElementById("darkModeToggle");
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // Change emoji only
  if (document.body.classList.contains("dark")) {
    darkModeToggle.textContent = "☀️";
  } else {
    darkModeToggle.textContent = "🌙";
  }
});
