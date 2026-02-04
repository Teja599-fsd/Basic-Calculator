let display = document.getElementById("display");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  let exp = display.value;
  let result = operate(exp);
  display.value = result;
}

function operate(exp) {
  try {
    let numbers = exp.split(/[\+\-\*\/\%]/);
    let operators = exp.replace(/[0-9\.]/g, "").split("");

    let result = parseFloat(numbers[0]);

    for (let i = 0; i < operators.length; i++) {
      let nextNum = parseFloat(numbers[i+1]);

      if (operators[i] === "+") result += nextNum;
      if (operators[i] === "-") result -= nextNum;
      if (operators[i] === "*") result *= nextNum;
      if (operators[i] === "/") result /= nextNum;
      if (operators[i] === "%") result %= nextNum;
    }

    return result;
  } catch {
    return "Error";
  }
}
