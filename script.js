const display = document.getElementById("display");
const historyDiv = document.getElementById("history");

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
try {
const result = eval(display.value);
if (!isFinite(result)) {
display.value = "Error";
return;
}
historyDiv.innerHTML += `<div>${display.value} = ${result}</div>`;
display.value = result;
} catch {
display.value = "Invalid";
}
}

document.addEventListener("keydown", function(e) {
if ("0123456789+-*/.".includes(e.key)) append(e.key);
if (e.key === "Enter") calculate();
if (e.key === "Backspace") backspace();
});
