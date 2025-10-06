import { getLevel } from '../src/level.js';
import fetchData from '../src/http.js';

jest.mock('../src/http.js');

test('should return level message when status is ok', () => {
  fetchData.mockReturnValue({ status: 'ok', level: 10 });

  const result = getLevel('123');
  expect(result).toBe('Ваш текущий уровень: 10');
  expect(fetchData).toHaveBeenCalledWith('https://server/user/123');
});

test('should return fallback message when status is not ok', () => {
  fetchData.mockReturnValue({ status: 'error', level: null });

  const result = getLevel('456');
  expect(result).toBe('Информация об уровне временно недоступна');
});

test('should handle empty response', () => {
  fetchData.mockReturnValue({});

  const result = getLevel('789');
  expect(result).toBe('Информация об уровне временно недоступна');
});