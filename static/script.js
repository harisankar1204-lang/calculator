const currentEl = document.getElementById("current");
const historyEl = document.getElementById("history");
const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };

let current = "0";
let previous = null;
let operator = null;
let justEvaluated = false;

function format(value) {
  if (value === "Error") return value;
  const [int, dec] = value.split(".");
  const sign = int.startsWith("-") ? "-" : "";
  const digits = int.replace("-", "");
  const grouped = Number(digits).toLocaleString("en-US");
  return sign + grouped + (dec !== undefined ? "." + dec : "");
}

function update() {
  currentEl.textContent = format(current);
  historyEl.textContent =
    operator !== null ? `${format(previous)} ${symbols[operator]}` : "";
  document.querySelectorAll(".key.op").forEach((btn) => {
    btn.classList.toggle(
      "active",
      btn.dataset.value === operator && previous !== null && current === "0" && !justEvaluated && false
    );
  });
}

function inputNumber(n) {
  if (current === "Error" || justEvaluated) {
    current = n;
    justEvaluated = false;
  } else if (current === "0") {
    current = n;
  } else if (current.replace(/[-.]/g, "").length < 15) {
    current += n;
  }
}

function inputDecimal() {
  if (current === "Error" || justEvaluated) {
    current = "0.";
    justEvaluated = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
}

function calculate(a, b, op) {
  a = parseFloat(a);
  b = parseFloat(b);
  let r;
  switch (op) {
    case "+": r = a + b; break;
    case "-": r = a - b; break;
    case "*": r = a * b; break;
    case "/": if (b === 0) return "Error"; r = a / b; break;
  }
  return String(parseFloat(r.toPrecision(12)));
}

function chooseOperator(op) {
  if (current === "Error") return;
  if (operator !== null && !justEvaluated && previous !== null && current !== "") {
    current = calculate(previous, current, operator);
    if (current === "Error") { operator = null; previous = null; return; }
  }
  previous = current;
  operator = op;
  current = "0";
  justEvaluated = false;
}

function equals() {
  if (operator === null || previous === null) return;
  const result = calculate(previous, current, operator);
  historyEl.textContent = `${format(previous)} ${symbols[operator]} ${format(current)} =`;
  current = result;
  previous = null;
  operator = null;
  justEvaluated = true;
  currentEl.textContent = format(current);
}

function clearAll() {
  current = "0"; previous = null; operator = null; justEvaluated = false;
}

function del() {
  if (justEvaluated || current === "Error") { clearAll(); return; }
  current = current.length > 1 ? current.slice(0, -1) : "0";
  if (current === "-") current = "0";
}

function percent() {
  if (current === "Error") return;
  current = String(parseFloat((parseFloat(current) / 100).toPrecision(12)));
}

function handle(action, value) {
  switch (action) {
    case "number": inputNumber(value); break;
    case "decimal": inputDecimal(); break;
    case "operator": chooseOperator(value); break;
    case "equals": equals(); return;
    case "clear": clearAll(); break;
    case "delete": del(); break;
    case "percent": percent(); break;
  }
  update();
}

document.querySelector(".keys").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (btn) handle(btn.dataset.action, btn.dataset.value);
});

document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") handle("number", e.key);
  else if (e.key === ".") handle("decimal");
  else if (["+", "-", "*", "/"].includes(e.key)) { e.preventDefault(); handle("operator", e.key); }
  else if (e.key === "Enter" || e.key === "=") { e.preventDefault(); handle("equals"); }
  else if (e.key === "Backspace") handle("delete");
  else if (e.key === "Escape") handle("clear");
  else if (e.key === "%") handle("percent");
});

update();
