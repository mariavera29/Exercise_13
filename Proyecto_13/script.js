// Este proyecto te ayuda a practicar DOM manipulation, event handling, and implementing responsive design patterns using JavaScript. [cite: 21]

document.addEventListener('DOMContentLoaded', () => {
    // 1. Seleccionar todos los encabezados del acordeón
    const headers = document.querySelectorAll('.accordion-header');

    // Función para colapsar todos los ítems (exclusión mutua)
    const collapseAll = (currentHeader) => {
        headers.forEach(header => {
            // Aseguramos que no colapsemos el encabezado actual si ya estaba abierto
            if (header !== currentHeader && header.classList.contains('active')) {
                header.classList.remove('active');
                const content = header.nextElementSibling;
                content.classList.remove('open');
            }
        });
    };

    // 2. Asignar un event listener a cada encabezado
    headers.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling; // El div.accordion-content adyacente

            // 3. Comprobar si el encabezado clicado ya estaba activo/abierto
            const isCurrentlyActive = header.classList.contains('active');

            if (isCurrentlyActive) {
                // Si ya está abierto, lo cerramos
                header.classList.remove('active');
                content.classList.remove('open');
            } else {
                // Si está cerrado:

                // a. Colapsamos primero todos los demás para el efecto de "solo uno abierto"
                collapseAll(header);

                // b. Abrimos el ítem clicado
                header.classList.add('active');
                content.classList.add('open');
            }
        });
    });
});