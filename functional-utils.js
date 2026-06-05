// --- Parte 1: filter / map / find ---

const obtenerIngresos = valores => valores.filter(valor => valor > 0);

const obtenerGastos = valores => valores.filter(valor => valor < 0);

const montosAbsolutos = valores => valores.map(valor => Math.abs(valor));

const buscarPrimerGastoMayor = (valores, monto) =>
  valores.find(valor => valor < -monto);

// Reto Parte 1
const contarGastos = valores => valores.filter(valor => valor < 0).length;

// --- Parte 2: reduce / forEach ---

const calcularSaldo = valores =>
  valores.reduce((acumulador, valor) => acumulador + valor, 0);

const totalIngresos = valores =>
  obtenerIngresos(valores).reduce((acumulador, valor) => acumulador + valor, 0);

const totalGastos = valores =>
  obtenerGastos(valores).reduce((acumulador, valor) => acumulador + valor, 0);

// Reto Parte 2
const promedioMovimiento = valores =>
  valores.reduce((acumulador, valor) => acumulador + Math.abs(valor), 0) / valores.length;

// Retorna: [cantidad, totalIngresos, totalGastos, saldo]
const generarValoresReporte = valores => [
  valores.length,
  totalIngresos(valores),
  totalGastos(valores),
  calcularSaldo(valores)
];

const imprimirReporte = (nombres, valores) => {
  console.log('--- Resumen Final ---');

  valores.forEach((valor, indice) => {
    const tipo = valor > 0 ? 'ingreso' : 'gasto';
    console.log(`  ${indice + 1}. ${nombres[indice]} (${tipo}): $${Math.abs(valor).toFixed(2)}`);
  });

  const reporte = generarValoresReporte(valores);
  console.log('Total movimientos:', reporte[0]);
  console.log('Total ingresos: $' + reporte[1].toFixed(2));
  console.log('Total gastos: $' + Math.abs(reporte[2]).toFixed(2));
  console.log('Saldo: $' + reporte[3].toFixed(2));
};

// --- Parte 3: composición + DRY ---

const promedioIngresos = valores => {
  const ingresos = obtenerIngresos(valores);
  if (ingresos.length === 0) return 0;
  return totalIngresos(valores) / ingresos.length;
};

// Reto Parte 3
const validarPresupuesto = (valores, limite) =>
  Math.abs(totalGastos(valores)) <= limite;

// --- Logro 1: Estadística ---

const mediana = valores => {
  const ordenados = [...valores].sort((a, b) => a - b);
  const mitad = Math.floor(ordenados.length / 2);
  return ordenados.length % 2 !== 0
    ? ordenados[mitad]
    : (ordenados[mitad - 1] + ordenados[mitad]) / 2;
};

const desviacionEstandar = valores => {
  const media = valores.reduce((acc, v) => acc + v, 0) / valores.length;
  const varianza = valores.reduce((acc, v) => acc + Math.pow(v - media, 2), 0) / valores.length;
  return Math.sqrt(varianza);
};

// --- Logro 2: Categorización ---

const categorizarPorMonto = valores => ({
  bajo:  valores.filter(v => Math.abs(v) < 100),
  medio: valores.filter(v => Math.abs(v) >= 100 && Math.abs(v) < 500),
  alto:  valores.filter(v => Math.abs(v) >= 500),
});