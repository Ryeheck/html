function filterByText(items, query)
{
    const norm = query.trim().toLowerCase();
    if (norm === "")  return items;
    return items.filter(item => item.name.toLowerCase().includes(norm));
}

function renderCatalog(items)
{
    catalogList.replaceChildren();
    for (const item of items)
    {
        const card = document.createElement("article");
        card.className = "item-text";
        
        const title = document.createElement("strong");
        title.textContent = item.name;
        
        const place = document.createElement("p");
        place.className = "p-red";
        place.textContent = item.place

        const specs = document.createElement("p");
        specs.className = "p-yellow";
        specs.textContent = item.specs;

        const image = document.createElement("img");
        image.alt = item.name;
        image.src = item.image;
        image.width = 150;

        card.append(title, place, specs, image);
        catalogList.append(card);
    }
    if (items.length === 0)  status.textContent = "Ничего не найдено";
    else                     status.textContent = "Найдено: " + items.length + " из " + catalog.length;
}

const item1 = {
    id: 1,
    name: "Поэтический вечер",
    place: "Зал 3",
    specs: "Чтение и разбор",
    image: "../images/MainScreen.png"
};
const item2 = {
    id: 2,
    name: "Aкустический вечер",
    place: "Зал 1",
    specs: "Сцена и звук",
    image: "../images/item2.png"
};
const item3 = {
    id: 3,
    name: "Кино и что то еще",
    place: "Зал 2",
    specs: "Кино",
    image: "../images/item3.png"
};

const catalog = [item1, item2, item3];

const catalogList = document.querySelector("#catalog-list");
const status = document.querySelector("#status");

const searchInput = document.querySelector("#search");
searchInput.addEventListener("input", function () {
    const found = filterByText(catalog, searchInput.value);
    renderCatalog(found);
});