// --- СПИСОК ЖИВОТНЫХ (5 штук) ---
const MASSIV = [
    "Kangaroo",
    "Koala",
    "Wombat",
    "Dingo",
    "Emu"
];

// --- Красивые названия для отображения ---
const DISPLAY_NAMES = {
    "Kangaroo": "Кенгуру",
    "Koala": "Коала",
    "Wombat": "Вомбат",
    "Dingo": "Динго",
    "Emu": "Эму"
};

// --- Игровые переменные ---
let score = 0;
let itemsFound = 0;
let startTime = Date.now();
let timerInterval;
let foundItems = [];
let gameEnded = false;

// --- Инициализация игры ---
function initGame() {
    const itemsList = document.getElementById('items-list');
    itemsList.innerHTML = '';
    
    // Создаем список для отображения
    MASSIV.forEach(animal => {
        const itemElement = document.createElement('div');
        itemElement.className = 'item-to-find';
        itemElement.id = `item-${animal}`;
        itemElement.textContent = DISPLAY_NAMES[animal] || animal;
        itemsList.appendChild(itemElement);
    });

    // Добавляем обработчики на каждое животное
    MASSIV.forEach(animal => {
        const img = document.getElementById(animal);
        if (img) {
            img.removeEventListener('click', handleClick);
            img.addEventListener('click', handleClick);
        }
    });

    // Сброс состояния
    if (timerInterval) clearInterval(timerInterval);
    startTime = Date.now();
    timerInterval = setInterval(updateTimer, 1000);
    
    score = 0;
    itemsFound = 0;
    foundItems = [];
    gameEnded = false;
    
    document.getElementById('score-value').textContent = '0';
    document.getElementById('items-left-value').textContent = MASSIV.length;
    document.getElementById('timer-value').textContent = '0';
    document.getElementById('message').textContent = '🐾 Найди всех животных!';
    document.getElementById('message').style.color = '#fadf8a';

    // Сброс визуального состояния
    MASSIV.forEach(animal => {
        const img = document.getElementById(animal);
        if (img) {
            img.style.opacity = '1';
            img.style.filter = 'none';
            img.style.cursor = 'pointer';
            img.style.transform = 'scale(1)';
        }
        const listItem = document.getElementById(`item-${animal}`);
        if (listItem) {
            listItem.className = 'item-to-find';
        }
    });
}

// --- Обработчик клика по животному ---
function handleClick(e) {
    if (gameEnded) return;
    
    const animal = e.currentTarget.id;
    if (foundItems.includes(animal)) return;

    // Находим животное
    foundItems.push(animal);
    itemsFound++;
    score += 100;
    
    // Обновляем интерфейс
    document.getElementById('score-value').textContent = score;
    document.getElementById('items-left-value').textContent = MASSIV.length - itemsFound;

    // Отмечаем в списке
    const listItem = document.getElementById(`item-${animal}`);
    if (listItem) {
        listItem.classList.remove('item-to-find');
        listItem.classList.add('item-found');
    }

    // Визуальный эффект на картинке
    const img = document.getElementById(animal);
    if (img) {
        img.style.opacity = '0.6';
        img.style.filter = 'grayscale(0.8) sepia(0.3)';
        img.style.cursor = 'default';
        img.style.transform = 'scale(0.92)';
    }

    // Показываем сообщение
    showMessage(`✅ Найден: ${DISPLAY_NAMES[animal] || animal}! +100 очков`);

    // Проверка победы
    if (itemsFound === MASSIV.length) {
        endGame();
    }
}

// --- Обновление таймера ---
function updateTimer() {
    if (!gameEnded) {
        const currentTime = Math.floor((Date.now() - startTime) / 1000);
        document.getElementById('timer-value').textContent = currentTime;
    }
}

// --- Показ сообщения ---
function showMessage(text) {
    const msg = document.getElementById('message');
    msg.textContent = text;
    msg.style.color = '#fadf8a';
    
    clearTimeout(msg._timeout);
    if (!gameEnded) {
        msg._timeout = setTimeout(() => {
            if (!gameEnded) {
                msg.textContent = '🐾 Ищем дальше!';
            }
        }, 2500);
    }
}

// --- Конец игры ---
function endGame() {
    gameEnded = true;
    clearInterval(timerInterval);
    
    const finalTime = Math.floor((Date.now() - startTime) / 1000);
    const timeBonus = Math.max(0, 300 - finalTime) * 10;
    score += timeBonus;
    
    document.getElementById('score-value').textContent = score;
    
    const msg = document.getElementById('message');
    msg.textContent = `🎉 Поздравляем! Все животные найдены за ${finalTime} сек! Бонус: +${timeBonus} очков! 🎉`;
    msg.style.color = '#fcee8f';
    msg.style.fontSize = '1.6rem';

    // Делаем всех неактивными
    MASSIV.forEach(animal => {
        const img = document.getElementById(animal);
        if (img) img.style.cursor = 'default';
    });
}

// --- Запуск при загрузке ---
document.addEventListener('DOMContentLoaded', initGame);