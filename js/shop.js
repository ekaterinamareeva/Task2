fetch("./data/shop.json")//Обращаемся к файлу c альбомами
    .then(response => response.json()) //Получаем содержимое файла и преобразуем его в массив JavaScript.
    .then(data => { //создаём HTML-карточки товаров
        document.querySelector("#node_for_insert").innerHTML = data //находим в html список, куда добавляем товары
            // помещаем внутрь html альбомы из дата, создаем карточку, эл-ты внутри карточки вертикально
            .map(product => `
    <li class="album-card"> 
        <img class="album-img"
             src="${product.img}" alt="${product.title}">
        <h6 class="album-title">${product.title}</h6>
        <p class="album-artist">${product.artist}</p>
        <p class="album-price>Цена": ${product.price} р.</p>
        <input type="hidden" name="vendor_code" value="${product.vendor_code}">
        <p class="album-order">Количество:
            <input type="number" name="amount" value="0" min="0">
        </p>
    </li>
`)
            .join("");
    })
.catch(error => console.error("Не удалось загрузить каталог товаров:", error));