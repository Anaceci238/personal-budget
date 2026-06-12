class Movimiento {
  constructor(nombre, tipo, valor) {
    this.nombre = nombre;
    this.tipo   = tipo;
    this.valor  = valor;
    this.fecha  = new Date();   // objeto Date para poder hacer cálculos
  }

  esIngreso() {
    return this.tipo === 'ingreso';
  }

  esGasto() {
    return this.tipo === 'gasto';
  }

  // Logro 2: valida que el movimiento tenga datos correctos antes de aceptarlo
  esValido() {
    return (
      typeof this.nombre === 'string' && this.nombre.trim() !== '' &&
      (this.tipo === 'ingreso' || this.tipo === 'gasto') &&
      typeof this.valor === 'number' && this.valor > 0
    );
  }

  datosMovimiento() {
    const signo = this.esIngreso() ? '+' : '-';
    const fechaTexto = this.fecha.toLocaleDateString();
    return `${this.nombre} (${this.tipo}): ${signo}$${this.valor.toFixed(2)} — ${fechaTexto}`;
  }

  // Reto: días transcurridos desde que se registró el movimiento
  antiguedadEnDias() {
    const hoy = new Date();
    const diff = hoy - this.fecha;          // milisegundos
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  }
}

class Presupuesto {
  constructor() {
    this.movimientos = [];
  }

  agregar(movimiento) {
    if (!movimiento.esValido()) {
      console.warn(`Movimiento rechazado: "${movimiento.nombre}" — datos inválidos.`);
      return false;
    }
    this.movimientos.push(movimiento);
    return true;
  }

  eliminar(nombre) {
    this.movimientos = this.movimientos.filter(movimiento => movimiento.nombre !== nombre);
  }

  obtenerIngresos() {
    return this.movimientos.filter(movimiento => movimiento.esIngreso());
  }

  obtenerGastos() {
    return this.movimientos.filter(movimiento => movimiento.esGasto());
  }

  totalIngresos() {
    return this.obtenerIngresos()
      .reduce((acumulador, movimiento) => acumulador + movimiento.valor, 0);
  }

  totalGastos() {
    return this.obtenerGastos()
      .reduce((acumulador, movimiento) => acumulador + movimiento.valor, 0);
  }

  saldo() {
    return this.totalIngresos() - this.totalGastos();
  }

  buscarPorNombre(texto) {
    return this.movimientos.find(movimiento =>
      movimiento.nombre.toLowerCase().includes(texto.toLowerCase()));
  }

  resumen() {
    return {
      cantidad: this.movimientos.length,
      ingresos: this.totalIngresos(),
      gastos: this.totalGastos(),
      saldo: this.saldo()
    };
  }

  // Reto: devuelve los n gastos más grandes ordenados de mayor a menor
  topGastos(n) {
    return this.obtenerGastos()
      .sort((a, b) => b.valor - a.valor)
      .slice(0, n);
  }

  // Logro 1: avisa si los gastos superan el 80 % de los ingresos
  verificarLimites() {
    const ingresos = this.totalIngresos();
    if (ingresos === 0) return 'Sin ingresos registrados.';
    const porcentaje = (this.totalGastos() / ingresos) * 100;
    if (porcentaje >= 80) {
      return `⚠️  Alerta: los gastos representan el ${porcentaje.toFixed(1)}% de los ingresos.`;
    }
    return `Gastos en ${porcentaje.toFixed(1)}% de los ingresos. Todo en orden.`;
  }
}

// --- App ---

let movimientos = [];

function registrarMovimiento() {
  const nombre = prompt('Nombre del movimiento:');
  const tipo   = prompt('Tipo (ingreso / gasto):');
  const valor  = parseFloat(prompt('Monto:'));

  if (!nombre || (tipo !== 'ingreso' && tipo !== 'gasto') || isNaN(valor) || valor <= 0) {
    alert('Datos inválidos. Intenta de nuevo.');
    return;
  }

  movimientos.push(new Movimiento(nombre, tipo, valor));
}

let continuar = 'si';
while (continuar === 'si') {
  registrarMovimiento();
  continuar = prompt('¿Registrar otro movimiento? (si/no):');
}

// --- Reporte ---

function imprimirReporte(movimientos) {
  console.log('--- Resumen Final ---');

  movimientos.forEach((movimiento, indice) => {
    console.log(`  ${indice + 1}. ${movimiento.datosMovimiento()}`);
  });

  const ingresos = movimientos
    .filter(m => m.esIngreso())
    .reduce((acc, m) => acc + m.valor, 0);

  const gastos = movimientos
    .filter(m => m.esGasto())
    .reduce((acc, m) => acc + m.valor, 0);

  console.log('Total movimientos:', movimientos.length);
  console.log('Total ingresos: $' + ingresos.toFixed(2));
  console.log('Total gastos: $'   + gastos.toFixed(2));
  console.log('Saldo: $'          + (ingresos - gastos).toFixed(2));
}

imprimirReporte(movimientos);

// Demo del reto antiguedadEnDias
movimientos.forEach(m => {
  console.log(`${m.nombre}: ${m.antiguedadEnDias()} día(s) de antigüedad`);
});
