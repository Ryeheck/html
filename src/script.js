function getResult(quantity, unit, extra)
{
    if (quantity.trim() == "") {
        console.log("Ошибка: укажите количество");
        return NaN;
    }

    const quant = Number(quantity);
    
    if (!Number.isFinite(quant)) {
        console.log("Error: enter the number");
        return NaN;
    }
    if (quant <= 0) { 
        console.log("Ошибка: quant is negative or 0");
        return NaN;
    }
    if (unit <= 0) {
        console.log("Error: unit is negative or 0");
        return NaN;
    }

    let total = quant * unit + extra;
    return total;
}

itemName = "Поэт круг"
quantityTxt = "4";
unitVal = 270;
extraVal = 80;

let total = getResult("fwewgre", 270, 80);
console.log(total);