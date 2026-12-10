document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');

    function appendDigit(digit) {
        if (!display) return;
        display.value += digit;
    }

    function performOperation(operator) {
        if (!display || !display.value.includes('.')) return;
        display.value += operator;
    }

    function clearDisplay() {
        if (!display) return;
        display.value = '';
    }

    function deleteLastEntry() {
        if (!display) return;
        display.value = display.value.slice(0, -1);
    }

    function calculateResult() {
        if (!display) return;
        try {
            display.value = eval(display.value);
        } catch (e) {
            display.value = 'Error';
        }
    }
});