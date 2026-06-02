// VARIABLES GLOBALES
const CLAVE_ADMIN = '4163';
const TOTAL_NETBOOKS = 30;
let prestamos = [];
let netbooksDisponibles = new Set(Array.from({length: TOTAL_NETBOOKS}, (_, i) => i + 1));

// INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
    cargarDatos();
    generarNetbooksGrid();
    establecerFechaHoy();
    actualizarEstadisticas();
    renderizarHistorial();
});

// CARGAR DATOS DEL LOCALSTORAGE
function cargarDatos() {
    const datosGuardados = localStorage.getItem('prestamosPrestamos');
    if (datosGuardados) {
        prestamos = JSON.parse(datosGuardados);
    }
    actualizarNetbooksDisponibles();
}

// GUARDAR DATOS EN LOCALSTORAGE
function guardarDatos() {
    localStorage.setItem('prestamosPrestamos', JSON.stringify(prestamos));
    actualizarNetbooksDisponibles();
}

// ACTUALIZAR NETBOOKS DISPONIBLES
function actualizarNetbooksDisponibles() {
    netbooksDisponibles = new Set(Array.from({length: TOTAL_NETBOOKS}, (_, i) => i + 1));
    
    prestamos.forEach(prestamo => {
        if (prestamo.estado === 'activo' || prestamo.estado === 'vencido') {
            prestamo.netbooks.forEach(nb => {
                netbooksDisponibles.delete(nb);
            });
        }
    });
}

// GENERAR GRID DE NETBOOKS
function generarNetbooksGrid() {
    const grid = document.getElementById('netbooksGrid');
    grid.innerHTML = '';
    
    for (let i = 1; i <= TOTAL_NETBOOKS; i++) {
        const disponible = netbooksDisponibles.has(i);
        const div = document.createElement('div');
        div.className = 'netbook-item';
        div.innerHTML = `
            <input type="checkbox" id="netbook${i}" value="${i}" ${!disponible ? 'disabled' : ''}>
            <label for="netbook${i}" style="${!disponible ? 'opacity: 0.5; cursor: not-allowed;' : ''}">
                NB ${i}
            </label>
        `;
        grid.appendChild(div);
    }
    
    // Agregar event listeners
    document.querySelectorAll('.netbook-item input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', actualizarContador);
    });
}

// ACTUALIZAR CONTADOR DE NETBOOKS
function actualizarContador() {
    const seleccionadas = document.querySelectorAll('.netbook-item input[type="checkbox"]:checked').length;
    document.getElementById('contador').textContent = seleccionadas;
}

// ESTABLECER FECHA HOY
function establecerFechaHoy() {
    const hoy = new Date().toISOString().split('T')[0];
    document.getElementById('fechaPrestamo').value = hoy;
}

// ENVIAR FORMULARIO
document.getElementById('formPrestamo').addEventListener('submit', (e) => {
    e.preventDefault();
    registrarPrestamo();
});

// REGISTRAR PRÉSTAMO
function registrarPrestamo() {
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const curso = document.getElementById('curso').value;
    const division = document.getElementById('division').value;
    const fechaPrestamo = document.getElementById('fechaPrestamo').value;
    const fechaDevolucion = document.getElementById('fechaDevolucion').value;
    const observaciones = document.getElementById('observaciones').value.trim();
    
    // VALIDAR NETBOOKS SELECCIONADAS
    const netbooksSeleccionadas = Array.from(document.querySelectorAll('.netbook-item input[type="checkbox"]:checked')).map(cb => parseInt(cb.value));
    
    if (netbooksSeleccionadas.length === 0) {
        mostrarMensaje('Debes seleccionar al menos una netbook', 'error');
        return;
    }
    
    if (!nombre || !apellido || !curso || !division || !fechaPrestamo || !fechaDevolucion) {
        mostrarMensaje('Por favor completa todos los campos requeridos', 'error');
        return;
    }
    
    if (new Date(fechaDevolucion) <= new Date(fechaPrestamo)) {
        mostrarMensaje('La fecha de devolución debe ser posterior a la de préstamo', 'error');
        return;
    }
    
    // CREAR OBJETO PRÉSTAMO
    const id = 'P' + String(prestamos.length + 1).padStart(3, '0');
    const prestamo = {
        id: id,
        nombre: nombre,
        apellido: apellido,
        curso: curso,
        division: division,
        netbooks: netbooksSeleccionadas,
        fechaPrestamo: fechaPrestamo,
        fechaDevolucion: fechaDevolucion,
        fechaRegistro: new Date().toISOString(),
        observaciones: observaciones,
        estado: 'activo'
    };
    
    prestamos.push(prestamo);
    guardarDatos();
    
    // LIMPIAR FORMULARIO
    document.getElementById('formPrestamo').reset();
    establecerFechaHoy();
    generarNetbooksGrid();
    actualizarEstadisticas();
    
    mostrarMensaje(`✅ Préstamo ${id} registrado exitosamente`, 'success');
    
    // CAMBIAR A PESTAÑA DE HISTORIAL
    setTimeout(() => {
        mostrarTab('historial');
    }, 1500);
}

// MOSTRAR MENSAJE
function mostrarMensaje(texto, tipo) {
    const elemento = document.getElementById('mensaje');
    elemento.textContent = texto;
    elemento.className = 'mensaje ' + tipo;
    
    setTimeout(() => {
        elemento.className = 'mensaje';
    }, 5000);
}

// CAMBIAR TAB
function mostrarTab(tabName) {
    // OCULTAR TODOS LOS TABS
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // DESACTIVAR TODOS LOS BOTONES
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // MOSTRAR TAB SELECCIONADO
    document.getElementById(tabName).classList.add('active');
    
    // ACTIVAR BOTÓN
    event.target.classList.add('active');
    
    // ACTUALIZAR HISTORIAL SI ES NECESARIO
    if (tabName === 'historial') {
        renderizarHistorial();
    }
}

// RENDERIZAR HISTORIAL
function renderizarHistorial() {
    const lista = document.getElementById('listaHistorial');
    const buscar = document.getElementById('buscar').value.toLowerCase();
    const filtroEstado = document.getElementById('filtroEstado').value;
    
    let prestamosFiltrados = prestamos.filter(p => {
        const coincideNombre = p.nombre.toLowerCase().includes(buscar) || p.apellido.toLowerCase().includes(buscar);
        const coincideEstado = filtroEstado === '' || p.estado === filtroEstado;
        return coincideNombre && coincideEstado;
    });
    
    if (prestamosFiltrados.length === 0) {
        lista.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">No hay préstamos registrados</p>';
        return;
    }
    
    lista.innerHTML = prestamosFiltrados.map(p => {
        const fechaDevolucion = new Date(p.fechaDevolucion);
        const hoy = new Date();
        let estado = p.estado;
        
        if (p.estado === 'activo' && fechaDevolucion < hoy) {
            estado = 'vencido';
            p.estado = 'vencido';
            guardarDatos();
        }
        
        return `
            <div class="prestamo-card">
                <div class="prestamo-header">
                    <span class="prestamo-id">${p.id}</span>
                    <span class="prestamo-estado estado-${estado}">${estado.toUpperCase()}</span>
                </div>
                
                <div class="prestamo-info">
                    <div class="info-item">
                        <div class="info-label">Docente</div>
                        <div class="info-valor">${p.nombre} ${p.apellido}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Curso/División</div>
                        <div class="info-valor">${p.curso}º ${p.division}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Fecha Préstamo</div>
                        <div class="info-valor">${formatearFecha(p.fechaPrestamo)}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Devolución Estimada</div>
                        <div class="info-valor">${formatearFecha(p.fechaDevolucion)}</div>
                    </div>
                </div>
                
                <div class="netbooks-prestadas">
                    <strong>Netbooks (${p.netbooks.length}):</strong>
                    <div class="netbooks-list">
                        ${p.netbooks.map(nb => `<span class="netbook-badge">NB ${nb}</span>`).join('')}
                    </div>
                </div>
                
                ${p.observaciones ? `<div class="info-item" style="margin-bottom: 15px;">
                    <div class="info-label">Observaciones</div>
                    <div class="info-valor">${p.observaciones}</div>
                </div>` : ''}
                
                <div class="prestamo-acciones">
                    ${estado === 'activo' ? `<button class="btn-small btn-return" onclick="marcarDevuelto('${p.id}')">Marcar Devuelto</button>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

// FORMATEAR FECHA
function formatearFecha(fecha) {
    const date = new Date(fecha);
    const opciones = { year: 'numeric', month: '2-digit', day: '2-digit' };
    return date.toLocaleDateString('es-AR', opciones);
}

// MARCAR COMO DEVUELTO
function marcarDevuelto(id) {
    const prestamo = prestamos.find(p => p.id === id);
    if (prestamo) {
        prestamo.estado = 'devuelto';
        guardarDatos();
        generarNetbooksGrid();
        actualizarEstadisticas();
        renderizarHistorial();
        mostrarMensaje(`✅ Préstamo ${id} marcado como devuelto`, 'success');
    }
}

// FILTRAR HISTORIAL
document.getElementById('buscar').addEventListener('input', renderizarHistorial);
document.getElementById('filtroEstado').addEventListener('change', renderizarHistorial);

// ACTUALIZAR ESTADÍSTICAS
function actualizarEstadisticas() {
    const netbooksPrestadas = prestamos.reduce((acc, p) => {
        if (p.estado === 'activo' || p.estado === 'vencido') {
            return acc + p.netbooks.length;
        }
        return acc;
    }, 0);
    
    document.getElementById('totalNetbooks').textContent = TOTAL_NETBOOKS;
    document.getElementById('netbooksPrestadas').textContent = netbooksPrestadas;
    document.getElementById('netbooksDisponibles').textContent = TOTAL_NETBOOKS - netbooksPrestadas;
    document.getElementById('totalPrestamos').textContent = prestamos.length;
}

// ELIMINAR PRÉSTAMO
function eliminarPrestamo() {
    const idPrestamo = document.getElementById('idPrestamo').value.trim();
    const clave = document.getElementById('clave').value;
    
    if (clave !== CLAVE_ADMIN) {
        mostrarMensajeAdmin('❌ Contraseña incorrecta', 'error');
        return;
    }
    
    if (!idPrestamo) {
        mostrarMensajeAdmin('Por favor ingresa el ID del préstamo', 'error');
        return;
    }
    
    const index = prestamos.findIndex(p => p.id === idPrestamo);
    
    if (index === -1) {
        mostrarMensajeAdmin('No se encontró el préstamo', 'error');
        return;
    }
    
    if (confirm(`¿Estás seguro de que deseas eliminar el préstamo ${idPrestamo}?`)) {
        prestamos.splice(index, 1);
        guardarDatos();
        generarNetbooksGrid();
        actualizarEstadisticas();
        renderizarHistorial();
        
        document.getElementById('idPrestamo').value = '';
        document.getElementById('clave').value = '';
        
        mostrarMensajeAdmin(`✅ Préstamo ${idPrestamo} eliminado exitosamente`, 'success');
    }
}

// MOSTRAR MENSAJE EN ADMIN
function mostrarMensajeAdmin(texto, tipo) {
    const adminContainer = document.querySelector('.admin-container');
    let elemento = adminContainer.querySelector('.mensaje-admin');
    
    if (!elemento) {
        elemento = document.createElement('div');
        elemento.className = 'mensaje-admin';
        adminContainer.insertBefore(elemento, adminContainer.firstChild);
    }
    
    elemento.textContent = texto;
    elemento.className = 'mensaje-admin mensaje ' + tipo;
    
    setTimeout(() => {
        elemento.className = 'mensaje-admin';
    }, 5000);
}

// LIMPIAR TODOS LOS DATOS
function limpiarTodos() {
    const clave = document.getElementById('claveReset').value;
    
    if (clave !== CLAVE_ADMIN) {
        mostrarMensajeAdmin('❌ Contraseña incorrecta', 'error');
        return;
    }
    
    if (confirm('⚠️ ¡ADVERTENCIA! Esto eliminará TODOS los datos del sistema.\n¿Estás seguro?')) {
        if (confirm('Esta es tu última oportunidad. ¿Continuar?')) {
            prestamos = [];
            localStorage.removeItem('prestamosPrestamos');
            document.getElementById('claveReset').value = '';
            generarNetbooksGrid();
            actualizarEstadisticas();
            renderizarHistorial();
            mostrarMensajeAdmin('✅ Todos los datos han sido eliminados', 'success');
        }
    }
}

// ESTILOS PARA MENSAJES EN ADMIN
const style = document.createElement('style');
style.textContent = `
    .mensaje-admin {
        margin-bottom: 20px;
        display: none;
    }
`;
document.head.appendChild(style);