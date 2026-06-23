"use strict";
const assert = require('assert');
const { add, subtract, multiply, divide } = require('./calculator');

// Pruebas básicas de operaciones
assert.strictEqual(add(2, 3), 5, 'add(2,3) debe ser 5');
assert.strictEqual(subtract(5, 2), 3, 'subtract(5,2) debe ser 3');
assert.strictEqual(multiply(4, 3), 12, 'multiply(4,3) debe ser 12');
assert.strictEqual(divide(10, 2), 5, 'divide(10,2) debe ser 5');

// Punto flotante
assert.strictEqual(add(0.1, 0.2), 0.30000000000000004, 'suma flotante');

// Validación de tipo (debe lanzar TypeError)
assert.throws(() => add('1', 2), TypeError, 'add debe lanzar TypeError para no-números');
assert.throws(() => subtract(1, '2'), TypeError, 'subtract debe lanzar TypeError para no-números');
assert.throws(() => multiply([], 2), TypeError, 'multiply debe lanzar TypeError para no-números');

// División por cero (debe lanzar RangeError)
assert.throws(() => divide(1, 0), RangeError, 'divide debe lanzar RangeError para divisor 0');

console.log('Todas las pruebas pasaron para calculator.js');

// Ejemplos de uso (descomentar para ejecutar manualmente)
// console.log(add(1,2));
// console.log(subtract(5,3));
// console.log(multiply(6,7));
// console.log(divide(8,2));
