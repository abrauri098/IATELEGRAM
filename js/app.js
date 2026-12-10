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

    // Calcular el resultado
    function calculateResult() {
        if (!display) return;
        try {
            const result = eval(display.value);
            display.value = isFinite(result) ? result : 'Error';
        } catch (e) {
            display.value = 'Error';
        }
    }

    /* Exponer las funciones al ámbito global para que puedan ser llamadas desde los atributos onclick del HTML */
    window.appendDigit = appendDigit;
    window.performOperation = performOperation;
    window.clearDisplay = clearDisplay;
    window.deleteLastEntry = deleteLastEntry;
    window.calculateResult = calculateResult;
});