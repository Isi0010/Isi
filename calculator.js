"use strict";
/**
 * Calculadora simple con funciones puras: add, subtract, multiply, divide.
 * Todas las funciones validan el tipo de los argumentos usando `typeof` y lanzan
 * `TypeError` cuando los argumentos no son números. `divide` lanza `RangeError`
 * cuando el divisor es 0.
 * @module calculator
 */

/**
 * Valida que un valor sea un número.
 * @private
 * @param {*} value - Valor a validar.
 * @param {string} name - Nombre del parámetro para el mensaje de error.
 * @throws {TypeError} Si `value` no es de tipo 'number'.
 */
function _validateNumber(value, name) {
  if (typeof value !== 'number') {
    throw new TypeError(`${name} debe ser un número`);
  }
}

/**
 * Suma dos números.
 * @param {number} a - Primer sumando.
 * @param {number} b - Segundo sumando.
 * @returns {number} Suma de `a` y `b`.
 * @throws {TypeError} Si alguno de los argumentos no es un número.
 * @example
 * const { add } = require('./calculator');
 * console.log(add(2, 3)); // 5
 */
function add(a, b) {
  _validateNumber(a, 'a');
  _validateNumber(b, 'b');
  return a + b;
}

/**
 * Resta dos números.
 * @param {number} a - Minuendo.
 * @param {number} b - Sustraendo.
 * @returns {number} Resultado de `a - b`.
 * @throws {TypeError} Si alguno de los argumentos no es un número.
 * @example
 * const { subtract } = require('./calculator');
 * console.log(subtract(5, 2)); // 3
 */
function subtract(a, b) {
  _validateNumber(a, 'a');
  _validateNumber(b, 'b');
  return a - b;
}

/**
 * Multiplica dos números.
 * @param {number} a - Primer factor.
 * @param {number} b - Segundo factor.
 * @returns {number} Producto de `a` y `b`.
 * @throws {TypeError} Si alguno de los argumentos no es un número.
 * @example
 * const { multiply } = require('./calculator');
 * console.log(multiply(4, 3)); // 12
 */
function multiply(a, b) {
  _validateNumber(a, 'a');
  _validateNumber(b, 'b');
  return a * b;
}

/**
 * Divide dos números.
 * @param {number} a - Dividendo.
 * @param {number} b - Divisor.
 * @returns {number} Resultado de `a / b`.
 * @throws {TypeError} Si alguno de los argumentos no es un número.
 * @throws {RangeError} Si `b` (divisor) es 0.
 * @example
 * const { divide } = require('./calculator');
 * console.log(divide(10, 2)); // 5
 */
function divide(a, b) {
  _validateNumber(a, 'a');
  _validateNumber(b, 'b');
  if (b === 0) {
    throw new RangeError('el divisor (b) no debe ser 0');
  }
  return a / b;
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
};
