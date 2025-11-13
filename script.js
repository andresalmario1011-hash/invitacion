document.addEventListener('DOMContentLoaded', () => {
    // Obtenemos referencias a los botones por su ID
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    const questionText = document.querySelector('h1');
    const buttonsContainer = document.querySelector('.buttons-container');

    // Tamaños iniciales de los botones
    let noBtnSize = 1.1; // Tamaño base del botón NO
    let yesBtnSize = 1.1; // Tamaño base del botón SÍ

    // Función para actualizar los tamaños de los botones en el CSS
    function updateButtonSizes() {
        noBtn.style.fontSize = `${noBtnSize}em`;
        yesBtn.style.fontSize = `${yesBtnSize}em`;
        noBtn.style.padding = `${12 * (noBtnSize / 1.1)}px ${25 * (noBtnSize / 1.1)}px`;
        yesBtn.style.padding = `${12 * (yesBtnSize / 1.1)}px ${25 * (yesBtnSize / 1.1)}px`;
    }

    // Inicializamos los tamaños al cargar la página
    updateButtonSizes();

    // Evento para el botón "No"
    noBtn.addEventListener('click', () => {
        // Reducimos el tamaño del botón "No"
        noBtnSize = Math.max(0.5, noBtnSize - 0.2); // No puede ser menor a 0.5em
        // Aumentamos el tamaño del botón "Sí"
        yesBtnSize += 0.4; // Aumenta un poco más rápido

        updateButtonSizes(); // Aplicamos los nuevos tamaños

        // Cambiamos el texto de la pregunta para hacerlo más insistente (opcional)
        const messages = [
            "¿Seguro que no?",
            "¡Piénsalo bien!",
            "¡Pero si es divertido!",
            "¿En serio te lo vas a perder?",
            "¡No me digas que no otra vez!",
            "Solo un 'Sí', por favor..."
        ];
        questionText.textContent = messages[Math.floor(Math.random() * messages.length)]; // Mensaje aleatorio
    });

    // Evento para el botón "Sí"
    yesBtn.addEventListener('click', () => {
        // Ocultamos los botones
        buttonsContainer.style.display = 'none';
        questionText.style.display = 'none'; // Ocultamos la pregunta también

        // Creamos el mensaje final
        const finalMessage = document.createElement('p');
        finalMessage.classList.add('final-message');
        finalMessage.textContent = "¡Yo sabía que ibas a decir que sí! ¡Te espero!";
        document.querySelector('.container').appendChild(finalMessage);

        // Opcional: podrías redirigir a otra página o mostrar más información.
    });
});