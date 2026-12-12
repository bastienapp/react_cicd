import { describe, expect, it } from 'vitest';
import { celsiusToFahrenheit, fahrenheitToCelsius } from '../utils/temperature.js';

describe('Celsius vers Fahrenheit', () => {
  it('convertit le point de congélation', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
  });

  it('convertit le point d’ébullition', () => {
    expect(celsiusToFahrenheit(100)).toBe(212);
  });

  it('convertit une température négative', () => {
    expect(celsiusToFahrenheit(-40)).toBe(-40);
  });
});

describe('Fahrenheit vers Celsius', () => {
  it('convertit le point de congélation', () => {
    expect(fahrenheitToCelsius(32)).toBe(0);
  });

  it('convertit le point d’ébullition', () => {
    expect(fahrenheitToCelsius(212)).toBe(100);
  });

  it('convertit une température décimale', () => {
    expect(fahrenheitToCelsius(98.6)).toBeCloseTo(37);
  });
});
