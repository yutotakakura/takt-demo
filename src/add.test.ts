import { describe, expect, it } from 'vitest'
import { add } from './add.js'

describe('add', () => {
  it('should return the sum of two positive numbers', () => {
    const a = 2
    const b = 3
    const result = add(a, b)
    expect(result).toBe(5)
  })

  it('should return the sum when one operand is zero', () => {
    const a = 7
    const b = 0
    const result = add(a, b)
    expect(result).toBe(7)
  })

  it('should return the sum of two negative numbers', () => {
    const a = -4
    const b = -6
    const result = add(a, b)
    expect(result).toBe(-10)
  })

  it('should return zero when a positive and its inverse are summed', () => {
    const a = 5
    const b = -5
    const result = add(a, b)
    expect(result).toBe(0)
  })
})
