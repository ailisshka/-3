// 1. Простая функция
function greet(name) {
    return "Привет, " + name + "!";
}

console.log(greet("Айли"));

// 2. Функция с аргументами
function sum(a, b) {
    return a + b;
}

console.log(sum(3, 5));
console.log(sum(10, 20));

// 3. Функция без return
function showMessage() {
    alert("Функция сработала!");
}

window.addEventListener("load", showMessage);

// 4. Клик по кнопке
const btn1 = document.getElementById("btn1");
btn1.addEventListener("click", function () {
    alert("Кнопка нажата!");
});

// 5. Hover
const hoverText = document.getElementById("hoverText");

hoverText.addEventListener("mouseover", function () {
    hoverText.style.color = "red";
});

hoverText.addEventListener("mouseout", function () {
    hoverText.style.color = "black";
});

// 6. Счётчик кликов
let count = 0;
const countBtn = document.getElementById("countBtn");
const clickCount = document.getElementById("clickCount");

countBtn.addEventListener("click", function () {
    count++;
    clickCount.textContent = count;
});

// 7. Input событие
const textInput = document.getElementById("textInput");
const outputText = document.getElementById("outputText");

textInput.addEventListener("input", function () {
    outputText.textContent = textInput.value;
});

// 8. Функция с параметром
function showAlert(msg) {
    alert(msg);
}

const alertBtn = document.getElementById("alertBtn");
alertBtn.addEventListener("click", function () {
    showAlert("Это сообщение из функции");
});

// 9. Смена класса
const colorBox = document.getElementById("colorBox");

colorBox.addEventListener("click", function () {
    colorBox.classList.toggle("red");
});

// 10. Сумма чисел
const sumBtn = document.getElementById("sumBtn");
const sumResult = document.getElementById("sumResult");

sumBtn.addEventListener("click", function () {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);
    sumResult.textContent = a + b;
});


// 11. Создание элементов
function createBox(color) {
    const box = document.createElement("div");
    box.className = "box";
    box.style.backgroundColor = color;
    document.getElementById("boxes").appendChild(box);
}

document.getElementById("redBtn").addEventListener("click", function () {
    createBox("red");
});

document.getElementById("greenBtn").addEventListener("click", function () {
    createBox("green");
});

document.getElementById("blueBtn").addEventListener("click", function () {
    createBox("blue");
});

// 12. Делегирование
const list = document.getElementById("list");

list.addEventListener("click", function (event) {
    if (event.target.tagName === "LI") {
        alert(event.target.textContent);
    }
});

// 13. Таймер
let timerValue = 0;
let timerId = null;
const timerText = document.getElementById("timer");

document.getElementById("startBtn").addEventListener("click", function () {
    if (!timerId) {
        timerId = setInterval(function () {
            timerValue++;
            timerText.textContent = timerValue;
        }, 1000);
    }
});

document.getElementById("stopBtn").addEventListener("click", function () {
    clearInterval(timerId);
    timerId = null;
});

// 14. Проверка email
const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", function () {
    const email = document.getElementById("emailInput").value;

    if (email.includes("@")) {
        alert("Email принят");
    } else {
        alert("Ошибка: нет символа @");
    }
});

// 15. Угадай число
const secretNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 0;

document.getElementById("guessBtn").addEventListener("click", function () {
    const guess = Number(document.getElementById("guessInput").value);
    const hint = document.getElementById("hint");
    attempts++;

    if (guess < secretNumber) {
        hint.textContent = "Больше";
    } else if (guess > secretNumber) {
        hint.textContent = "Меньше";
    } else {
        hint.textContent = "Угадал! Попыток: " + attempts;
    }
});
