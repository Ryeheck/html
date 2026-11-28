function getResult(quantity, unit, extra)
{
    const quant = Number(quantity);
    
    if (!Number.isFinite(quant)) {
        console.log("Error: enter the number");
        return 0;
    }
    if (quant <= 0) { 
        console.log("Ошибка: quant is negative or 0");
        return 0;
    }
    if (unit <= 0) {
        console.log("Error: unit is negative or 0");
        return 0;
    }

    let total = quant * unit + extra;
    return total;
}

function costCalc()
{
    let unit = Number(count.value);
    const price = prices[item.value];
    let total = getResult(price, unit, 0);

    return total;
}

console.log(location.href, document.querySelector("#count-items"));
console.log([...document.querySelectorAll("textarea")].map(t => t.id));

const prices = {
    micro:   270,
    provoda: 250,
    uart:    300
}

const form = document.querySelector("form");
const cost = form.querySelector("#cost");

const item = document.querySelector("#item");
item.addEventListener("change", function (event) {
    event.preventDefault();
    cost.value = costCalc();
});

const count = document.querySelector("#count-items");
const countError = document.querySelector("#count-error");
count.addEventListener("change", function (event) {
    event.preventDefault();
    const n = Number(count.value);
    if (count.value.trim() === "" || !Number.isFinite(n)) {
        countError.textContent = "Введите число";
        return;
    } else if (n < 1) {
        countError.textContent = "Минимум 1";
        return;
    } else if (!Number.isInteger(n)) {
        countError.textContent = "Введите целое число";
        return;
    } else
        countError.textContent = "";

    cost.value = costCalc();
});

const send = document.querySelector("#send");
form.addEventListener("submit", function (event) {
    event.preventDefault();
    send.textContent = "Send";
});