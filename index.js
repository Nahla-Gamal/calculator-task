const inputElement = document.querySelector(".calculator-input-section");
const numbersButtons = document.querySelectorAll(".button-number");
const operatorsButtons = document.querySelectorAll(".button-operator");
const actionsButtons = document.querySelectorAll(".button-action");
const calculatorButtons = document.querySelectorAll(".calculator-taps");


function displayButton(event) {
  const buttonText = event.target.innerText;
  inputElement.value += buttonText;
  // console.log(inputElement.value);
}

function displayOperator(event) {
  const operatorText = event.target.innerText;
  inputElement.value += operatorText;
  // console.log(inputElement.value);
}

function evalute(event) {
  const actionText = event.target.innerText;
  const expressionString = inputElement.value;
  const expressionArray = expressionString.split(/([+\-*/])/);
  // console.log(expressionArray);

  if (actionText == "=") {
    while (expressionArray.includes("*") || expressionArray.includes("/")) {
      for (i = 0; i < expressionArray.length; i++) {
        if (expressionArray[i] == "*") {
          const evaluation = expressionArray[i - 1] * expressionArray[i + 1];
          expressionArray.splice(i - 1, 3, evaluation);
        }
        if (expressionArray[i] == "/") {
          const evaluation = expressionArray[i - 1] / expressionArray[i + 1];
          expressionArray.splice(i - 1, 3, evaluation);
        }

        // console.log(expressionArray);
      }
    }

    while (expressionArray.includes("+") || expressionArray.includes("-")) {
      for (i = 0; i < expressionArray.length; i++) {
        if (expressionArray[i] == "+") {
          const evaluation =
            Number(expressionArray[i - 1]) + Number(expressionArray[i + 1]);
          expressionArray.splice(i - 1, 3, evaluation);
        }
        if (expressionArray[i] == "-") {
          const evaluation = expressionArray[i - 1] - expressionArray[i + 1];
          expressionArray.splice(i - 1, 3, evaluation);
        }
      }

      console.log(expressionArray);
    }
    inputElement.value="";
    inputElement.value += expressionArray;
  }

  else {
    inputElement.value = "";
  }
}

numbersButtons.forEach((buttonElement) => {
  buttonElement.addEventListener("click", displayButton);
});

operatorsButtons.forEach((operatorElement) => {
  operatorElement.addEventListener("click", displayOperator);
});

actionsButtons.forEach((actionElement) => {
  actionElement.addEventListener("click", evalute);
});
