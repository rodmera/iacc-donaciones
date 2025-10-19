document.getElementById('form-donacion').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const monto = document.getElementById('monto').value;
    
    if (monto <= 0) {
        alert('El monto debe ser mayor a $0');
        return;
    }
    
    const mensajeDiv = document.getElementById('mensaje-confirmacion');
    mensajeDiv.textContent = `Gracias ${nombre}, tu donación de $${monto} ha sido procesada. Te enviaremos la confirmación a ${email}.`;
    mensajeDiv.classList.remove('oculto');
    
    this.reset();
    
    setTimeout(function() {
        mensajeDiv.classList.add('oculto');
    }, 5000);
});