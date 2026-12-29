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
  firstNumber = "";
operator = "";
});





let firstNumber = "";
let operator = "";

const operators = document.querySelectorAll(".operator");

operators.forEach(button => {
     
    button.addEventListener("click", () => {
       
        if (operator !== "" && currentNumber !== "") {
  currentNumber = String(operate(operator, Number(firstNumber), Number(currentNumber)));
  display.textContent = currentNumber;
}

    firstNumber = currentNumber;
    operator = button.textContent;
    currentNumber = "";
  });
});



const equalsButton = document.querySelector(".equals");

equalsButton.addEventListener("click", () => {
  const result = operate( operator, Number(firstNumber), Number(currentNumber));
  display.textContent = result;
  currentNumber = String(result);
});