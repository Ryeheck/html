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

const item1 = {
    id: 1,
    name: "Поэтический круг",
    place: "Зал 3",
    specs: "Чтение и разбор"
};
const item2 = {
    id: 2,
    name: "Aкустический вечер",
    place: "Зал 1",
    specs: "Сцена и звук"
};
const item3 = {
    id: 3,
    name: "daefea",
    place: "deafef",
    specs: "fefg"
};

const arr = [item1, item2, item3];

something(arr, "Поэтический круг", "4", 270, 80);