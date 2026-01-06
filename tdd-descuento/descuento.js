//ETAPA 2 - Implementar la función aplicarDescuento en descuento.js
function aplicarDescuento(monto) {

  if (monto > 300) {
    return monto * 0.9; // aplica 10%
  }

  return monto;
}

module.exports = aplicarDescuento;

//ETAPA 3 - Refactorizar 
function aplicarDescuento(monto) {
  return monto > 300 ? monto * 0.9 : monto;
}

module.exports = aplicarDescuento;