const { soma } = require('../src/soma');

test('deve somar 2 + 3 corretamente', () => {
  expect(soma(2, 3)).toBe(5);
});
