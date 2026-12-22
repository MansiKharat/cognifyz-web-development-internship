
// ===================================
// 1. BUTTON COLOUR CHANGER
// ===================================

const colorButton = document.getElementById("colorButton");

const colors = [
    "#7357e8",
    "#e85d75",
    "#159b83",
    "#e99b36",
    "#3478d4"
];

let currentColor = 0;

colorButton.addEventListener("click", function () {

    currentColor = (currentColor + 1) % colors.length;

    colorButton.style.backgroundColor = colors[currentColor];

    colorButton.textContent = "Colour Changed!";

});


// ===================================
// 2. TIME-BASED GREETING ALERT
// ===================================

const greetingButton = document.getElementById("greetingButton");

greetingButton.addEventListener("click", function () {

    const currentHour = new Date().getHours();

    let greeting;

    if (currentHour >= 5 && currentHour < 12) {

        greeting = "Good Morning! Have a wonderful day!";

    } else if (currentHour >= 12 && currentHour < 17) {

        greeting = "Good Afternoon! Keep learning and growing!";

    } else if (currentHour >= 17 && currentHour < 21) {

        greeting = "Good Evening! Hope you had a great day!";

    } else {

        greeting = "Good Night! Time to relax and recharge!";

    }

    alert(greeting);

});


// ===================================
// 3. ADDITION CALCULATOR
// ===================================

const numberOne = document.getElementById("numberOne");
const numberTwo = document.getElementById("numberTwo");

const calculateButton = document.getElementById("calculateButton");
const resetButton = document.getElementById("resetButton");

const result = document.getElementById("result");

calculateButton.addEventListener("click", function () {

    const firstValue = numberOne.value.trim();
    const secondValue = numberTwo.value.trim();

    // Check whether both inputs are filled

    if (firstValue === "" || secondValue === "") {

        result.textContent = "Enter both numbers";
        return;

    }

    const firstNumber = Number(firstValue);
    const secondNumber = Number(secondValue);

    // Check for valid numbers

    if (!Number.isFinite(firstNumber) ||
        !Number.isFinite(secondNumber)) {

        result.textContent = "Invalid input";
        return;

    }

    // Perform addition

    const sum = firstNumber + secondNumber;

    result.textContent = sum;

});


// ===================================
// 4. RESET CALCULATOR
// ===================================

resetButton.addEventListener("click", function () {

    numberOne.value = "";
    numberTwo.value = "";

    result.textContent = "0";

});
