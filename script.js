// ── Bounce scroll button ──
const scrollBtn = document.querySelector('.scroll-indicator a');
if (scrollBtn) {
    scrollBtn.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('.lineup').scrollIntoView({ behavior: 'smooth' });
    });
}

const btnEntradas = document.querySelector('.btn-entradas');
if (btnEntradas) {
    btnEntradas.addEventListener('mouseenter', () => {
        btnEntradas.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        btnEntradas.style.backgroundColor = '#ffffff';
        btnEntradas.style.color = '#000000';
    });
    btnEntradas.addEventListener('mouseleave', () => {
        btnEntradas.style.backgroundColor = 'rgba(255, 255, 255, 0.20)';
        btnEntradas.style.color = '#ffffff';
    });
}


const elementos = document.querySelectorAll(".animar");

const mostrarElemento = () => {
    const alturaPantalla = window.innerHeight;

    elementos.forEach(el => {
        const posicion = el.getBoundingClientRect().top;

        if (posicion < alturaPantalla - 50) {
            el.classList.add("visible");
        }
    });
};
const elementosEntrada = document.querySelectorAll(".animar-entrada");

document.addEventListener("DOMContentLoaded", () => {
    const elementosEntrada = document.querySelectorAll(".animar-entrada");

    const observerEntrada = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observerEntrada.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    elementosEntrada.forEach((el, i) => {
        el.style.transitionDelay = `${i * 70}ms`;
        observerEntrada.observe(el);
    });
});

window.addEventListener("scroll", mostrarElemento);
window.addEventListener("load", mostrarElemento);