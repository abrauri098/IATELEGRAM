document.addEventListener('DOMContentLoaded', () => {
    let display = document.getElementById('display');
    if (!display) return;

    window.appendDigit = function(digit) {
        if (display.value === "0") {
            display.value = digit;
        } else {
            display.value += digit;
        }
    };

    window.performOperation = function(operation) {
        try {
            const result = eval(display.value);
            display.value = String(result);
        } catch (error) {
            display.value = 'Error';
        }
    };

    window.clearDisplay = function() {
        display.value = '0';
    };

    window.deleteLastEntry = function() {
        if (!display.value || display.value === "0") return;
        
        display.value = display.value.slice(0, -1);
      
        if (!display.value) {
          display.value = '0';
        }
    };
});