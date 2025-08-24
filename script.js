  function calculate() {
    try {
      let expression = display.value.replace(/\^/g, '');
      
      // Reset styles
      display.style.color = "black";
      display.style.backgroundColor = "white";
      display.style.fontWeight = "normal";
      display.style.animation = "none";

      display.value = eval(expression);
    } catch (e) {
      display.value = "Error☠️";

      // Apply error styles directly in JS
      display.style.color = "red";
      display.style.backgroundColor = "#ffe5e5";
      display.style.fontWeight = "bold";

      // Apply shake animation via JS
      display.style.animation = "shake 0.3s ease-in-out";

      // Force animation to restart by resetting it after a delay
      setTimeout(() => {
        display.style.animation = "none";
      }, 100);
    }
  }
