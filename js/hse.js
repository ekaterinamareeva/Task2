fetch("./data/hse.json") //загружаем данные, потом преобразуем в массивы
    .then(response => response.json())
    .then(({ program, people }) => {
        document.title = program.title; // название в заголовок сайта, ищем его в json
        document.querySelector("#program-title").textContent = program.title;
        document.querySelector("#program-description").textContent = program.description; //берем эл-т описани и вставляем в html
        document.querySelector("#programUrl").href = program.programUrl;

        document.querySelector("#people-list").innerHTML = people //находим HTML эл-т внутри которого должны появиться карточки.
            // перебираем все эл-ты массива
            .map(person => `
                <div class="album-card">
                    <img src="${person.photo}" class="album-img" alt="${person.alt}">
                        <div class="card-body">
                            <p class="album-artist">${person.role}</p>
                            <h6 class="album-title">${person.name}</h6>
                            <a href="mailto:${person.email}">${person.email}</a> 
                            <a href="${person.siteUrl}" target="_blank"><br>Узнать больше...</a>
                        </div>
                </div>
            `)
            .join("");
    })
    .catch(error => console.error("Не удалось загрузить данные программы:", error));

//mailto - открываем почту