// --- Parte 1: filter / find ---

const obtenerIngresos = movimientos =>
  movimientos.filter(movimiento => movimiento.tipo === 'ingreso');

const obtenerGastos = movimientos =>
  movimientos.filter(movimiento => movimiento.tipo === 'gasto');

const buscarPrimerGastoMayor = (movimientos, monto) =>
  obtenerGastos(movimientos).find(movimiento => movimiento.valor > monto);

// Reto Parte 1
const contarGastos = movimientos => obtenerGastos(movimientos).length;

// --- Parte 2: reduce / forEach ---

const totalIngresos = movimientos =>
  obtenerIngresos(movimientos).reduce((acumulador, movimiento) => acumulador + movimiento.valor, 0);

const totalGastos = movimientos =>
  obtenerGastos(movimientos).reduce((acumulador, movimiento) => acumulador + movimiento.valor, 0);

// valor SIEMPRE positivo → saldo = ingresos - gastos
const calcularSaldo = movimientos =>
  totalIngresos(movimientos) - totalGastos(movimientos);

// Reto Parte 2
const promedioMovimiento = movimientos =>
  movimientos.reduce((acumulador, movimiento) => acumulador + movimiento.valor, 0) / movimientos.length;

// Retorna: [cantidad, totalIngresos, totalGastos, saldo]
const generarValoresReporte = movimientos => [
  movimientos.length,
  totalIngresos(movimientos),
  totalGastos(movimientos),
  calcularSaldo(movimientos)
];

const imprimirReporte = movimientos => {
  console.log('--- Resumen Final ---');

  movimientos.forEach((movimiento, indice) => {
    console.log(`  ${indice + 1}. ${movimiento.nombre} (${movimiento.tipo}): $${movimiento.valor.toFixed(2)}`);
  });

  const reporte = generarValoresReporte(movimientos);
  console.log('Total movimientos:', reporte[0]);
  console.log('Total ingresos: $' + reporte[1].toFixed(2));
  console.log('Total gastos: $' + reporte[2].toFixed(2));
  console.log('Saldo: $' + reporte[3].toFixed(2));
};

// --- Parte 3: composición + DRY ---

const promedioIngresos = movimientos => {
  const ingresos = obtenerIngresos(movimientos);
  if (ingresos.length === 0) return 0;
  return totalIngresos(movimientos) / ingresos.length;
};

// Reto Parte 3
const validarPresupuesto = (movimientos, limite) =>
  totalGastos(movimientos) <= limite;

// --- Logro 1: Estadística ---

const mediana = movimientos => {
  const valores = movimientos.map(m => m.valor);
  const ordenados = [...valores].sort((a, b) => a - b);
  const mitad = Math.floor(ordenados.length / 2);
  return ordenados.length % 2 !== 0
    ? ordenados[mitad]
    : (ordenados[mitad - 1] + ordenados[mitad]) / 2;
};

const desviacionEstandar = movimientos => {
  const valores = movimientos.map(m => m.valor);
  const media = valores.reduce((acc, v) => acc + v, 0) / valores.length;
  const varianza = valores.reduce((acc, v) => acc + Math.pow(v - media, 2), 0) / valores.length;
  return Math.sqrt(varianza);
};

// --- Logro 2: Categorización ---

const categorizarPorMonto = movimientos => ({
  bajo:  movimientos.filter(m => m.valor < 100),
  medio: movimientos.filter(m => m.valor >= 100 && m.valor < 500),
  alto:  movimientos.filter(m => m.valor >= 500),
});
