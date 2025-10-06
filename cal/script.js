const display = document.getElementById('display');

// Append numbers or operators to the display
function appendValue(value) {
  display.value += value;
}

// Calculate the result
function calculate() {
  try {
    display.value = eval(display.value.replace('÷', '/').replace('×', '*'));
  } catch (error) {
    display.value = "Error";
  }
}

// Clear the display (Cancel)
function clearDisplay() {
  display.value = "";
}

// Erase last character
function erase() {
  display.value = display.value.slice(0, -1);
}

// Delete everything (Reset)
function deleteAll() {
  display.value = "";
  alert("Calculator reset!");
}
