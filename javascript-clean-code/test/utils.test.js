import test from "node:test";
import assert from "node:assert/strict";

import {
    formatUser,
    getFilteredSquares,
    sortNumbers,
    sumNumbers,
} from "../src/utils.js";

test("sumNumbers обчислює суму чисел", () => {
    assert.equal(sumNumbers([1, 2, 3, 4]), 10);
});

test("sumNumbers повертає 0 для порожнього масиву", () => {
    assert.equal(sumNumbers([]), 0);
});

test("getFilteredSquares повертає квадрати більші за 2", () => {
    assert.deepEqual(getFilteredSquares([1, 2, 3]), [4, 9]);
});

test("sortNumbers сортує копію масиву та не змінює оригінал", () => {
    const input = [3, 1, 2];
    assert.deepEqual(sortNumbers(input), [1, 2, 3]);
    assert.deepEqual(input, [3, 1, 2]);
});

test("formatUser використовує значення за замовчуванням", () => {
    assert.equal(
        formatUser({ name: "Ольга", age: 25 }),
        "Ольга — вік: 25 — місто: не вказано"
    );
});
