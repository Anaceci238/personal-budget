const form        = document.getElementById('form-mov');
const lista       = document.getElementById('lista');
const presupuesto = new Presupuesto();

// Movimientos de ejemplo (antes estaban escritos a mano en el HTML)
[
  ['Salario',   'ingreso', 3000,  'general'],
  ['Cena',      'gasto',   45.50, 'comida'],
  ['Freelance', 'ingreso', 500,   'general'],
].forEach(([nombre, tipo, valor, categoria]) => {
  const m = new Movimiento(nombre, tipo, valor);
  m.categoria = categoria;
  presupuesto.agregar(m);
});

// Construye el <li> de un movimiento (mismo estilo que armaste en P3)
function liHTML(m) {
  const ingreso = m.esIngreso();
  let caja, texto, signo;

  if (ingreso) {
    caja  = 'bg-green-50 dark:bg-green-900/20 border-green-500';
    texto = 'text-green-700 dark:text-green-400';
    signo = '+';
  } else {
    caja  = 'bg-red-50 dark:bg-red-900/20 border-red-500';
    texto = 'text-red-700 dark:text-red-400';
    signo = '-';
  }

  // Logro 3 — badge de categoría
  const badge = m.categoria
    ? `<span class="text-xs bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full">${m.categoria}</span>`
    : '';

  return `<li class="flex items-center justify-between p-3 border-l-4 rounded ${caja}">
            <span class="text-gray-800 dark:text-gray-200 flex items-center gap-2 flex-wrap">
              <span class="font-medium">${m.nombre}</span>
              <span class="text-xs text-gray-500 dark:text-gray-400">(${m.tipo})</span>
              ${badge}
            </span>
            <span class="font-semibold shrink-0 ${texto}">${signo}$${m.valor.toFixed(2)}</span>
          </li>`;
}

// Pinta la lista y el saldo desde el Presupuesto
function render() {
  lista.innerHTML = presupuesto.movimientos.map(liHTML).join('');
  document.getElementById('saldo').textContent          = '$' + presupuesto.saldo().toFixed(2);
  // Reto — las cajitas Ingresos y Gastos también se actualizan
  document.getElementById('total-ingresos').textContent = '$' + presupuesto.totalIngresos().toFixed(2);
  document.getElementById('total-gastos').textContent   = '$' + presupuesto.totalGastos().toFixed(2);
}

// Al enviar el formulario: crea el movimiento, lo agrega y re-pinta
form.addEventListener('submit', function (e) {
  e.preventDefault();
  const nombre    = document.getElementById('nombre').value;
  const tipo      = document.getElementById('tipo').value;
  const valor     = parseFloat(document.getElementById('monto').value);
  const categoria = document.getElementById('categoria').value;
  const m = new Movimiento(nombre, tipo, valor);
  m.categoria = categoria;
  presupuesto.agregar(m);
  render();
  e.target.reset();
});

// Logro 1 — toggle modo oscuro
const toggleBtn = document.getElementById('toggle-dark');
toggleBtn.addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark');
  toggleBtn.textContent = isDark ? '☀️ Claro' : '🌙 Oscuro';
});

render();
