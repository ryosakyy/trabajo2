const aplicarDescuento = require('./descuento');

// Si el monto es mayor a 300, aplica 10%
// Si es 300 o menor, devuelve el mismo monto

test('aplica 10% si el monto es mayor a 300', () => {
  expect(aplicarDescuento(400)).toBe(360);
});

test('no aplica descuento si el monto es 300 o menor', () => {
  expect(aplicarDescuento(300)).toBe(300);
});
