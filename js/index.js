window.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.querySelector('.corazones-contenedor');

    function crearCorazon() {
        const corazon = document.createElement('div');
        corazon.classList.add('corazon');
        corazon.textContent = '💖';

        corazon.style.left = Math.random() * 100 + 'vw';
        corazon.style.fontSize = Math.random() * 20 + 20 + 'px';
        corazon.style.animationDuration = Math.random() * 5 + 5 + 's';

        contenedor.appendChild(corazon);

        setTimeout(() => {
            corazon.remove();
        }, 10000);
    }

    setInterval(crearCorazon, 300);
});
