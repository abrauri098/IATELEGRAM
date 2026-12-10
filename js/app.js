document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');

    // Función para añadir dígitos o el punto decimal
    function appendDigit(digit) {
        if (!display) return;
        display.value += digit;
    }

    // Función para añadir operadores (+, -, *, /)
    function performOperation(operator) {
        if (!display) return;
        display.value += operator;
    }

    // Limpiar la pantalla
    function clearDisplay() {
        if (!display) return;
        display.value = '';
    }

    // Eliminar último carácter
    function deleteLastEntry() {
        if (!display) return;
        display.value = display.value.slice(0, -1);
    }

    // Calcular el resultado (igual y sumar)
    function calculateResult() {
        if (!display) return;
        try {
            const result = eval(display.value);
            display.value = isFinite(result) ? result : 'Error';
        } catch (_) {
            display.value = 'Error';
        }
    }

    /* Función adicional de “Sumar” que simplemente calcula la expresión actual.
       Se expone al ámbito global para poder usarla desde un botón creado dinámicamente. */
    window.sumar = () => {
        if (!display) return;
        try {
            const sum = eval(display.value);
            display.value = isFinite(sum) ? sum : 'Error';
        } catch (_) {
            display.value = 'Error';
        }
    };

    // Crear el botón "Suma" y añadirlo a la interfaz
    (function createSummationButton() {
        const container = document.querySelector('.container');
        if (!container || !display) return;

        const rowDiv = document.createElement('div');
        rowDiv.className = 'row';

        const btnSumar = document.createElement('button');
        btnSumar.type = 'button';
        btnSumar.textContent = 'SUMAR';
        btnSumar.onclick = window.sumar;
        btnSumar.style.marginTop = '10px';          /* Ajuste visual opcional */
        btnSumar.setAttribute(
            'class',
            'btn btn-info'
        ); // Utiliza una clase de Bootstrap para el estilo

        rowDiv.appendChild(btnSumar);
        container.appendChild(rowDiv);
    })();

    /* Exponer las funciones al ámbito global para que puedan ser llamadas desde los atributos onclick del HTML */
    window.appendDigit = appendDigit;
    window.performOperation = performOperation;
    window.clearDisplay = clearDisplay;
    window.deleteLastEntry = deleteLastEntry;
    window.calculateResult = calculateResult;
});