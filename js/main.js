document.getElementById('btnBuscar').addEventListener('click',
    async () => {
        const query = document.getElementById('busqueda').value;
        
        // CORREGIDO: usa puerto 5000 y parámetro "dato"
        const response = await fetch(`http://localhost:5000/persona?dato=${encodeURIComponent(query)}`);
        const data = await response.json();

        const resultadoDiv = document.getElementById('resultado');
        resultadoDiv.innerHTML = '';

        if (data.length === 0) {
            resultadoDiv.textContent = 'No se encontró ninguna persona.';
        } else {
            data.forEach(persona => {
                resultadoDiv.innerHTML += `
                    <p><strong>Nombre:</strong> ${persona.nombres}</p>
                    <p><strong>Identificación:</strong> ${persona.identificacion}</p>
                    <p><strong>Teléfono:</strong> ${persona.telefono}</p>
                    <p><strong>Correo:</strong> ${persona.correo}</p>
                    <p><strong>Fecha de Nacimiento:</strong> ${persona.fechaNacimiento}</p>
                    <p><strong>Sexo:</strong> ${persona.sexo}</p>
                    <hr/>
                `;
            });
        }
});