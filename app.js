const miPresupuesto = new Presupuesto();
miPresupuesto.agregar(new Movimiento('Salario', 'ingreso', 3000));
miPresupuesto.agregar(new Movimiento('Cena', 'gasto', 45.50));
miPresupuesto.agregar(new Movimiento('Freelance', 'ingreso', 500));

console.log(miPresupuesto.resumen());
// { cantidad: 3, ingresos: 3500, gastos: 45.5, saldo: 3454.5 }

miPresupuesto.eliminar('Cena');
console.log(miPresupuesto.saldo());                              // 3500
console.log(miPresupuesto.buscarPorNombre('free').datosMovimiento());

// Logro 2 — prueba de validación: estos deben ser rechazados
miPresupuesto.agregar(new Movimiento('', 'gasto', 100));         // sin nombre
miPresupuesto.agregar(new Movimiento('Bono', 'otro', 200));      // tipo inválido
miPresupuesto.agregar(new Movimiento('Taxi', 'gasto', -5));      // valor negativo

// Agregar gastos para probar topGastos y verificarLimites
miPresupuesto.agregar(new Movimiento('Renta', 'gasto', 900));
miPresupuesto.agregar(new Movimiento('Supermercado', 'gasto', 320));

// Reto — top 2 gastos más grandes
console.log('--- Top 2 gastos ---');
miPresupuesto.topGastos(2).forEach(g => console.log(g.datosMovimiento()));

// Logro 1 — verificar límites (gastos = 1220, ingresos = 3500 → ~34.9%)
console.log(miPresupuesto.verificarLimites());

function registrarMovimiento() {
  const nombreRecibido = prompt('Nombre del movimiento:');
  const tipoRecibido = prompt('Tipo (ingreso / gasto):');
  const montoRecibido = parseFloat(prompt('Monto:'));

  if (!nombreRecibido || (tipoRecibido !== 'ingreso' && tipoRecibido !== 'gasto') || isNaN(montoRecibido) || montoRecibido <= 0) {
    alert('Datos inválidos. Intenta de nuevo.');
    return;
  }

  movimientos.push({ nombre: nombreRecibido, tipo: tipoRecibido, valor: montoRecibido });
}

let continuar = 'si';
while (continuar === 'si') {
  registrarMovimiento();
  continuar = prompt('¿Registrar otro movimiento? (si/no):');
}

console.log('Ingresos:', obtenerIngresos(movimientos));
console.log('Gastos:', obtenerGastos(movimientos));
console.log('Primer gasto > $40:', buscarPrimerGastoMayor(movimientos, 40));

// Reporte funcional (C07) — todo del archivo functional-utils.js
imprimirReporte(movimientos);
console.log('Promedio de ingresos: $' + promedioIngresos(movimientos).toFixed(2));

// Logro 1 — Estadística
console.log('Mediana: $' + mediana(movimientos).toFixed(2));
console.log('Desviación estándar: $' + desviacionEstandar(movimientos).toFixed(2));

// Logro 2 — Categorización
console.log('Categorías por monto:', categorizarPorMonto(movimientos));
