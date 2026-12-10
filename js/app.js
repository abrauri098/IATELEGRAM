document.addEventListener('DOMContentLoaded', () => {
    let display = document.getElementById('display');
    if (!display) return;
  
    function appendDigit(digit) {
        if (display.value === "0") {
            display.value = digit;
        } else {
            display.value += digit;
        }
    }
    
    function performOperation(operation) {
        try {
            const result = eval(display.value);
            display.value = String(result);
        } catch (error) {
            display.value = 'Error';
        }
    }
    
    function clearDisplay() {
        display.value = '0';
    }
  
    function deleteLastEntry() {
        if (!display.value || display.value === "0") return;
        
        display.value = display.value.slice(0, -1);
      
        if (!display.value) {
          display.value = '0';
        }
    }
});