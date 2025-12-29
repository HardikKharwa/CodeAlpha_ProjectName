let calVal = "";
const display = document.getElementById("display");

function handleClick(value) {
  if (value === "C") {
    calVal = "";
  }

  else if (value === "=") {
    calculateResult();
  }

  else if (value === "+/-") {
    toggleSign();
  }

  else if (value === "%") {
    calculatePercentage();
  }

  else {
    appendValue(value);
  }

  display.value = calVal || "0";
}

function appendValue(value) {
  const operators = ["+", "-", "*", "/"];

  // Prevent double operators
  if (
    operators.includes(value) &&
    operators.includes(calVal.slice(-1))
  ) return;

  // Prevent multiple dots in one number
  if (value === "." && calVal.split(/[\+\-\*\/]/).pop().includes(".")) return;

  calVal += value;
}

function calculateResult() {
  try {
    calVal = eval(calVal).toString();
  } catch {
    calVal = "Error";
  }
}

function toggleSign() {
  if (!calVal) return;

  if (calVal.startsWith("-")) {
    calVal = calVal.slice(1);
  } else {
    calVal = "-" + calVal;
  }
}

function calculatePercentage() {
  if (!calVal) return;

  try {
    calVal = (eval(calVal) / 100).toString();
  } catch {
    calVal = "Error";
  }
}

/* 🔹 Keyboard Support */
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (!isNaN(key) || "+-*/.".includes(key)) {
    appendValue(key);
  }

  if (key === "Enter") {
    e.preventDefault();
    calculateResult();
  }

  if (key === "Backspace") {
    calVal = calVal.slice(0, -1);
  }

  if (key === "Escape") {
    calVal = "";
  }

  display.value = calVal || "0";
});
