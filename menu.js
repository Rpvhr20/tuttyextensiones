const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu-principal');
const header = document.querySelector('.barra-superior');
const mobile = window.matchMedia('(max-width: 768px)');
const buttons = [...document.querySelectorAll('.boton-menu')];

function closeSubmenus() {
    buttons.forEach(button => {
        button.setAttribute('aria-expanded', 'false');
        document.getElementById(button.getAttribute('aria-controls')).hidden = true;
    });
}
function setMenu(open) {
    menu.classList.toggle('abierto', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    if (!open) closeSubmenus();
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
buttons.forEach(button => button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    closeSubmenus();
    button.setAttribute('aria-expanded', String(open));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
}));
menu.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('click', event => {
    if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        const active = buttons.find(button => button.getAttribute('aria-expanded') === 'true');
        if (active) { closeSubmenus(); active.focus(); }
        else if (mobile.matches && toggle.getAttribute('aria-expanded') === 'true') {
            setMenu(false);
            toggle.focus();
        }
    }
});
mobile.addEventListener('change', () => setMenu(false));
let touchStart;
header.addEventListener('touchstart', event => {
    if (mobile.matches && event.touches.length === 1) {
        touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }
}, { passive: true });
header.addEventListener('touchend', event => {
    if (!mobile.matches || !touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dy) > 50 && Math.abs(dy) > Math.abs(dx) * 1.5) setMenu(dy > 0);
}, { passive: true });
header.addEventListener('touchcancel', () => { touchStart = null; });
