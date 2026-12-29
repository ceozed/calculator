function add(a, b) {
    return Math.round((a + b) * 10000) / 10000 ;
}


function subtract(a, b ) {
    return Math.round((a - b) * 10000) / 10000 ;
}

function multiply(a, b ) {
    return Math.round((a * b) * 10000) / 10000 ;
}


function divide(a, b) {
  if (b === 0) {
    return "ENGK bawal yan";
  }
  return Math.round((a / b) * 10000) / 10000;
}


function operate(operator, a, b) {
  if (operator === "+") {
    return add(a, b);
  } else if (operator === "-") {
    return subtract(a, b);
  } else if (operator === "×") {
    return multiply(a , b);
  } else if (operator === "÷") {
    return divide(a, b);
  }
}



const display = document.querySelector(".display");
const digits = document.querySelectorAll(".digit");
let currentNumber = "";
let resultShown = false;



digits.forEach(button => { 
    button.addEventListener("click", () => {

  if (resultShown) {
  currentNumber = "";
  resultShown = false;
}

  if (currentNumber === "0") {
    currentNumber = "";
  }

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
  resultShown = false;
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

    if (currentNumber === "ENGK bawal yan") {
  operator = "";
  resultShown = true;
  return;
}



        if (currentNumber !== "") {
      firstNumber = currentNumber;
    }
    operator = button.textContent;
    currentNumber = "";
  });
});


const equalsButton = document.querySelector(".equals");

equalsButton.addEventListener("click", () => {
  
  if (operator === "" || currentNumber === "") {
    return;
  }
  
    const result = operate( operator, Number(firstNumber), Number(currentNumber));
  display.textContent = result;
  currentNumber = String(result);
  operator = "";
  resultShown = true
});



const decimalButton = document.querySelector(".decimal");

decimalButton.addEventListener("click", () => {
  if (resultShown) {
    currentNumber = "";
    resultShown = false;
  }

  if (currentNumber.includes(".")) {
    return;
  }

  if (currentNumber === "") {
    currentNumber = "0";
  }

  currentNumber += ".";
  display.textContent = currentNumber;
});



const percentButton = document.querySelector(".percent");

percentButton.addEventListener("click", () => {
  if (currentNumber === "" || currentNumber === "ENGK bawal yan") {
    return;
  }

  currentNumber = String(Math.round((Number(currentNumber) / 100) * 10000) / 10000);
  display.textContent = currentNumber;
  resultShown = true;
});



const eraseButton = document.querySelector(".erase");

eraseButton.addEventListener("click", () => {
  if (resultShown) {
    return;
  }

  currentNumber = currentNumber.slice(0, -1);
  display.textContent = currentNumber || "0";
});




document.addEventListener("keydown", event => {
  let key = event.key;

  if (key === "*") key = "×";
  if (key === "/") key = "÷";
  if (key === "Enter") key = "=";

  if (key === "Backspace") {
    eraseButton.click();
  } else if (key === "Escape") {
    clearButton.click();
  } else {
    document.querySelectorAll("button").forEach(button => {
      if (button.textContent.trim() === key) {
        event.preventDefault();
        button.click();
      }
    });
  }
});


const easterEgg = document.querySelector(".easter-egg");

digits.forEach(button => button.addEventListener("click", () => {
  if (display.textContent === "67") {
    easterEgg.classList.add("show");
  }
}));

easterEgg.addEventListener("animationend", () => {
  easterEgg.classList.remove("show");
});


const love = document.querySelector(".love");

digits.forEach(button => button.addEventListener("click", () => {
  if (display.textContent === "143") {
    love.classList.add("show");
  }
}));

love.addEventListener("animationend", () => {
  love.classList.remove("show");
});


let percentCount = 0;

document.querySelector(".buttons").addEventListener("click", event => {
  if (event.target.classList.contains("percent")) {
    percentCount++;
  } else {
    percentCount = 0;
  }

  if (percentCount === 5) {
    percentCount = 0;
    window.location.href = "https://www.instagram.com/lwkeyzed/";
  }
});