// Animación al hacer clic (efecto presión)
const botones = document.querySelectorAll('.btn');

botones.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.style.transform = "scale(0.9)";
        setTimeout(() => {
            btn.style.transform = "scale(1)";
        }, 150);
    });
});


// Abrir enlaces (igual que antes)
function irLink(url) {
    window.open(url, "_blank");
}


// Efecto de entrada (fade al cargar)
window.addEventListener('load', () => {
    document.body.style.opacity = "1