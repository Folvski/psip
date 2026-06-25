// math.js
// Функция для вычисления формулы из задания 4

function calculateFormula(x, a) {
    // Формула: Y = a/(x^2 - 1.5) + sqrt(a + x)
    // Проверяем, чтобы знаменатель не был равен нулю
    const denominator = Math.pow(x, 2) - 1.5;
    if (denominator === 0) {
        return Infinity; // Деление на ноль
    }
    
    // Проверяем, чтобы подкоренное выражение было неотрицательным
    const underRoot = a + x;
    if (underRoot < 0) {
        return NaN; // Отрицательное число под корнем
    }
    
    // Вычисляем результат
    const firstPart = a / denominator;
    const secondPart = Math.sqrt(underRoot);
    const result = firstPart + secondPart;
    
    return result;
}

// Дополнительные математические функции (для расширения)
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

console.log("✅ math.js загружен!");