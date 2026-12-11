/**
 * Допоміжні функції для обробки чисел і користувачів.
 */

/**
 * Повертає суму чисел у масиві.
 * Некоректні значення не враховуються.
 * @param {number[]} numbers
 * @returns {number}
 */
export function sumNumbers(numbers) {
    return numbers.reduce((sum, value) => {
        return sum + (Number.isFinite(value) ? value : 0);
    }, 0);
}

/**
 * Повертає квадрати чисел, які більші за 2.
 * @param {number[]} numbers
 * @returns {number[]}
 */
export function getFilteredSquares(numbers) {
    return numbers
        .map((number) => number ** 2)
        .filter((square) => square > 2);
}

/**
 * Форматує інформацію про користувача.
 * @param {{ name?: string, age?: number|string, city?: string }} user
 * @returns {string}
 */
export function formatUser(user = {}) {
    const name = user.name ?? "Невідомо";
    const age = user.age ?? "не вказано";
    const city = user.city ?? "не вказано";

    return `${name} — вік: ${age} — місто: ${city}`;
}

/**
 * Повертає відсортовану копію масиву за зростанням.
 * Початковий масив не змінюється.
 * @param {number[]} numbers
 * @returns {number[]}
 */
export function sortNumbers(numbers) {
    return [...numbers].sort((first, second) => first - second);
}
