let mainState;

const pb = new PocketBase('http://127.0.0.1:8090');

async function getVacancies() {
    try {
        const records = await pb.collection('vacancies').getFullList({
            filter: 'active != false',
        });

        mainState = records;

        console.log('Данные получены:', records);
        
        records.forEach(item => {
            let img_url = pb.files.getURL(item, item.img);
            createVacancy(item.id, item.title, item.description, img_url);
        });

        initClickEvents();
        
    } catch (error) {
        console.error('Ошибка запроса:', error.message);
    }
}

getVacancies();

const VACANCY_CONTAINER = document.getElementById("vacancy-list");

function createVacancy(id, title, description, img){
    let obj = `
        <div class="vacancy-item">
            <div class="img" style="background-image: url(${img});'"></div>
                <div class="content">
                    <div class="item-title">${title}</div>
                    <div class="short-description">${description}</div>
                    <button class="vacancy-btn" data-id="${id}">Open</button>
                </div>
        </div>
    `
    VACANCY_CONTAINER.innerHTML += obj;
}


function initClickEvents() {
    const container = document.querySelector('.vacancy-list');

    container.addEventListener('click', (event) => {

        if (event.target.classList.contains('vacancy-btn')) {
            const id = event.target.getAttribute('data-id');
            
            const vacancyData = mainState.find(item => item.id === id);
            
            if (vacancyData) {
                showPopup(vacancyData);
                console.log(vacancyData);
            }
        }
    });
}

function showPopup(data) {
    Swal.fire({
        title: data.title,
        html: `
            <div style="text-align: left;">
                <img src="${pb.files.getUrl(data, data.img)}" style="width:100%; border-radius:10px;">
                <p>${data.description}</p>
                <hr>
                <p><strong>Зарплата:</strong> 600$</p>
            </div>
        `,
        confirmButtonText: 'Откликнуться',
        showCloseButton: true
    });
}