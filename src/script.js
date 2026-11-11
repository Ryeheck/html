function getResult(quantity, unit, extra)
{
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