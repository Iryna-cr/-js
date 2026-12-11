import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

import {
    formatUser,
    getFilteredSquares,
    sortNumbers,
    sumNumbers,
} from "./utils.js";

const DATA_FILE = fileURLToPath(new URL("../data.txt", import.meta.url));

/**
 * Зчитує числа з текстового файлу, розділені комами.
 * @param {string} filePath
 * @returns {Promise<number[]>}
 */
async function readNumbers(filePath) {
    const content = await readFile(filePath, "utf8");

    return content
        .split(",")
        .map((value) => Number(value.trim()))
        .filter((value) => Number.isFinite(value));
}

/**
 * Послідовно виконує демонстраційні асинхронні кроки.
 * @returns {Promise<void>}
 */
async function runSteps() {
    const steps = ["Крок 1", "Крок 2", "Крок 3", "Крок 4"];

    for (const step of steps) {
        console.log(step);
        await new Promise((resolve) => setTimeout(resolve, 100));
    }
}

/**
 * Основна функція програми.
 * @returns {Promise<void>}
 */
async function main() {
    console.log("Запуск програми");

    try {
        const numbers = await readNumbers(DATA_FILE);
        const total = sumNumbers(numbers);
        const sortedNumbers = sortNumbers(numbers);
        const filteredSquares = getFilteredSquares(numbers);

        const users = [
            { name: "Іван", age: 30, city: "Київ" },
            { name: "Ольга", age: 25 },
            { name: "Степан", age: 41, city: "Львів" },
        ];

        const userDescriptions = users.map(formatUser);

        console.log("Початкові числа:", numbers);
        console.log("Сума чисел:", total);
        console.log("Відсортовані числа:", sortedNumbers);
        console.log("Квадрати чисел, більші за 2:", filteredSquares);
        console.log("Користувачі:");
        userDescriptions.forEach((description) => console.log(`- ${description}`));

        await runSteps();
        console.log("Роботу програми завершено.");
    } catch (error) {
        console.error("Не вдалося виконати програму:", error.message);
        process.exitCode = 1;
    }
}

main();
