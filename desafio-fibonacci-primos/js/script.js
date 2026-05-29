// Esperar a que el HTML esté completamente cargado
document.addEventListener("DOMContentLoaded", function() {

    // Obtener el formulario por ID
    let formulario = document.getElementById("formAhorro");

    // Escuchar el evento submit del formulario
    formulario.addEventListener("submit", function(event) {
        event.preventDefault(); // Evitar recargar la página

        // Obtener el valor ingresado por el usuario
        let mesesInput = document.getElementById("meses");
        let meses = parseInt(mesesInput.value);

        // Validar que sea un número válido
        if (isNaN(meses) || meses < 1) {
            document.getElementById("resultado").innerHTML = "<strong>Error:</strong> Por favor ingrese un número de meses válido (mínimo 1).";
            return;
        }

        // Calcular ahorro usando Fibonacci SIN vectores
        let a = 1;  // Primer mes
        let b = 1;  // Segundo mes
        let total = 0;
        let resultadoHTML = "<strong>Detalle del ahorro por mes:</strong><br>";

        if (meses >= 1) {
            resultadoHTML += "Mes 1: 1 bs<br>";
            total += 1;
        }
        if (meses >= 2) {
            resultadoHTML += "Mes 2: 1 bs<br>";
            total += 1;
        }

        for (let i = 3; i <= meses; i++) {
            let c = a + b;
            resultadoHTML += "Mes " + i + ": " + c + " bs<br>";
            total += c;
            a = b;
            b = c;
        }

        // Mostrar resultado total
        resultadoHTML += "<br><strong>Total ahorrado en " + meses + " meses:</strong> " + total + " bs";
        
        // Insertar el resultado en la página
        document.getElementById("resultado").innerHTML = resultadoHTML;
    });
});