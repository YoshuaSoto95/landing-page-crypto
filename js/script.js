// Botón de compra o registro
document.addEventListener("DOMContentLoaded", () => {
    const buyBtn = document.getElementById("buyBtn");
    if (buyBtn) {
        buyBtn.addEventListener("click", () => {
            alert("¡Gracias por tu interés! Serás redirigido al pago.");
            // Aquí puedes agregar redirección o integración con CRM/pago
        });
    }
});
