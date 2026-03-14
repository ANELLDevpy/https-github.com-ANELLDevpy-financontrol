// Datos de ejemplo (simulando conexión a la base de datos)
let datosFinancieros = {
    ingresos: [],
    gastos: [],
    usuario: {
        nombre: 'Carlos Ramirez',
        correo: 'carlos@gmail.com'
    }
};

// Cargar datos iniciales
document.addEventListener('DOMContentLoaded', function() {
    // Establecer fecha actual por defecto
    document.getElementById('fechaInicio').valueAsDate = new Date();
    document.getElementById('ingresoFecha').valueAsDate = new Date();
    document.getElementById('gastoFecha').valueAsDate = new Date();
    
    // Cargar nombre de usuario
    document.getElementById('nombreUsuario').textContent = datosFinancieros.usuario.nombre;
    
    // Cargar datos de ejemplo
    cargarDatosEjemplo();
    
    // Actualizar dashboard
    actualizarDashboard();
    
    // Inicializar gráficos
    inicializarGraficos();
});

// Función principal de cálculo
document.getElementById('calculadoraForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const periodo = document.getElementById('periodo').value;
    const ingreso = parseFloat(document.getElementById('ingreso').value);
    const renta = parseFloat(document.getElementById('renta').value) || 0;
    const servicios = parseFloat(document.getElementById('servicios').value) || 0;
    const transporte = parseFloat(document.getElementById('transporte').value) || 0;
    const alimentacion = parseFloat(document.getElementById('alimentacion').value) || 0;
    const gustos = parseFloat(document.getElementById('gustos').value) || 0;
    const ahorro = parseFloat(document.getElementById('ahorro').value) || 0;
    
    // Calcular totales
    const totalGastosFijos = renta + servicios + transporte + alimentacion + ahorro;
    const disponible = ingreso - totalGastosFijos - gustos;
    
    // Calcular valores por período
    let dias, semanas;
    switch(periodo) {
        case 'semanal':
            dias = 7;
            semanas = 1;
            break;
        case 'quincenal':
            dias = 15;
            semanas = 2.14;
            break;
        case 'mensual':
            dias = 30;
            semanas = 4.29;
            break;
        default:
            dias = 30;
            semanas = 4.29;
    }
    
    const diario = disponible / dias;
    const semanal = disponible / semanas;
    
    // Mostrar resultados
    mostrarResultados({
        ingreso,
        totalGastos: totalGastosFijos + gustos,
        disponible,
        diario,
        semanal,
        periodo
    });
    
    // Guardar en el historial
    guardarCalculo({
        periodo,
        ingreso,
        gastos: { renta, servicios, transporte, alimentacion, gustos, ahorro },
        disponible,
        fecha: new Date().toISOString()
    });
});

function mostrarResultados(resultados) {
    const resultadosDiv = document.getElementById('resultadosDiv');
    resultadosDiv.style.display = 'block';
    
    // Actualizar valores con formato de moneda
    document.getElementById('ingresoTotal').textContent = `$${resultados.ingreso.toFixed(2)}`;
    document.getElementById('totalGastos').textContent = `$${resultados.totalGastos.toFixed(2)}`;
    document.getElementById('disponible').textContent = `$${resultados.disponible.toFixed(2)}`;
    document.getElementById('diario').textContent = `$${resultados.diario.toFixed(2)}`;
    document.getElementById('semanal').textContent = `$${resultados.semanal.toFixed(2)}`;
    
    // Actualizar barras de progreso
    const total = resultados.ingreso;
    const porcentajeIngresos = 100;
    const porcentajeGastos = (resultados.totalGastos / total) * 100;
    const porcentajeDisponible = (resultados.disponible / total) * 100;
    
    document.getElementById('barraIngresos').style.width = '100%';
    document.getElementById('barraIngresos').textContent = `Ingresos: 100%`;
    
    document.getElementById('barraGastos').style.width = `${Math.min(porcentajeGastos, 100)}%`;
    document.getElementById('barraGastos').textContent = `Gastos: ${porcentajeGastos.toFixed(1)}%`;
    
    document.getElementById('barraDisponible').style.width = `${Math.max(0, porcentajeDisponible)}%`;
    document.getElementById('barraDisponible').textContent = `Disponible: ${porcentajeDisponible.toFixed(1)}%`;
    
    // Scroll a resultados
    resultadosDiv.scrollIntoView({ behavior: 'smooth' });
}

// Formulario de ingresos
document.getElementById('ingresoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const ingreso = {
        categoria: document.getElementById('ingresoCategoria').value,
        monto: parseFloat(document.getElementById('ingresoMonto').value),
        fecha: document.getElementById('ingresoFecha').value,
        descripcion: document.getElementById('ingresoDescripcion').value
    };
    
    // Agregar a la lista
    datosFinancieros.ingresos.push(ingreso);
    
    // Mostrar notificación
    mostrarNotificacion('Ingreso registrado exitosamente', 'success');
    
    // Limpiar formulario
    this.reset();
    document.getElementById('ingresoFecha').valueAsDate = new Date();
    
    // Actualizar dashboard
    actualizarDashboard();
});

// Formulario de gastos
document.getElementById('gastoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const gasto = {
        categoria: document.getElementById('gastoCategoria').value,
        monto: parseFloat(document.getElementById('gastoMonto').value),
        fecha: document.getElementById('gastoFecha').value,
        descripcion: document.getElementById('gastoDescripcion').value
    };
    
    // Agregar a la lista
    datosFinancieros.gastos.push(gasto);
    
    // Mostrar notificación
    mostrarNotificacion('Gasto registrado exitosamente', 'danger');
    
    // Limpiar formulario
    this.reset();
    document.getElementById('gastoFecha').valueAsDate = new Date();
    
    // Actualizar dashboard
    actualizarDashboard();
});

function actualizarDashboard() {
    // Calcular totales del mes actual
    const mesActual = new Date().getMonth();
    const añoActual = new Date().getFullYear();
    
    const ingresosMes = datosFinancieros.ingresos
        .filter(ingreso => {
            const fecha = new Date(ingreso.fecha);
            return fecha.getMonth() === mesActual && fecha.getFullYear() === añoActual;
        })
        .reduce((total, ingreso) => total + ingreso.monto, 0);
    
    const gastosMes = datosFinancieros.gastos
        .filter(gasto => {
            const fecha = new Date(gasto.fecha);
            return fecha.getMonth() === mesActual && fecha.getFullYear() === añoActual;
        })
        .reduce((total, gasto) => total + gasto.monto, 0);
    
    const balance = ingresosMes - gastosMes;
    
    // Actualizar cards del dashboard
    document.getElementById('ingresosMensuales').textContent = `$${ingresosMes.toFixed(2)}`;
    document.getElementById('gastosMensuales').textContent = `$${gastosMes.toFixed(2)}`;
    document.getElementById('balance').textContent = `$${balance.toFixed(2)}`;
    
    // Calcular ahorro total (simulado)
    const ahorroTotal = datosFinancieros.ingresos.reduce((total, ingreso) => total + ingreso.monto, 0) * 0.1;
    document.getElementById('ahorroTotal').textContent = `$${ahorroTotal.toFixed(2)}`;
    
    // Actualizar últimos movimientos
    actualizarUltimosMovimientos();
    
    // Actualizar gráficos
    actualizarGraficos();
}

function actualizarUltimosMovimientos() {
    const movimientosDiv = document.getElementById('ultimosMovimientos');
    
    // Combinar ingresos y gastos
    const todosMovimientos = [
        ...datosFinancieros.ingresos.map(ingreso => ({ ...ingreso, tipo: 'ingreso' })),
        ...datosFinancieros.gastos.map(gasto => ({ ...gasto, tipo: 'gasto' }))
    ];
    
    // Ordenar por fecha (más recientes primero)
    todosMovimientos.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    
    // Mostrar últimos 5 movimientos
    const ultimos5 = todosMovimientos.slice(0, 5);
    
    if (ultimos5.length === 0) {
        movimientosDiv.innerHTML = '<p class="text-muted">No hay movimientos recientes</p>';
        return;
    }
    
    movimientosDiv.innerHTML = ultimos5.map(movimiento => `
        <div class="d-flex justify-content-between align-items-center mb-2 p-2 rounded" style="background: rgba(0,0,0,0.3);">
            <div>
                <span class="badge ${movimiento.tipo === 'ingreso' ? 'bg-success' : 'bg-danger'}">
                    ${movimiento.tipo === 'ingreso' ? '+' : '-'} $${movimiento.monto.toFixed(2)}
                </span>
                <small class="ms-2 text-secondary">${movimiento.categoria}</small>
            </div>
            <small class="text-muted">${new Date(movimiento.fecha).toLocaleDateString()}</small>
        </div>
    `).join('');
}

function inicializarGraficos() {
    // Gráfico de categorías
    const ctxCategorias = document.getElementById('graficoCategorias');
    if (ctxCategorias) {
        new Chart(ctxCategorias, {
            type: 'doughnut',
            data: {
                labels: ['Renta', 'Supermercado', 'Transporte', 'Entretenimiento', 'Otros'],
                datasets: [{
                    data: [7000, 1200, 900, 680, 980],
                    backgroundColor: [
                        '#00ff41',
                        '#00d4ff',
                        '#ff00ff',
                        '#ff006e',
                        '#ffff00'
                    ],
                    borderColor: '#0a0a0a',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        labels: {
                            color: '#ffffff'
                        }
                    }
                }
            }
        });
    }
    
    // Gráfico mensual
    const ctxMensual = document.getElementById('graficoMensual');
    if (ctxMensual) {
        new Chart(ctxMensual, {
            type: 'bar',
            data: {
                labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
                datasets: [{
                    label: 'Ingresos',
                    data: [25000, 25000, 28500, 25000, 28500, 25000],
                    backgroundColor: '#00ff41',
                    borderColor: '#00ff41',
                    borderWidth: 1
                }, {
                    label: 'Gastos',
                    data: [18000, 19500, 21000, 17500, 19180, 0],
                    backgroundColor: '#ff006e',
                    borderColor: '#ff006e',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            color: '#ffffff'
                        }
                    }
                }
            }
        });
    }
    
    // Gráfico de ahorro
    const ctxAhorro = document.getElementById('graficoAhorro');
    if (ctxAhorro) {
        new Chart(ctxAhorro, {
            type: 'line',
            data: {
                labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
                datasets: [{
                    label: 'Ahorro Acumulado',
                    data: [7000, 12500, 20000, 27500, 36820, 36820],
                    borderColor: '#00d4ff',
                    backgroundColor: 'rgba(0, 212, 255, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#ffffff'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            color: '#ffffff'
                        }
                    }
                }
            }
        });
    }
}

function actualizarGraficos() {
    // Aquí se pueden actualizar los gráficos con datos en tiempo real
    // Por ahora, los gráficos muestran datos de ejemplo
}

function mostrarNotificacion(mensaje, tipo) {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.className = `alert alert-${tipo} position-fixed top-0 end-0 m-3`;
    notificacion.style.zIndex = '9999';
    notificacion.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="fas ${tipo === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'} me-2"></i>
            ${mensaje}
        </div>
    `;
    
    document.body.appendChild(notificacion);
    
    // Eliminar después de 3 segundos
    setTimeout(() => {
        notificacion.remove();
    }, 3000);
}

function guardarCalculo(calculo) {
    // Guardar en localStorage (simulando base de datos)
    let historial = JSON.parse(localStorage.getItem('historialCalculos') || '[]');
    historial.push(calculo);
    localStorage.setItem('historialCalculos', JSON.stringify(historial));
}

function cargarDatosEjemplo() {
    // Cargar datos de ejemplo basados en tu base de datos SQL
    datosFinancieros.ingresos = [
        {
            categoria: 'salario',
            monto: 25000,
            fecha: '2024-05-01',
            descripcion: 'Salario mensual empresa'
        },
        {
            categoria: 'freelance',
            monto: 3500,
            fecha: '2024-05-10',
            descripcion: 'Trabajo freelance pagina web'
        }
    ];
    
    datosFinancieros.gastos = [
        {
            categoria: 'renta',
            monto: 7000,
            fecha: '2024-05-02',
            descripcion: 'Pago de renta'
        },
        {
            categoria: 'supermercado',
            monto: 1200,
            fecha: '2024-05-03',
            descripcion: 'Supermercado Walmart'
        },
        {
            categoria: 'gasolina',
            monto: 900,
            fecha: '2024-05-05',
            descripcion: 'Gasolina'
        },
        {
            categoria: 'restaurantes',
            monto: 450,
            fecha: '2024-05-07',
            descripcion: 'Cena en restaurante'
        },
        {
            categoria: 'tarjeta',
            monto: 1500,
            fecha: '2024-05-10',
            descripcion: 'Pago minimo tarjeta de credito'
        },
        {
            categoria: 'internet',
            monto: 600,
            fecha: '2024-05-12',
            descripcion: 'Pago de internet'
        },
        {
            categoria: 'telefono',
            monto: 300,
            fecha: '2024-05-12',
            descripcion: 'Plan celular'
        },
        {
            categoria: 'streaming',
            monto: 180,
            fecha: '2024-05-15',
            descripcion: 'Netflix'
        },
        {
            categoria: 'salud',
            monto: 500,
            fecha: '2024-05-18',
            descripcion: 'Consulta medica'
        }
    ];
}

// Efectos visuales adicionales
document.addEventListener('mousemove', function(e) {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
            card.style.transform = 'translateY(-2px)';
        } else {
            card.style.transform = 'translateY(0)';
        }
    });
});

// Animación de carga
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
