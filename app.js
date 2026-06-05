// app.js (versión funcional)
let nombres = [];
let valores = [];

// Captura imperativa (C05) — la mantenemos
function registrarMovimiento() {
  const nombre = prompt('Nombre del movimiento:');
  const tipo = prompt('Tipo (ingreso / gasto):');
  const monto = parseFloat(prompt('Monto:'));

  if (!nombre || (tipo !== 'ingreso' && tipo !== 'gasto') || isNaN(monto) || monto <= 0) {
    alert('Datos inválidos.');
    return;
  }

  const valor = tipo === 'ingreso' ? monto : -monto;
  nombres.push(nombre);
  valores.push(valor);
}

let continuar = 'si';
while (continuar === 'si') {
  registrarMovimiento();
  continuar = prompt('¿Registrar otro movimiento? (si/no):');
}

console.log('Ingresos:', obtenerIngresos(valores));
console.log('Gastos:', obtenerGastos(valores));
console.log('Montos sin signo:', montosAbsolutos(valores));
console.log('Primer gasto > $40:', buscarPrimerGastoMayor(valores, 40));

// Reporte funcional (C06) — todo del archivo functional-utils.js
imprimirReporte(nombres, valores);
console.log('Promedio de ingresos: $' + promedioIngresos(valores).toFixed(2));

// Logro 1 — Estadística
console.log('Mediana: $' + mediana(valores).toFixed(2));
console.log('Desviación estándar: $' + desviacionEstandar(valores).toFixed(2));

// Logro 2 — Categorización
console.log('Categorías por monto:', categorizarPorMonto(valores));
