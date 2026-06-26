const URL_API = 'http://localhost:5000/api/empleados';
const tabla = document.getElementById('tabla-empleados');

async function cargarEmpleados() {
    try {
        const respuesta = await fetch(URL_API);
        if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);

        const empleados = await respuesta.json();
        tabla.innerHTML = ''; // Limpiar mensaje de carga

        if (empleados.length === 0) {
            tabla.innerHTML = '<tr><td colspan="5" style="text-align: center;">No hay empleados.</td></tr>';
            return;
        }

        empleados.forEach(empleado => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td><b>${empleado.id}</b></td>
                <td>${empleado.nombre}</td>
                <td>${empleado.ocupacion}</td>
                <td>${empleado.numero || 'N/A'}</td>
                <td>${empleado.correo}</td>
            `;
            tabla.appendChild(fila);
        });

    } catch (error) {
        console.error("Error al conectar con la API:", error);
        tabla.innerHTML = `<tr><td colspan="5" style="text-align: center; color: #ef4444;">⚠️ Error de conexión: Enciende el servidor en tu terminal.</td></tr>`;
    }
}

cargarEmpleados();