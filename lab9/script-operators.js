// script-operators.js
// Демонстрация всех операторов JavaScript

// Получаем элемент для вывода результатов
const outputDiv = document.getElementById('output');

// Функция для добавления результатов в HTML
function addResult(text, isResult = true) {
    const p = document.createElement('p');
    if (isResult) {
        p.style.color = '#2c3e50';
        p.style.fontWeight = 'bold';
        p.style.margin = '8px 0';
        p.style.padding = '6px 12px';
        p.style.backgroundColor = '#ecf0f1';
        p.style.borderRadius = '6px';
    } else {
        p.style.color = '#7f8c8d';
        p.style.fontSize = '14px';
        p.style.margin = '4px 0';
    }
    p.textContent = text;
    outputDiv.appendChild(p);
}

// 1. Условный оператор if/else
let age = 16;
let status;
if (age >= 18) {
    status = 'Совершеннолетний';
} else {
    status = 'Несовершеннолетний';
}
addResult(`if/else (${age} лет): ${status}`);

// 2. Оператор switch
let day = 3;
let dayName;
switch(day) {
    case 1: dayName = 'Понедельник'; break;
    case 2: dayName = 'Вторник'; break;
    case 3: dayName = 'Среда'; break;
    case 4: dayName = 'Четверг'; break;
    case 5: dayName = 'Пятница'; break;
    case 6: dayName = 'Суббота'; break;
    case 7: dayName = 'Воскресенье'; break;
    default: dayName = 'Неверный день';
}
addResult(`switch (день ${day}): ${dayName}`);

// 3. Цикл for с break и continue
let resultArray = [];
for (let i = 1; i <= 7; i++) {
    if (i === 4) continue; // пропускаем 4
    if (i > 7) break;
    resultArray.push(i);
}
addResult(`for + break/continue: [${resultArray.join(', ')}]`);

// 4. Цикл while
let count = 3;
let whileResult = [];
while (count > 0) {
    whileResult.push(count);
    count--;
}
addResult(`while: [${whileResult.join(', ')}]`);

// 5. Цикл do...while
let steps = 0;
let num = 1;
do {
    num *= 2;
    steps++;
} while (num < 10);
addResult(`do...while: шагов = ${steps}`);

// Добавляем разделитель для красоты
const hr = document.createElement('hr');
hr.style.margin = '20px 0';
hr.style.border = '1px solid #bdc3c7';
outputDiv.appendChild(hr);

// Выводим информацию о выполненном коде
const info = document.createElement('p');
info.style.color = '#3498db';
info.style.fontStyle = 'italic';
info.style.fontSize = '14px';
info.textContent = '✅ Все операторы JavaScript успешно выполнены!';
outputDiv.appendChild(info);