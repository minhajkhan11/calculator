let display = document.getElementById("display");

function appendDisplay(insert){
  display.value += insert;
}

function allClear() {
  display.value = '';
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "error!"
  }
}

function deleteValue() {
  display.value = display.value.slice(0,-1);
}