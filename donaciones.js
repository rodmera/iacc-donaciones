document.getElementById('form-donacion').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var nombre = document.getElementById('nombre').value;
    var monto = document.getElementById('monto').value;
    
    alert('Gracias por donar $' + monto);
    
    this.reset();
});