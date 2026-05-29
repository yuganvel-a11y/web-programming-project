// CALCULATOR

function add(){

    let n1 = Number(document.getElementById("num1").value);

    let n2 = Number(document.getElementById("num2").value);

    let result = n1 + n2;

    document.getElementById("calcResult").innerHTML =
    "Result: " + result;
}

function subtract(){

    let n1 = Number(document.getElementById("num1").value);

    let n2 = Number(document.getElementById("num2").value);

    let result = n1 - n2;

    document.getElementById("calcResult").innerHTML =
    "Result: " + result;
}

function multiply(){

    let n1 = Number(document.getElementById("num1").value);

    let n2 = Number(document.getElementById("num2").value);

    let result = n1 * n2;

    document.getElementById("calcResult").innerHTML =
    "Result: " + result;
}

function divide(){

    let n1 = Number(document.getElementById("num1").value);

    let n2 = Number(document.getElementById("num2").value);

    let result = n1 / n2;

    document.getElementById("calcResult").innerHTML =
    "Result: " + result;
}

// BMI CHECKER

function calculateBMI(){

    let weight = Number(document.getElementById("weight").value);

    let height = Number(document.getElementById("height").value);

    let bmi = weight / (height * height);

    document.getElementById("bmiResult").innerHTML =
    "Your BMI is " + bmi.toFixed(2);
}

// TAX CALCULATOR

function calculateTax(){

    let income = Number(document.getElementById("income").value);

    let tax = income * 0.05;

    document.getElementById("taxResult").innerHTML =
    "Estimated Tax: RM " + tax.toFixed(2);
}

// UNIT CONVERTER

function cmToM(){

    let value = Number(document.getElementById("unitValue").value);

    let result = value / 100;

    document.getElementById("unitResult").innerHTML =
    result + " metre";
}

function mToCm(){

    let value = Number(document.getElementById("unitValue").value);

    let result = value * 100;

    document.getElementById("unitResult").innerHTML =
    result + " cm";
}

function mToKm(){

    let value = Number(document.getElementById("unitValue").value);

    let result = value / 1000;

    document.getElementById("unitResult").innerHTML =
    result + " km";
}

function kmToM(){

    let value = Number(document.getElementById("unitValue").value);

    let result = value * 1000;

    document.getElementById("unitResult").innerHTML =
    result + " metre";
}