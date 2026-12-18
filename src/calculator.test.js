import { describe, it, expect } from 'vitest'
import { add, subtract, multiply, divide, calculate } from './calculator.js'

describe('calculator', () => {
  it('додає два числа', () => {
    expect(add(2, 3)).toBe(5)
  })

  it('віднімає два числа', () => {
    expect(subtract(2, 5)).toBe(-3)
  })

  it('множить два числа', () => {
    expect(multiply(3, 4)).toBe(12)
  })

  it('ділить два числа', () => {
    expect(divide(10, 2)).toBe(5)
  })

  it('ділення на нуль викликає помилку', () => {
    expect(() => divide(10, 0)).toThrow('нуль')
  })

  it('невідома операція викликає помилку', () => {
    expect(() => calculate('power', 2, 3)).toThrow('power')
  })

  it.each([
    ['add', 2, 3, 5],
    ['subtract', 10, 4, 6],
    ['multiply', 3, -2, -6],
    ['divide', 9, 3, 3],
  ])('перевіряє операцію %s', (op, a, b, expected) => {
    expect(calculate(op, a, b)).toBe(expected)
  })
})