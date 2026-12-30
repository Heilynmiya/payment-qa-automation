const boton = document.getElementById("procesarPago");

boton.addEventListener("click", function() {

    const monto = document.getElementById("monto").value;

    const tarjeta = document.getElementById("tarjeta").value;

const resultado = document.getElementById("resultado");

if (monto === "") {
    resultado.textContent = "ERROR: Debes ingresar un monto";
    resultado.style.color = "orange";
    resultado.style.backgroundColor = "#fff3cd";

} else if (monto <= 0) {
    resultado.textContent = "ERROR: El monto debe ser mayor a cero";
    resultado.style.color = "orange";
    resultado.style.backgroundColor = "#fff3cd";

} else if (tarjeta === "") {
    resultado.textContent = "ERROR: Debes seleccionar una tarjeta";
    resultado.style.color = "orange";
    resultado.style.backgroundColor = "#fff3cd";

} else if (monto > 50000) {
    resultado.textContent = "RECHAZADA: El monto supera el límite permitido";
    resultado.style.color = "red";
    resultado.style.backgroundColor = "#f8d7da";

} else {
    resultado.textContent = "APROBADA: Pago de $" + monto + " con tarjeta " + tarjeta;
    resultado.style.color = "green";
    resultado.style.backgroundColor = "#d4edda";
}


});
