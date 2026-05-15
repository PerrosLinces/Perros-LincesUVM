JS document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById("miModal");
    const imgModal = document.getElementById("imgExpandida");
    const textoModal = document.getElementById("descripcion");
    const botonCerrar = document.querySelector(".cerrar");
    const imagenes = document.querySelectorAll(".galeria img");
 
    // Abrir modal al hacer clic
    imagenes.forEach(img => {
        img.addEventListener("click", () => {
            modal.style.display = "flex";
            imgModal.src = img.src;
            textoModal.innerText = img.alt;
        });
    });
 
    // Cerrar con la X
    botonCerrar.onclick = () => {
        modal.style.display = "none";
    };
 
    // Cerrar al hacer clic en el fondo oscuro
    modal.onclick = (e) => {
        if (e.target !== imgModal) {
            modal.style.display = "none";
        }
    };
});