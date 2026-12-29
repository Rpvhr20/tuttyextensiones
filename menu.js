document.querySelectorAll(".boton-menu").forEach((btn) => {
    btn.addEventListener("click", (e) => {
        if (window.innerWidth <= 768) {
            e.stopPropagation();
            const padre = btn.parentElement;
            const estabaActivo = padre.classList.contains("activo");

            document.querySelectorAll(".desplegable.activo").forEach((d) => {
                d.classList.remove("activo");
            });

            if (!estabaActivo) {
                padre.classList.add("activo");
            }
        }
    });
});

document.addEventListener("click", () => {
    document.querySelectorAll(".desplegable.activo").forEach((d) => {
        d.classList.remove("activo");
    });
});
