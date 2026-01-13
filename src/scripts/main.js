document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('formulario');
    const mensagemSucesso = document.getElementById('resultado-form');

    mensagemSucesso.style.display = 'none';

    formulario.addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        formulario.style.display = 'none';
        mensagemSucesso.style.display = 'flex'; 
    });
});