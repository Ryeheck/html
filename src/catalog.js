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


function something(arr, selectedName, quantity, unit, extra)
{
    console.log("Записей:", arr.length);
    
    let count = 1;
    for (const item of arr)
    {
        console.log(count + ". " + item.name);
        console.log("Хар-кa:", item.place);
        console.log("Описание:", item.specs);
    
        if (item.name == selectedName) {
            console.log("Выбрано:", selectedName);
    
            let total = getResult(quantity, unit, extra);
            if (!total) {
                console.log("Error");
            }
            console.log("Итого:", total);
        }
        count++;
    }
}

function renderNames()
{
    nameList.replaceChildren();
    for (const item of catalog)
    {
        const line = document.createElement("li");
        line.textContent = item.name;
        nameList.append(line);
    }
}