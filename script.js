const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");

let current = "0";
let previous = null;
let operator = null;
let justEvaluated = false;

const opMap = {
    "÷": "/",
    "×": "*",
    "−": "-",
    "+": "+"
};

/* ===============================
   Format Number
================================= */

function formatNumber(value){

    if(value === "Error") return value;

    const parts = value.split(".");

    const integer = parts[0];

    const decimal = parts[1];

    const formatted = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    return decimal !== undefined
        ? formatted + "." + decimal
        : formatted;

}

/* ===============================
   Update Display
================================= */

function updateScreen(){

    resultEl.textContent = formatNumber(current);

    if(operator && previous !== null){

        expressionEl.textContent =
            `${formatNumber(previous)} ${operator}`;

    }else{

        expressionEl.textContent = "";

    }

    document.querySelectorAll(".op").forEach(btn=>{

        btn.classList.toggle(
            "active",
            btn.dataset.op === operator
        );

    });

}

/* ===============================
   Number Input
================================= */

function inputNumber(num){

    if(justEvaluated){

        current = num === "." ? "0." : num;

        justEvaluated = false;

        updateScreen();

        return;

    }

    if(num === "."){

        if(current.includes(".")) return;

        current += ".";

    }else{

        current = current === "0"
            ? num
            : current + num;

    }

    updateScreen();

}

/* ===============================
   Operator
================================= */

function inputOperator(op){

    if(operator && previous !== null && !justEvaluated){

        compute();

    }

    previous = current;

    operator = op;

    current = "0";

    justEvaluated = false;

    updateScreen();

}

/* ===============================
   Calculate
================================= */

function compute(){

    if(operator === null || previous === null) return;

    const a = parseFloat(previous);

    const b = parseFloat(current);

    let result;

    switch(opMap[operator]){

        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            result = b === 0
                ? NaN
                : a / b;
            break;

    }

    current = Number.isNaN(result)
        ? "Error"
        : trimResult(result);

    previous = null;

    operator = null;

    justEvaluated = true;

    updateScreen();

}

/* ===============================
   Trim Long Numbers
================================= */

function trimResult(number){

    if(!isFinite(number)) return "Error";

    let str = number.toString();

    if(str.includes("e")){

        str = number
            .toFixed(10)
            .replace(/0+$/,"")
            .replace(/\.$/,"");

    }

    if(str.length > 14){

        str = parseFloat(
            number.toPrecision(10)
        ).toString();

    }

    return str;

}

/* ===============================
   Clear
================================= */

function clearAll(){

    current = "0";

    previous = null;

    operator = null;

    justEvaluated = false;

    updateScreen();

}

/* ===============================
   +/- Button
================================= */

function toggleSign(){

    if(current === "0") return;

    current = current.startsWith("-")
        ? current.substring(1)
        : "-" + current;

    updateScreen();

}

/* ===============================
   Percent
================================= */

function percent(){

    current = trimResult(parseFloat(current)/100);

    updateScreen();

}

/* ===============================
   Mouse Events
================================= */

document.querySelectorAll("[data-num]").forEach(button=>{

    button.addEventListener("click",()=>{

        inputNumber(button.dataset.num);

    });

});

document.querySelectorAll("[data-op]").forEach(button=>{

    button.addEventListener("click",()=>{

        inputOperator(button.dataset.op);

    });

});

document
.querySelector('[data-action="equals"]')
.addEventListener("click",compute);

document
.querySelector('[data-action="clear"]')
.addEventListener("click",clearAll);

document
.querySelector('[data-action="sign"]')
.addEventListener("click",toggleSign);

document
.querySelector('[data-action="percent"]')
.addEventListener("click",percent);

/* ===============================
   Keyboard Support
================================= */

window.addEventListener("keydown",(e)=>{

    if(e.key >= "0" && e.key <= "9"){

        inputNumber(e.key);

    }

    else if(e.key === "."){

        inputNumber(".");

    }

    else if(e.key === "+"){

        inputOperator("+");

    }

    else if(e.key === "-"){

        inputOperator("−");

    }

    else if(e.key === "*"){

        inputOperator("×");

    }

    else if(e.key === "/"){

        e.preventDefault();

        inputOperator("÷");

    }

    else if(e.key === "Enter" || e.key === "="){

        e.preventDefault();

        compute();

    }

    else if(e.key === "Escape"){

        clearAll();

    }

    else if(e.key === "%"){

        percent();

    }

    else if(e.key === "Backspace"){

        current = current.length > 1
            ? current.slice(0,-1)
            : "0";

        updateScreen();

    }

});

/* ===============================
   Initial Display
================================= */

updateScreen();