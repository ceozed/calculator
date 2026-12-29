function add(a, b) {
    return a + b ;
}


function subtract(a, b ) {
    return a - b ;
}

function multiply(a, b ) {
    return a * b ;
}

function divide(a, b) {
    return a / b ;

}


function operate(operator, a, b) {
  if (operator === "+") {
    return add(a, b);
  } else if (operator === "-") {
    return subtract(a, b);
  } else if (operator === "*") {
    return multiply(a , b);
  } else if (operator === "/") {
    return divide(a, b);
  }
}



const display = document.querySelector(".display");
const digits = document.querySelectorAll(".digit");
let currentNumber = "";

digits.forEach(button => {
  button.addEventListener("click", () => {
    currentNumber += button.textContent;
    display.textContent = currentNumber;
  });
});


const clearButton = document.querySelector(".clear");

clearButton.addEventListener("click", () => {
  currentNumber = "";
  display.textContent = 0;
});