import { getHealthStatus } from '../src/health.js';

test('should return "healthy" when health > 50', () => {
  const character = { name: 'Маг', health: 90 };
  expect(getHealthStatus(character)).toBe('healthy');
});

test('should return "wounded" when 15 <= health <= 50', () => {
  const character = { name: 'Лучник', health: 50 };
  expect(getHealthStatus(character)).toBe('wounded');
});

test('should return "wounded" when health = 15', () => {
  const character = { name: 'Воин', health: 15 };
  expect(getHealthStatus(character)).toBe('wounded');
});

test('should return "critical" when health < 15', () => {
  const character = { name: 'Мечник', health: 10 };
  expect(getHealthStatus(character)).toBe('critical');
});