// Espera a que todo el contenido del DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {

    // Selecciona el botón del menú y la lista de enlaces
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');

    // Añade un "escuchador de eventos" al botón
    menuBtn.addEventListener('click', () => {
        // Cada vez que se hace clic, alterna la clase 'show' en la lista de enlaces
        // La clase 'show' está definida en el CSS para hacer visible el menú
        navLinks.classList.toggle('show');
    });

});